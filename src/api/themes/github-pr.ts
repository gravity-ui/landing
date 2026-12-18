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

// CI and the preview bot of the gallery repository recognize submissions by this prefix.
const SUBMISSION_BRANCH_PREFIX = 'theme/';

// Git's well-known empty tree: a gallery without any commits with files yet.
const EMPTY_TREE_SHA = '4b825dc642cb6eb9a060e54bf8d69288fbee4904';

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

async function readBranchCommit(octokit: Octokit, branch: string) {
    const ref = await octokit.git
        .getRef({...upstream, ref: `heads/${branch}`})
        .catch((error: unknown) => {
            if (getErrorStatus(error) === 404) return null;
            throw error;
        });
    if (!ref) return null;
    const sha = ref.data.object.sha;
    const {data: commit} = await octokit.git.getCommit({...upstream, commit_sha: sha});
    return {sha, commit};
}

// The app commits for the visitor. GitHub links this address to the account, and the id in
// it tells whose submission a branch is: the visitor cannot change a commit of the app.
const getAuthorEmail = (profile: GithubProfile) =>
    `${profile.id}+${profile.login}@users.noreply.github.com`;

const isAuthoredBy = (email: string | undefined, profile: GithubProfile) =>
    email?.startsWith(`${profile.id}+`) === true && email.endsWith('@users.noreply.github.com');

// A conflict, server error or lost response can leave the ref at the winning commit.
function canReconcileRef(status: number | undefined) {
    return status === undefined || status === 409 || status === 422 || status >= 500;
}

// Commits the two theme files to a new branch of the gallery repository as the app.
async function commitGalleryFiles(
    app: Octokit,
    profile: GithubProfile,
    branch: string,
    state: UpstreamState,
    input: ThemeInput,
) {
    const tree = buildGalleryFiles(input).map((file) => ({
        ...file,
        mode: '100644' as const,
        type: 'blob' as const,
    }));
    const {data: created} = await app.git.createTree({
        ...upstream,
        ...(state.treeSha === EMPTY_TREE_SHA ? {} : {base_tree: state.treeSha}),
        tree,
    });
    const {data: commit} = await app.git.createCommit({
        ...upstream,
        message: getCommitMessage(input.metadata),
        tree: created.sha,
        parents: [state.commitSha],
        author: {name: profile.name || profile.login, email: getAuthorEmail(profile)},
    });
    try {
        await app.git.createRef({...upstream, ref: `refs/heads/${branch}`, sha: commit.sha});
        return commit.sha;
    } catch (error) {
        if (!canReconcileRef(getErrorStatus(error))) throw error;
        const existing = await readBranchCommit(app, branch);
        if (!existing) throw error;
        if (
            existing.commit.tree.sha !== created.sha ||
            existing.commit.parents.length !== 1 ||
            existing.commit.parents[0].sha !== state.commitSha ||
            !isAuthoredBy(existing.commit.author?.email, profile)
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

// Submission branches live in the gallery repository itself, so the head owner is upstream.
async function findPullRequest(app: Octokit, branch: string) {
    const existing = await app.paginate(app.pulls.list, {
        ...upstream,
        head: `${upstream.owner}:${branch}`,
        base: UPSTREAM_BRANCH,
        state: 'all',
        per_page: 100,
    });
    const matches = existing.filter(
        (pr) =>
            pr.head.ref === branch &&
            pr.base.ref === UPSTREAM_BRANCH &&
            pr.head.repo?.full_name.toLowerCase() ===
                `${upstream.owner}/${upstream.repo}`.toLowerCase(),
    );
    if (matches.length > 1) {
        throw new Error('Multiple submission pull requests');
    }
    return matches[0];
}

// An open PR that already adds this theme, whoever submitted it.
async function findOpenThemePullRequest(app: Octokit, themeId: string) {
    const open = await app.paginate(app.pulls.list, {
        ...upstream,
        base: UPSTREAM_BRANCH,
        state: 'open',
        per_page: 100,
    });
    const branchPrefix = `${SUBMISSION_BRANCH_PREFIX}${themeId}-`;
    const metaPath = `${GALLERY_DIR}/${themeId}.meta.json`;
    for (const pr of open) {
        if (pr.head.ref.startsWith(branchPrefix)) return pr;
        // Other submission branches carry their theme id in the name.
        if (pr.head.ref.startsWith(SUBMISSION_BRANCH_PREFIX)) continue;
        const {data: files} = await app.pulls.listFiles({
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

// GitHub refused the visitor's own request: the token has expired, or the visitor may not open
// a PR from a branch of this repository. The status differs from case to case, and whatever the
// reason, the app can still open the PR.
const isRefused = (error: unknown) => {
    const status = getErrorStatus(error);
    return status !== undefined && status >= 400 && status < 500;
};

export interface SubmissionClients {
    /** Installation of the GitHub App in the gallery repository: branches and commits. */
    app: Octokit;
    /** The signed-in visitor: opens the PR, so it is theirs. */
    user: Octokit;
}

// A retry after a lost response must not create another PR.
export async function createThemePullRequest(
    {app, user}: SubmissionClients,
    profile: GithubProfile,
    state: UpstreamState,
    input: ThemeInput,
) {
    const {metadata} = input;
    const files = buildGalleryFiles(input);
    const digest = createHash('sha256').update(JSON.stringify(files)).digest('hex');
    const baseBranch = `${SUBMISSION_BRANCH_PREFIX}${metadata.id}-${digest}`;
    let branch = baseBranch;
    let previous = await findPullRequest(app, branch);
    while (previous?.state === 'closed' && !previous.merged_at) {
        branch = `${baseBranch}-${previous.number}`;
        previous = await findPullRequest(app, branch);
    }
    const reconcile = async () => {
        const pr = await findPullRequest(app, branch);
        if (!pr) return null;
        const {data: changes} = await app.pulls.listFiles({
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
        // Another visitor may have submitted the very same files: that PR is not ours.
        const {data: commits} = await app.pulls.listCommits({
            ...upstream,
            pull_number: pr.number,
            per_page: 1,
        });
        if (
            pr.state !== 'open' ||
            !expected ||
            !isAuthoredBy(commits[0]?.commit.author?.email, profile) ||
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
    const openForTheme = await findOpenThemePullRequest(app, metadata.id);
    if (openForTheme) {
        throw new ExistingSubmissionConflict(openForTheme.html_url);
    }
    const commitSha = await commitGalleryFiles(app, profile, branch, state, input);
    const pullRequest = {
        ...upstream,
        base: UPSTREAM_BRANCH,
        head: branch,
        title: getPullRequestTitle(metadata),
        body: getPullRequestBody(metadata, profile.login),
    };
    try {
        const {data} = await user.pulls.create(pullRequest).catch((error: unknown) => {
            if (!isRefused(error)) throw error;
            const reason = error instanceof Error ? error.message.replace(/\s+/g, ' ') : '';
            process.stderr.write(
                `Theme pull request is opened by the app: the visitor's request failed with ${getErrorStatus(
                    error,
                )} ${reason.slice(0, 300)}\n`,
            );
            // The PR is still attributed to the visitor by the commit author and the body.
            return app.pulls.create(pullRequest);
        });
        if (data.head.sha !== commitSha) throw new ExistingSubmissionConflict(data.html_url);
        return {pullRequestUrl: data.html_url, pullRequestNumber: data.number};
    } catch (error) {
        const recovered = await reconcile();
        if (recovered) return recovered;
        throw error;
    }
}
