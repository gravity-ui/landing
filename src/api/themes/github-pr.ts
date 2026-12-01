import {createHash} from 'crypto';

import {formatThemePayloadFile} from '@gravity-ui/themes/files';
import type {Octokit} from '@octokit/rest';

import type {ThemeMetadata} from '../../components/Themes/gallery/schema';

import {GALLERY_DIR, PREVIEWS_DIR, UPSTREAM_BRANCH, UPSTREAM_OWNER, UPSTREAM_REPO} from './config';
import {galleryPaths, sha256, validateThemePayload} from './gallery-files';
import type {GalleryFile} from './gallery-files';
import {hashJobInput} from './job-input';
import type {GithubProfile} from './oauth';
import {getErrorStatus} from './oauth';
import {
    acceptsUuidFinalizer,
    pullRequestProof,
    submissionBranchKey,
    submissionTreeProof,
} from './receipt';
import type {ThemeJob, UpstreamState} from './receipt';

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
        super('Existing submission differs from the rendered files');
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

// Creating the shared ref is atomic in the fork, including across Landing instances.
export async function commitGalleryFiles({
    octokit,
    fork,
    job,
    metadata,
    files,
    branch,
}: {
    octokit: Octokit;
    fork: ForkRef;
    job: ThemeJob;
    metadata: ThemeMetadata;
    files: GalleryFile[];
    branch: string;
}) {
    const repo = {owner: fork.owner, repo: fork.repo};
    const state = job.upstream;
    const message = getCommitMessage(metadata);
    const signedMessage = (parent: string, tree: string, sourceFiles = files, signedJob = job) => {
        const sources = sha256(
            JSON.stringify(
                sourceFiles.map(({path, content}) => [
                    path,
                    typeof content === 'string' ? content : null,
                ]),
            ),
        );
        const proof = submissionTreeProof(
            signedJob,
            upstreamTarget(),
            `${fork.owner}/${fork.repo}:${branch}`,
            parent,
            tree,
            sources,
        );
        return `${message}\n\nThemer-Tree: ${proof}`;
    };
    const tree = await Promise.all(
        files.map(async (file) => {
            if (typeof file.content === 'string') {
                return {
                    path: file.path,
                    mode: '100644' as const,
                    type: 'blob' as const,
                    content: file.content,
                };
            }
            const {data: blob} = await octokit.git.createBlob({
                ...repo,
                content: file.content.toString('base64'),
                encoding: 'base64',
            });
            return {path: file.path, mode: '100644' as const, type: 'blob' as const, sha: blob.sha};
        }),
    );
    const createTree = (baseTree: string, entries = tree) =>
        octokit.git.createTree({
            ...repo,
            ...(baseTree === EMPTY_TREE_SHA ? {} : {base_tree: baseTree}),
            tree: entries,
        });
    const {data: newTree} = await createTree(state.treeSha);
    const assertLegacyCommit = (
        commit: Awaited<ReturnType<Octokit['git']['getCommit']>>['data'],
    ) => {
        if (
            commit.tree.sha !== newTree.sha ||
            commit.message !== message ||
            commit.parents.length !== 1 ||
            commit.parents[0].sha !== state.commitSha
        ) {
            throw new ExistingSubmissionConflict();
        }
    };
    const uuidFinalizer = acceptsUuidFinalizer(job);
    const signedBranch = contentBranch(metadata.id, submissionBranchKey(job), job.previousPr ?? 0);
    if (uuidFinalizer && signedBranch !== branch) {
        // A pre-fence worker may have left this original branch mid-finalize. Preserve it,
        // and only proceed on the UUID branch if the old tree represents this exact job.
        const original = await readBranchCommit(octokit, repo, signedBranch);
        if (original) assertLegacyCommit(original.commit);
    }
    const {data: commit} = await octokit.git.createCommit({
        ...repo,
        message:
            job.version === 2 && !uuidFinalizer
                ? signedMessage(state.commitSha, newTree.sha)
                : message,
        tree: newTree.sha,
        parents: [state.commitSha],
    });

    try {
        await octokit.git.createRef({...repo, ref: `refs/heads/${branch}`, sha: commit.sha});
        return commit.sha;
    } catch (error) {
        const status = getErrorStatus(error);
        if (status === 404 && (await isForkBehind(octokit, fork))) {
            throw new ForkOutdatedError(fork);
        }
        if (!canReconcileRef(status)) {
            throw error;
        }
        // A concurrent creator or a lost response can leave the ref at the winning commit.
        const existing = await readBranchCommit(octokit, repo, branch);
        if (!existing) throw error;
        const existingCommit = existing.commit;
        if (uuidFinalizer) {
            assertLegacyCommit(existingCommit);
            return existing.sha;
        }
        if (existingCommit.parents.length !== 1) {
            throw new Error('Submission branch has external changes; refusing to overwrite');
        }
        let baseTree = state.treeSha;
        let expectedTree = newTree.sha;
        const parent = existingCommit.parents[0].sha;
        if (parent !== state.commitSha) {
            // Another receipt may have observed a different upstream snapshot.
            const {data: comparison} = await octokit.repos.compareCommitsWithBasehead({
                ...upstream,
                basehead: `${parent}...${UPSTREAM_BRANCH}`,
            });
            if (comparison.merge_base_commit.sha !== parent) {
                throw new Error('Submission branch has a non-upstream parent');
            }
            baseTree = comparison.merge_base_commit.commit.tree.sha;
            if (await isThemeNameTaken(octokit, {commitSha: parent, treeSha: baseTree}, metadata)) {
                throw new Error('Submission branch replaces an existing theme');
            }
            expectedTree = (await createTree(baseTree)).data.sha;
        }
        const sameFiles = existingCommit.tree.sha === expectedTree;
        const attested = existingCommit.message === signedMessage(parent, existingCommit.tree.sha);
        if (attested || (sameFiles && existingCommit.message === message)) return existing.sha;

        // A renewed receipt can name a ref created with the previous catalog's JSON.
        const oldHash = submissionBranchKey(job);
        const themePath = galleryPaths(metadata.id)[1];
        const expected = files.find((file) => file.path === themePath)?.content;
        if (oldHash !== job.themeHash && typeof expected === 'string') {
            const original = await readEquivalentTheme(
                octokit,
                repo,
                existing.sha,
                themePath,
                expected,
            );
            if (original && hashJobInput(metadata, JSON.parse(original)) === oldHash) {
                const historicalFiles = files.map((file) =>
                    file.path === themePath ? {...file, content: original} : file,
                );
                const historicalProof = signedMessage(
                    parent,
                    existingCommit.tree.sha,
                    historicalFiles,
                    {
                        ...job,
                        themeHash: oldHash,
                    },
                );
                if (existingCommit.message === historicalProof) return existing.sha;
                if (existingCommit.message === message) {
                    const entries = tree.map((entry) =>
                        entry.path === themePath && typeof entry.content === 'string'
                            ? {...entry, content: original}
                            : entry,
                    );
                    if (
                        (await createTree(baseTree, entries)).data.sha === existingCommit.tree.sha
                    ) {
                        return existing.sha;
                    }
                }
            }
        }
        throw new Error('Submission branch has external changes; refusing to overwrite');
    }
}

// Keeps user-provided text from pinging people or issues in the PR body.
const neutralizeMentions = (text: string) => text.replace(/([@#])(?=\w)/g, '$1\u200B');
const escapeMarkdown = (text: string) =>
    neutralizeMentions(text).replace(/[\\`*_{}[\]()#+.!|<>~-]/g, '\\$&');

function getPullRequestBody({
    metadata,
    login,
    fork,
    commitSha,
}: {
    metadata: ThemeMetadata;
    login: string;
    fork: ForkRef;
    commitSha: string;
}) {
    const imageUrl = (mode: 'light' | 'dark') =>
        `https://github.com/${fork.owner}/${fork.repo}/blob/${commitSha}/${PREVIEWS_DIR}/${metadata.id}-${mode}.png?raw=true`;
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
        '| Light | Dark |',
        '| --- | --- |',
        `| ![${name}, light](${imageUrl('light')}) | ![${name}, dark](${imageUrl('dark')}) |`,
        '',
        'Card previews were generated by the pinned theme repository CI renderer.',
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

type SubmissionPr = NonNullable<Awaited<ReturnType<typeof findPullRequest>>>;

type PrSnapshot = SubmissionPr | Awaited<ReturnType<Octokit['pulls']['get']>>['data'];

function sameSubmissionHead(pr: PrSnapshot, latest: PrSnapshot, ownerId: number) {
    return (
        latest.user?.id === ownerId &&
        latest.head.repo?.owner.id === ownerId &&
        latest.head.repo.full_name === pr.head.repo?.full_name &&
        latest.head.ref === pr.head.ref &&
        latest.head.sha === pr.head.sha &&
        latest.base.ref === UPSTREAM_BRANCH
    );
}

// The files endpoint follows the live base. Read it again if main advanced mid-request.
type PrFiles = Awaited<ReturnType<Octokit['pulls']['listFiles']>>['data'];

async function readSubmissionDiff<T>(
    octokit: Octokit,
    pr: PrSnapshot,
    ownerId: number,
    expectedCount: number,
    inspect: (files: PrFiles) => T | Promise<T>,
) {
    const params = {...upstream, pull_number: pr.number};
    let snapshot = pr;
    for (let attempt = 0; attempt < 2; attempt++) {
        const {data: files} = await octokit.pulls.listFiles({
            ...params,
            per_page: expectedCount + 1,
        });
        const result = await inspect(files);
        const {data: latest} = await octokit.pulls.get(params);
        if (
            !sameSubmissionHead(pr, latest, ownerId) ||
            (pr.state === 'open' && latest.state !== 'open' && !latest.merged_at)
        ) {
            throw new ExistingSubmissionConflict(pr.html_url);
        }
        if (latest.base.sha === snapshot.base.sha) return {result, latest};
        snapshot = latest;
    }
    throw new Error('Upstream changed while reading submission files');
}

function upstreamTarget() {
    return `${upstream.owner}/${upstream.repo}:${UPSTREAM_BRANCH}`.toLowerCase();
}

function proofMarker(job: ThemeJob, headRepository: string, branch: string, sha: string) {
    const head = `${headRepository.toLowerCase()}:${branch}`;
    return `<!-- themer-pr-v1:${pullRequestProof(job, upstreamTarget(), head, sha)} -->`;
}

export function hasSubmissionProof(
    job: ThemeJob,
    pr: {body?: string | null; head: {repo: {full_name: string} | null; ref: string; sha: string}},
) {
    const repo = pr.head.repo?.full_name;
    return Boolean(
        repo && pr.body?.split('\n').includes(proofMarker(job, repo, pr.head.ref, pr.head.sha)),
    );
}

// Compare historical source by the same normalization that prepared the current submission.
async function readEquivalentTheme(
    octokit: Octokit,
    repo: Pick<ForkRef, 'owner' | 'repo'>,
    ref: string,
    path: string,
    expected: string,
    blobSha?: string,
) {
    const {data} = await octokit.repos.getContent({...repo, ref, path});
    if (
        Array.isArray(data) ||
        data.type !== 'file' ||
        (blobSha !== undefined && data.sha !== blobSha) ||
        data.encoding !== 'base64'
    ) {
        return null;
    }
    const original = Buffer.from(data.content, 'base64').toString('utf8');
    try {
        const payload = JSON.parse(original);
        if (
            formatThemePayloadFile(payload) === original &&
            formatThemePayloadFile(validateThemePayload(payload)) === expected
        ) {
            return original;
        }
    } catch {
        // Invalid source cannot identify this submission.
    }
    return null;
}

async function compareGalleryFiles(
    octokit: Octokit,
    pr: SubmissionPr,
    files: GalleryFile[],
    data: PrFiles,
) {
    if (data.length !== files.length) return 'incomplete';
    let changedPreview = false;
    let matchedHistoricalSource = false;
    for (const {path, content} of files) {
        const entry = data.find((file) => file.filename === path && file.status === 'added');
        if (!entry) return 'incomplete';
        const bytes = typeof content === 'string' ? Buffer.from(content) : content;
        const blob = createHash('sha1')
            .update(`blob ${bytes.length}\0`)
            .update(new Uint8Array(bytes))
            .digest('hex');
        if (entry.sha !== blob) {
            if (typeof content === 'string') {
                if (
                    !path.endsWith('.theme.json') ||
                    !pr.head.repo ||
                    !(await readEquivalentTheme(
                        octokit,
                        {owner: pr.head.repo.owner.login, repo: pr.head.repo.name},
                        pr.head.sha,
                        path,
                        content,
                        entry.sha,
                    ))
                ) {
                    return false;
                }
                matchedHistoricalSource = true;
            } else {
                changedPreview = true;
            }
        }
    }
    return {changedPreview, matchedHistoricalSource};
}

async function matchesGalleryFiles(
    octokit: Octokit,
    pr: SubmissionPr,
    files: GalleryFile[],
    job: ThemeJob,
    historicalHash?: string,
) {
    const {result, latest} = await readSubmissionDiff(
        octokit,
        pr,
        job.userId,
        files.length,
        (entries) => compareGalleryFiles(octokit, pr, files, entries),
    );
    if (result === 'incomplete' && historicalHash)
        throw new ExistingSubmissionConflict(pr.html_url);
    if (!result || result === 'incomplete') return false;
    const {changedPreview, matchedHistoricalSource} = result;
    if (changedPreview && !hasSubmissionProof(job, latest)) {
        // Only the two verified source files establish equivalence across color formats.
        // The historical proof still has to attest this exact fork, branch and head.
        if (
            !matchedHistoricalSource ||
            !historicalHash ||
            !hasSubmissionProof({...job, themeHash: historicalHash}, latest)
        ) {
            throw new ExistingSubmissionConflict(pr.html_url);
        }
    }
    return true;
}

function historicalContentHash(suffix: string) {
    return /^([a-f0-9]{64})(?:-after-[1-9]\d*)?$/.exec(suffix)?.[1];
}

function contentBranch(themeId: string, branchKey: string, previousPr: number) {
    const branch = `theme/${themeId}-${branchKey}`;
    return previousPr ? `${branch}-after-${previousPr}` : branch;
}

// Freeze the choice on the receipt: closing a PR cannot redirect a pending finalize to a new PR.
export async function prepareSubmissionBranch(
    octokit: Octokit,
    profile: GithubProfile,
    themeId: string,
    themeHash: string,
    priorJob?: ThemeJob,
) {
    if (priorJob && submissionBranchKey(priorJob) !== themeHash) {
        const branchKey = submissionBranchKey(priorJob);
        const previousPr = priorJob.previousPr ?? 0;
        const prior = await findPullRequest(
            octokit,
            profile,
            contentBranch(themeId, branchKey, previousPr),
        );
        if (!prior || prior.state === 'open' || prior.merged_at) {
            return {branchKey, previousPr, pr: prior};
        }
    }
    let previous = 0;
    for (;;) {
        const pr = await findPullRequest(
            octokit,
            profile,
            contentBranch(themeId, themeHash, previous),
        );
        if (!pr || pr.state === 'open' || pr.merged_at) {
            return {previousPr: previous, pr};
        }
        previous = pr.number;
    }
}

// The signed PR head binds the validated input and both renderer PNGs. Also check the
// current PR diff: the base or the author's branch could have changed since preparation.
export async function readExistingSubmission(
    octokit: Octokit,
    job: ThemeJob,
    existing: NonNullable<ThemeJob['existingPr']>,
) {
    const params = {...upstream, pull_number: existing.number};
    const {data: pr} = await octokit.pulls.get(params);
    const branch = contentBranch(existing.themeId, submissionBranchKey(job), job.previousPr ?? 0);
    if (
        pr.user?.id !== job.userId ||
        pr.head.repo?.owner.id !== job.userId ||
        pr.head.ref !== branch ||
        pr.base.ref !== UPSTREAM_BRANCH
    ) {
        throw new Error('Submission pull request changed externally');
    }
    if ((pr.state !== 'open' && !pr.merged_at) || !hasSubmissionProof(job, pr)) {
        throw new ExistingSubmissionConflict(pr.html_url);
    }
    const paths = galleryPaths(existing.themeId);
    const {result, latest} = await readSubmissionDiff(
        octokit,
        pr,
        job.userId,
        paths.length,
        (files) =>
            files.length === paths.length &&
            paths.every((path) =>
                files.some((file) => file.filename === path && file.status === 'added'),
            ),
    );
    if (
        !result ||
        (latest.state !== 'open' && !latest.merged_at) ||
        !hasSubmissionProof(job, latest)
    ) {
        throw new ExistingSubmissionConflict(pr.html_url);
    }
    return {type: 'done' as const, pullRequestUrl: pr.html_url, pullRequestNumber: pr.number};
}

export async function resolveSubmission(
    octokit: Octokit,
    profile: GithubProfile,
    themeId: string,
    job: ThemeJob,
    files: GalleryFile[],
) {
    const prefix = `theme/${themeId}-`;
    // Old instances finalize pre-content receipts on job.id. Renewal also keeps that branch key.
    const key = submissionBranchKey(job);
    const branch = contentBranch(themeId, key, job.previousPr ?? 0);
    const writeBranch = acceptsUuidFinalizer(job) ? contentBranch(themeId, job.id, 0) : branch;
    let pr = await findPullRequest(octokit, profile, branch);
    if (writeBranch !== branch) {
        const uuidPr = await findPullRequest(octokit, profile, writeBranch);
        if (uuidPr && pr) throw new ExistingSubmissionConflict(pr.html_url);
        pr ??= uuidPr;
    }
    if (!pr && key !== job.themeHash) {
        const shared = await findPullRequest(
            octokit,
            profile,
            contentBranch(themeId, job.themeHash, 0),
        );
        if (shared?.state === 'open' || shared?.merged_at) {
            pr = shared;
        }
    }
    if (pr) {
        if (
            !(await matchesGalleryFiles(
                octokit,
                pr,
                files,
                job,
                historicalContentHash(pr.head.ref.slice(prefix.length)),
            ))
        ) {
            throw new ExistingSubmissionConflict(pr.html_url);
        }
        return {branch, pr};
    }

    return {
        branch: writeBranch,
        pr: await findLegacySubmission(octokit, profile, prefix, job, files),
    };
}

async function findLegacySubmission(
    octokit: Octokit,
    profile: GithubProfile,
    prefix: string,
    job: ThemeJob,
    files: GalleryFile[],
) {
    // A fresh submission must never adopt another receipt's closed, unmerged PR.
    const since = Math.floor(job.createdAt / 1000) * 1000;
    for (const state of ['open', 'closed'] as const) {
        const pages = octokit.paginate.iterator(octokit.pulls.list, {
            ...upstream,
            base: UPSTREAM_BRANCH,
            state,
            sort: 'updated',
            direction: 'desc',
            per_page: 100,
        });
        for await (const {data} of pages) {
            for (const candidate of data) {
                if (state === 'closed' && Date.parse(candidate.updated_at) < since) {
                    return null;
                }
                if (
                    (candidate.state !== 'open' &&
                        !(candidate.merged_at && Date.parse(candidate.merged_at) >= since)) ||
                    candidate.user?.id !== profile.id ||
                    candidate.head.repo?.owner.id !== profile.id ||
                    candidate.base.ref !== UPSTREAM_BRANCH ||
                    !candidate.head.ref.startsWith(prefix)
                ) {
                    continue;
                }
                const suffix = candidate.head.ref.slice(prefix.length);
                const hash = historicalContentHash(suffix);
                if (hash === job.themeHash || (!hash && !/^[a-f0-9-]{36}$/.test(suffix))) {
                    continue;
                }
                if (await matchesGalleryFiles(octokit, candidate, files, job, hash)) {
                    return candidate;
                }
                // An edited historical hash branch no longer proves which submission it contains.
                if (hash && !hasSubmissionProof({...job, themeHash: hash}, candidate)) {
                    throw new ExistingSubmissionConflict(candidate.html_url);
                }
            }
        }
    }
    return null;
}

export async function openPullRequest({
    octokit,
    fork,
    metadata,
    profile,
    branch,
    commitSha,
    job,
}: {
    octokit: Octokit;
    fork: ForkRef;
    metadata: ThemeMetadata;
    profile: GithubProfile;
    branch: string;
    commitSha: string;
    job: ThemeJob;
}) {
    const head = `${fork.owner}:${branch}`;
    const reconcile = async () => {
        const pr = await findPullRequest(octokit, profile, branch);
        if (!pr) {
            return null;
        }
        if (
            pr.head.sha !== commitSha ||
            pr.head.repo?.full_name.toLowerCase() !== `${fork.owner}/${fork.repo}`.toLowerCase()
        ) {
            throw new Error('Submission pull request changed externally');
        }
        return {url: pr.html_url, number: pr.number};
    };
    const existing = await reconcile();
    if (existing) {
        return existing;
    }
    try {
        const {data} = await octokit.pulls.create({
            ...upstream,
            base: UPSTREAM_BRANCH,
            head,
            title: getPullRequestTitle(metadata),
            body: [
                getPullRequestBody({metadata, login: profile.login, fork, commitSha}),
                proofMarker(job, `${fork.owner}/${fork.repo}`, branch, commitSha),
            ].join('\n\n'),
            maintainer_can_modify: true,
        });
        if (data.head.sha !== commitSha) {
            throw new Error('Submission pull request changed externally');
        }
        return {url: data.html_url, number: data.number};
    } catch (error) {
        // Includes accepted writes whose HTTP response was lost and concurrent creators.
        const recovered = await reconcile();
        if (recovered) {
            return recovered;
        }
        throw error;
    }
}
