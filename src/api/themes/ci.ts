import {deflateRawSync} from 'zlib';

import {createAppAuth} from '@octokit/auth-app';
import {Octokit} from '@octokit/rest';

import {parseThemeArtifact} from './artifact';
import {MAX_ARTIFACT_BYTES} from './config';
import {getErrorStatus} from './oauth';
import type {ThemeJob} from './receipt';
import {ReceiptError} from './receipt';
import type {ThemeInput} from './types';

function readRequiredEnv<T extends string>(names: readonly T[]) {
    const values = {} as Record<T, string>;
    const missing: T[] = [];
    for (const name of names) {
        const value = process.env[name];
        if (value) {
            values[name] = value;
        } else {
            missing.push(name);
        }
    }
    if (missing.length) {
        throw new Error(`Missing configuration: ${missing.join(', ')}`);
    }
    return values;
}

export function ciConfig() {
    const env = readRequiredEnv([
        'THEMES_REPOSITORY',
        'THEMES_RENDERER_REVISION',
        'THEMES_RENDERER_TAG',
        'THEMES_GITHUB_APP_ID',
        'THEMES_GITHUB_APP_INSTALLATION_ID',
        'THEMES_GITHUB_APP_PRIVATE_KEY',
    ]);
    // CI runs where the renderer GitHub App is installed; the gallery PR still targets THEMES_REPOSITORY.
    const ciRepository = process.env.THEMES_CI_REPOSITORY || env.THEMES_REPOSITORY;
    const [owner, repo, extra] = ciRepository.split('/');
    const revision = env.THEMES_RENDERER_REVISION;
    const tag = env.THEMES_RENDERER_TAG;
    if (
        !owner ||
        !repo ||
        extra ||
        !/^[a-f0-9]{40}$/.test(revision) ||
        !/^[a-zA-Z0-9._-]+$/.test(tag)
    ) {
        throw new Error('Invalid theme CI configuration');
    }
    return {
        owner,
        repo,
        revision,
        tag,
        appId: env.THEMES_GITHUB_APP_ID,
        installationId: env.THEMES_GITHUB_APP_INSTALLATION_ID,
        privateKey: env.THEMES_GITHUB_APP_PRIVATE_KEY,
    };
}

export function createCiOctokit() {
    const {appId, installationId, privateKey} = ciConfig();
    return new Octokit({
        authStrategy: createAppAuth,
        auth: {
            appId,
            installationId,
            privateKey: Buffer.from(privateKey, 'base64').toString('utf8'),
        },
        request: {timeout: 15000},
    });
}

const RUN_SEARCH_PAGE_SIZE = 100;
// Unrelated runs dispatched in the same window push the job's run onto later pages.
const RUN_SEARCH_MAX_PAGES = 10;

type WorkflowRun = Awaited<ReturnType<Octokit['actions']['getWorkflowRun']>>['data'];

function isJobRun(run: WorkflowRun, job: ThemeJob) {
    return (
        run.display_title === `theme-job:${job.id}` &&
        run.head_sha === job.revision &&
        run.path === '.github/workflows/render-submission.yml' &&
        run.event === 'workflow_dispatch'
    );
}

function isSuccessfulRun(run: WorkflowRun) {
    return run.status === 'completed' && run.conclusion === 'success';
}

export async function findRun(octokit: Octokit, job: ThemeJob, knownRunId?: number) {
    const config = ciConfig();
    assertJobConfiguration(job);
    const minCreated = job.createdAt - 60000;
    const maxCreated = job.dispatchBefore + 60000;
    let best: WorkflowRun | undefined;
    if (knownRunId !== undefined) {
        best = await getJobRun(octokit, {...job, runId: knownRunId});
        if (isSuccessfulRun(best)) {
            return best;
        }
    }
    for (let page = 1; page <= RUN_SEARCH_MAX_PAGES; page++) {
        // Avoid GitHub Actions query filters (event/created): they route to a lagging search index.
        const {data} = await octokit.actions.listWorkflowRuns({
            owner: config.owner,
            repo: config.repo,
            workflow_id: 'render-submission.yml',
            per_page: RUN_SEARCH_PAGE_SIZE,
            page,
        });
        let reachedBeforeWindow = false;
        for (const run of data.workflow_runs) {
            const runCreated = Date.parse(run.created_at);
            if (Number.isFinite(runCreated) && runCreated < minCreated) {
                reachedBeforeWindow = true;
                break;
            }
            if (Number.isFinite(runCreated) && runCreated > maxCreated) {
                continue;
            }
            if (!isJobRun(run, job)) {
                continue;
            }
            if (isSuccessfulRun(run)) {
                return run;
            }
            if (!best || run.status !== 'completed') {
                best = run;
            }
        }
        if (reachedBeforeWindow || page * RUN_SEARCH_PAGE_SIZE >= data.total_count) {
            break;
        }
        if (page === RUN_SEARCH_MAX_PAGES && (!best || best.status === 'completed')) {
            // An unseen sibling may still be active or successful.
            throw new Error(
                `Workflow search for ${job.id} incomplete in the first ${
                    RUN_SEARCH_MAX_PAGES * RUN_SEARCH_PAGE_SIZE
                } of ${data.total_count} runs`,
            );
        }
    }
    return best;
}

export class RendererRevisionChangedError extends Error {}

export function assertJobRepository(job: ThemeJob, config: ReturnType<typeof ciConfig>) {
    if (job.repository !== `${config.owner}/${config.repo}`) {
        throw new ReceiptError('receipt-configuration');
    }
}

export function assertJobConfiguration(job: ThemeJob) {
    const config = ciConfig();
    assertJobRepository(job, config);
    if (job.revision !== config.revision || job.rendererTag !== config.tag) {
        throw new RendererRevisionChangedError('Receipt requires a different renderer');
    }
}

export class WorkflowInputTooLargeError extends Error {}

export function workflowDispatchBody(job: ThemeJob, input: ThemeInput) {
    const json = JSON.stringify(input);
    if (Buffer.byteLength(json) > 1024 * 1024) {
        throw new WorkflowInputTooLargeError('workflow-input-too-large');
    }
    const submission = deflateRawSync(new Uint8Array(Buffer.from(json))).toString('base64');
    const body = {
        ref: job.rendererTag,
        inputs: {
            job_id: job.id,
            revision: job.revision,
            theme_hash: job.themeHash,
            user_id: String(job.userId),
            submission,
        },
    };
    // Count the complete serialized dispatch body, including ref, keys and JSON escaping.
    if (JSON.stringify(body).length > 65535) {
        throw new WorkflowInputTooLargeError('workflow-input-too-large');
    }
    return body;
}

export async function dispatchRun(octokit: Octokit, job: ThemeJob, input: ThemeInput) {
    const config = ciConfig();
    const {data: tag} = await octokit.git.getRef({
        owner: config.owner,
        repo: config.repo,
        ref: `tags/${config.tag}`,
    });
    // Lightweight immutable renderer tags are required. Annotated tags are not accepted.
    if (tag.object.type !== 'commit' || tag.object.sha !== job.revision) {
        throw new Error('Renderer tag does not match pinned revision');
    }
    const body = workflowDispatchBody(job, input);
    try {
        await octokit.request(
            'POST /repos/{owner}/{repo}/actions/workflows/{workflow_id}/dispatches',
            {
                owner: config.owner,
                repo: config.repo,
                workflow_id: 'render-submission.yml',
                ...body,
                headers: {'X-GitHub-Api-Version': '2026-03-10'},
            },
        );
    } catch (error) {
        const status = getErrorStatus(error);
        if (status !== undefined && status >= 400 && status < 500) {
            throw error;
        }
        // Network failures, timeouts and server errors may follow an accepted dispatch.
    }
}

export class RendererWorkflowFailedError extends Error {}

// The run id comes back from the client, so a run that does not belong to the job is rejected.
export class InvalidRunIdError extends Error {}

export function parseRunId(value: unknown) {
    if (value === undefined) {
        return undefined;
    }
    if (typeof value !== 'number' || !Number.isSafeInteger(value) || value <= 0) {
        throw new InvalidRunIdError('run-invalid');
    }
    return value;
}

async function getJobRun(octokit: Octokit, job: ThemeJob & {runId: number}) {
    const {owner, repo} = ciConfig();
    try {
        const {data} = await octokit.actions.getWorkflowRun({owner, repo, run_id: job.runId});
        if (!isJobRun(data, job)) {
            throw new InvalidRunIdError('run-invalid');
        }
        return data;
    } catch (error) {
        if (getErrorStatus(error) === 404) {
            throw new InvalidRunIdError('run-invalid');
        }
        throw error;
    }
}

export async function collectResult(octokit: Octokit, job: ThemeJob, run: WorkflowRun) {
    const {owner, repo} = ciConfig();
    if (run.status !== 'completed') {
        return null;
    }
    if (run.conclusion !== 'success') {
        throw new RendererWorkflowFailedError('Theme renderer workflow failed');
    }
    const artifacts = await octokit.paginate(octokit.actions.listWorkflowRunArtifacts, {
        owner,
        repo,
        run_id: run.id,
        per_page: 100,
    });
    const matches = artifacts.filter(
        (artifact) => artifact.name === `theme-job-${job.id}` && !artifact.expired,
    );
    if (matches.length !== 1 || matches[0].size_in_bytes > MAX_ARTIFACT_BYTES) {
        throw new Error('Unexpected theme artifact');
    }
    const {data} = await octokit.actions.downloadArtifact({
        owner,
        repo,
        artifact_id: matches[0].id,
        archive_format: 'zip',
    });
    const archive = Buffer.from(data as ArrayBuffer);
    if (archive.length > MAX_ARTIFACT_BYTES) {
        throw new Error('Artifact download too large');
    }
    return parseThemeArtifact(archive, {...job, runId: run.id});
}
