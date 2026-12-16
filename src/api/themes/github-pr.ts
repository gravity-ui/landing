import {createHash} from 'crypto';

import type {Octokit} from '@octokit/rest';

import type {ThemeMetadata} from '../../components/Themes/gallery/schema';

import {GALLERY_DIR, UPSTREAM_BRANCH, UPSTREAM_OWNER, UPSTREAM_REPO} from './config';
import {buildGalleryFiles} from './gallery-files';
import type {GithubProfile} from './oauth';
import {getErrorStatus} from './oauth';
import type {ThemeInput} from './types';
interface UpstreamState {
    commitSha: string;
    treeSha: string;
}

const upstream = {owner: UPSTREAM_OWNER, repo: UPSTREAM_REPO};

const FORK_READY_TIMEOUT_MS = 10000;
const FORK_POLL_INTERVAL_MS = 2000;

// Git's well-known empty tree: a gallery without any commits with files yet.
const EMPTY_TREE_SHA = '4b825dc642cb6eb9a060e54bf8d69288fbee4904';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function readUpstreamState(octokit: Octokit): Promise<UpstreamState> {
    if (!upstream.owner || !upstream.repo) {
        throw new Error('Missing configuration: THEMES_REPOSITORY');
    }
    const {data: ref} = await octokit.git.getRef({...upstream, ref: `heads/${UPSTREAM_BRANCH}`});
    const {data: commit} = await octokit.git.getCommit({...upstream, commit_sha: ref.object.sha});
    return {commitSha: ref.object.sha, treeSha: commit.tree.sha};
}

// Catalog ids are derived from names, so a taken name always shows up as a taken id path.
export async function isThemeNameTaken(
    octokit: Octokit,
    state: UpstreamState,
    metadata: Pick<ThemeMetadata, 'id'>,
) {
    // GitHub answers 404 for the empty tree.
    if (state.treeSha === EMPTY_TREE_SHA) {
        return false;
    }
    const {data} = await octokit.git.getTree({
        ...upstream,
        tree_sha: state.treeSha,
        recursive: '1',
    });
    if (data.truncated) {
        throw new Error('Upstream tree is incomplete');
    }
    const takenPaths = [
        `${GALLERY_DIR}/${metadata.id}.meta.json`,
        `${GALLERY_DIR}/${metadata.id}.theme.json`,
    ];
    return data.tree.some((entry) => entry.path !== undefined && takenPaths.includes(entry.path));
}

export interface ForkRef {
    owner: string;
    repo: string;
    defaultBranch: string;
}

// Forks the upstream into the user's account (or reuses the fork) and syncs it.
export async function prepareFork(octokit: Octokit, profile: GithubProfile): Promise<ForkRef> {
    const {data} = await octokit.repos.createFork({...upstream, default_branch_only: true});
    if (
        data.owner.id !== profile.id ||
        data.owner.login.toLowerCase() !== profile.login.toLowerCase()
    ) {
        throw new Error('Fork ownership mismatch');
    }
    const fork = {owner: data.owner.login, repo: data.name, defaultBranch: data.default_branch};

    // Forking is asynchronous on GitHub's side: wait until the branch exists.
    const deadline = Date.now() + FORK_READY_TIMEOUT_MS;
    for (;;) {
        try {
            await octokit.git.getRef({
                owner: fork.owner,
                repo: fork.repo,
                ref: `heads/${fork.defaultBranch}`,
            });
            break;
        } catch (error) {
            const status = getErrorStatus(error);
            if ((status !== 404 && status !== 409) || Date.now() > deadline) {
                throw error;
            }
            await wait(FORK_POLL_INTERVAL_MS);
        }
    }

    // Brings upstream objects into the fork. A diverged fork cannot be fast
    // forwarded; the theme branch is based on upstream anyway, so go on.
    await octokit.repos
        .mergeUpstream({owner: fork.owner, repo: fork.repo, branch: fork.defaultBranch})
        .catch(() => undefined);

    return fork;
}

// The fork lags behind upstream changes that the user's token cannot bring in
// (GitHub requires the `workflow` scope for them); the user syncs the fork on GitHub.
export class ForkOutdatedError extends Error {
    readonly forkUrl: string;

    constructor(fork: ForkRef) {
        super('Fork is behind upstream');
        this.name = 'ForkOutdatedError';
        this.forkUrl = `https://github.com/${fork.owner}/${fork.repo}`;
    }
}

async function isForkBehind(octokit: Octokit, fork: ForkRef) {
    const {data} = await octokit.repos.compareCommitsWithBasehead({
        ...upstream,
        basehead: `${UPSTREAM_BRANCH}...${fork.owner}:${fork.repo}:${fork.defaultBranch}`,
    });
    return data.behind_by > 0;
}

// Built from the sanitized id, not the free-form name: a name like `[skip ci]`
// in the head commit message would make GitHub skip the PR workflows.
function getCommitMessage(metadata: ThemeMetadata) {
    return `feat(themes): add ${metadata.id} theme`;
}

// GitHub reads these directives from commit messages; they are dropped from the
// title too, so squash-merging the PR with its title as the message stays safe.
const CI_SKIP_DIRECTIVE_RE =
    /\[\s*(?:skip\s+ci|ci\s+skip|no\s+ci|skip\s+actions|actions\s+skip)\s*\]/gi;

function getPullRequestTitle(metadata: ThemeMetadata) {
    let name = metadata.name;
    let previousName: string;
    do {
        previousName = name;
        // Removing an inner directive can expose another one, e.g. [skip[skip ci]ci].
        name = name.replace(CI_SKIP_DIRECTIVE_RE, ' ').replace(/\s+/g, ' ').trim();
    } while (name !== previousName);
    return `feat(themes): add ${name || metadata.id} theme`;
}

export class ExistingSubmissionConflict extends Error {
    readonly pullRequestUrl?: string;

    constructor(pullRequestUrl?: string) {
        super('Existing submission differs from the submitted files');
        this.pullRequestUrl = pullRequestUrl;
    }
}

async function readBranchCommit(
    octokit: Octokit,
    repo: Pick<ForkRef, 'owner' | 'repo'>,
    branch: string,
) {
    const ref = await octokit.git
        .getRef({...repo, ref: `heads/${branch}`})
        .catch((error: unknown) => {
            if (getErrorStatus(error) === 404) return null;
            throw error;
        });
    if (!ref) return null;
    const sha = ref.data.object.sha;
    const {data: commit} = await octokit.git.getCommit({...repo, commit_sha: sha});
    return {sha, commit};
}

// A conflict, server error or lost response can leave the ref at the winning commit.
function canReconcileRef(status: number | undefined) {
    return status === undefined || status === 409 || status === 422 || status >= 500;
}

async function commitGalleryFiles(
    octokit: Octokit,
    fork: ForkRef,
    branch: string,
    state: UpstreamState,
    input: ThemeInput,
) {
    const repo = {owner: fork.owner, repo: fork.repo};
    const tree = buildGalleryFiles(input).map((file) => ({
        ...file,
        mode: '100644' as const,
        type: 'blob' as const,
    }));
    const {data: created} = await octokit.git.createTree({
        ...repo,
        ...(state.treeSha === EMPTY_TREE_SHA ? {} : {base_tree: state.treeSha}),
        tree,
    });
    const {data: commit} = await octokit.git.createCommit({
        ...repo,
        message: getCommitMessage(input.metadata),
        tree: created.sha,
        parents: [state.commitSha],
    });
    try {
        await octokit.git.createRef({...repo, ref: `refs/heads/${branch}`, sha: commit.sha});
        return commit.sha;
    } catch (error) {
        const status = getErrorStatus(error);
        if (status === 404 && (await isForkBehind(octokit, fork)))
            throw new ForkOutdatedError(fork);
        if (!canReconcileRef(status)) throw error;
        const existing = await readBranchCommit(octokit, repo, branch);
        if (!existing) throw error;
        if (
            existing.commit.tree.sha !== created.sha ||
            existing.commit.parents.length !== 1 ||
            existing.commit.parents[0].sha !== state.commitSha
        )
            throw new ExistingSubmissionConflict();
        return existing.sha;
    }
}

// Keeps user-provided text from pinging people or issues in the PR body.
const neutralizeMentions = (text: string) => text.replace(/([@#])(?=\w)/g, '$1\u200B');
const escapeMarkdown = (text: string) =>
    neutralizeMentions(text).replace(/[\\`*_{}[\]()#+.!|<>~-]/g, '\\$&');

function getPullRequestBody(metadata: ThemeMetadata, login: string) {
    const name = escapeMarkdown(metadata.name);
    const lines = [
        `Adds the **${name}** theme to the [theme gallery](https://gravity-ui.com/themes).`,
        '',
        `Submitted by @${login} from the Themer.`,
        '',
        `> ${escapeMarkdown(metadata.description.en)}`,
        '',
    ];
    if (metadata.description.ru !== metadata.description.en) {
        lines.push(`> ${escapeMarkdown(metadata.description.ru)}`, '');
    }
    lines.push(
        `Tags: ${metadata.tags.length ? metadata.tags.map((tag) => `\`${tag}\``).join(', ') : '-'}`,
        `Brand color: \`${metadata.brandColor}\``,
        '',
        'CI adds the light and dark previews to this branch.',
    );
    return lines.join('\n');
}

async function findPullRequest(octokit: Octokit, profile: GithubProfile, branch: string) {
    const existing = await octokit.paginate(octokit.pulls.list, {
        ...upstream,
        head: `${profile.login}:${branch}`,
        base: UPSTREAM_BRANCH,
        state: 'all',
        per_page: 100,
    });
    const matches = existing.filter(
        (pr) => pr.head.ref === branch && pr.base.ref === UPSTREAM_BRANCH,
    );
    if (matches.length > 1) {
        throw new Error('Multiple submission pull requests');
    }
    const pr = matches[0];
    if (pr && (pr.user?.id !== profile.id || pr.head.repo?.owner.id !== profile.id)) {
        throw new Error('Submission pull request ownership mismatch');
    }
    return pr;
}

async function findOpenThemePullRequest(octokit: Octokit, profile: GithubProfile, themeId: string) {
    const open = await octokit.paginate(octokit.pulls.list, {
        ...upstream,
        base: UPSTREAM_BRANCH,
        state: 'open',
        per_page: 100,
    });
    const branchPrefix = `theme/${themeId}-`;
    const metaPath = `themes/${themeId}.meta.json`;
    for (const pr of open) {
        if (pr.user?.id !== profile.id) continue;
        if (pr.head.ref.startsWith(branchPrefix)) return pr;
        const {data: files} = await octokit.pulls.listFiles({
            ...upstream,
            pull_number: pr.number,
            per_page: 10,
        });
        if (files.some((file) => file.filename === metaPath && file.status === 'added')) {
            return pr;
        }
    }
    return null;
}

// A retry after a lost response must not create another PR or overwrite user edits.
export async function createThemePullRequest(
    octokit: Octokit,
    profile: GithubProfile,
    state: UpstreamState,
    input: ThemeInput,
) {
    const {metadata} = input;
    const files = buildGalleryFiles(input);
    const digest = createHash('sha256').update(JSON.stringify(files)).digest('hex');
    const baseBranch = `theme/${metadata.id}-${digest}`;
    let branch = baseBranch;
    let previous = await findPullRequest(octokit, profile, branch);
    while (previous?.state === 'closed' && !previous.merged_at) {
        branch = `${baseBranch}-${previous.number}`;
        previous = await findPullRequest(octokit, profile, branch);
    }
    const reconcile = async () => {
        const pr = await findPullRequest(octokit, profile, branch);
        if (!pr) return null;
        const {data: changes} = await octokit.pulls.listFiles({
            ...upstream,
            pull_number: pr.number,
            per_page: 5,
        });
        const expected = files.every(({path, content}) => {
            const sha = createHash('sha1')
                .update(`blob ${Buffer.byteLength(content)}\0${content}`)
                .digest('hex');
            return changes.some(
                (file) => file.filename === path && file.sha === sha && file.status === 'added',
            );
        });
        const previews = ['light', 'dark'].map((mode) => `previews/${metadata.id}-${mode}.png`);
        if (
            pr.state !== 'open' ||
            !expected ||
            changes.some(
                (file) =>
                    !files.some((f) => f.path === file.filename) &&
                    !previews.includes(file.filename),
            )
        )
            throw new ExistingSubmissionConflict(pr.html_url);
        return {pullRequestUrl: pr.html_url, pullRequestNumber: pr.number};
    };
    if (previous) {
        const result = await reconcile();
        if (result) return result;
    }
    const openForTheme = await findOpenThemePullRequest(octokit, profile, metadata.id);
    if (openForTheme) {
        throw new ExistingSubmissionConflict(openForTheme.html_url);
    }
    const fork = await prepareFork(octokit, profile);
    const commitSha = await commitGalleryFiles(octokit, fork, branch, state, input);
    const {data: ref} = await octokit.git.getRef({
        owner: fork.owner,
        repo: fork.repo,
        ref: `heads/${branch}`,
    });
    if (ref.object.sha !== commitSha) throw new ExistingSubmissionConflict();
    try {
        const {data} = await octokit.pulls.create({
            ...upstream,
            base: UPSTREAM_BRANCH,
            head: `${fork.owner}:${branch}`,
            title: getPullRequestTitle(metadata),
            body: getPullRequestBody(metadata, profile.login),
            maintainer_can_modify: true,
        });
        if (data.head.sha !== commitSha) throw new ExistingSubmissionConflict(data.html_url);
        return {pullRequestUrl: data.html_url, pullRequestNumber: data.number};
    } catch (error) {
        const recovered = await reconcile();
        if (recovered) return recovered;
        throw error;
    }
}
