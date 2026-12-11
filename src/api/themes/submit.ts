import {randomUUID} from 'crypto';

import {
    RendererWorkflowFailedError,
    assertJobConfiguration,
    assertJobRepository,
    ciConfig,
    collectResult,
    createCiOctokit,
    dispatchRun,
    findRun,
    parseRunId,
    workflowDispatchBody,
} from './ci';
import {DISPATCH_RECONCILIATION_MS, DISPATCH_WINDOW_MS} from './config';
import {buildGalleryFiles} from './gallery-files';
import {
    commitGalleryFiles,
    hasSubmissionProof,
    openPullRequest,
    prepareFork,
    prepareSubmissionBranch,
    readExistingSubmission,
    resolveSubmission,
} from './github-pr';
import {hashJobInput, validatedJobPayload} from './job-input';
import {
    UserSessionExpiredError,
    createUserOctokit,
    fetchGithubProfile,
    getErrorStatus,
} from './oauth';
import {reserveDispatch, submissionJobId} from './quota';
import {RECEIPT_TTL_SECONDS, ReceiptError, signReceipt, verifyReceipt} from './receipt';
import {validateThemeSubmission} from './submission-validation';
import {SUBMISSION_STEP, SUBMISSION_STEP_COUNT} from './types';
import type {SubmissionEvent, ThemeInput} from './types';

// Preparation has no external write or quota charge: save its response before dispatch.
export async function submitTheme(token: string, body: unknown) {
    const config = ciConfig();
    const {octokit, profile, metadata, payload, upstreamState, priorJob} =
        await validateThemeSubmission(token, body);
    if (priorJob) {
        assertJobRepository(priorJob, config);
    }
    const themeHash = hashJobInput(metadata, payload);
    const {pr, ...branch} = await prepareSubmissionBranch(
        octokit,
        profile,
        metadata.id,
        themeHash,
        priorJob,
    );
    const createdAt = Date.now();
    const job = {
        id: submissionJobId(profile.id, randomUUID()),
        userId: profile.id,
        createdAt,
        dispatchBefore: createdAt + DISPATCH_WINDOW_MS,
        themeHash,
        ...branch,
        revision: config.revision,
        repository: `${config.owner}/${config.repo}`,
        rendererTag: config.tag,
        upstream: upstreamState,
    };
    const input = {metadata, payload};
    workflowDispatchBody(job, input);
    const existingPr =
        pr?.state === 'open' && hasSubmissionProof(job, pr)
            ? {number: pr.number, themeId: metadata.id}
            : undefined;
    return {
        userId: profile.id,
        receipt: await signReceipt({...job, existingPr}),
        input,
        expiresAt: createdAt + RECEIPT_TTL_SECONDS * 1000,
    };
}

async function authenticate(token: string, receipt: unknown) {
    const octokit = createUserOctokit(token);
    const profile = await fetchGithubProfile(octokit).catch((error: unknown) => {
        if (getErrorStatus(error) === 401) {
            throw new UserSessionExpiredError();
        }
        throw error;
    });
    const job = await verifyReceipt(receipt, profile.id);
    assertJobConfiguration(job);
    return {octokit, profile, job};
}

export async function dispatchThemeJob(token: string, receipt: unknown, input: ThemeInput) {
    const {job} = await authenticate(token, receipt);
    if (!validatedJobPayload(input, job.themeHash)) {
        throw new ReceiptError('receipt-input');
    }
    if (job.existingPr) {
        // This receipt only reads the PR. Status checks its live head and returns the result.
        return {accepted: true};
    }
    const ci = createCiOctokit();
    if (await findRun(ci, job)) {
        return {accepted: true};
    }
    if (Date.now() > job.dispatchBefore) {
        throw new ReceiptError('dispatch-expired');
    }
    workflowDispatchBody(job, input);
    await reserveDispatch(ci, job.userId);
    await dispatchRun(ci, job, input);
    return {accepted: true};
}

// No dispatch, quota reservation, fork or PR mutation in status requests.
// A successful run id can be reused directly across status and finalize calls.
export async function readThemeJob(
    token: string,
    receipt: unknown,
    knownRunId: unknown,
): Promise<SubmissionEvent> {
    const {octokit, job} = await authenticate(token, receipt);
    if (job.existingPr) {
        return readExistingSubmission(octokit, job, job.existingPr);
    }
    const ci = createCiOctokit();
    const run = await findRun(ci, job, parseRunId(knownRunId));
    if (!run) {
        if (Date.now() > job.dispatchBefore + DISPATCH_RECONCILIATION_MS) {
            return {type: 'error', code: 'dispatch-unconfirmed', terminal: true};
        }
        return {type: 'step', index: SUBMISSION_STEP.waiting, count: SUBMISSION_STEP_COUNT};
    }
    try {
        const result = await collectResult(ci, job, run);
        return {
            type: 'step',
            index: result ? SUBMISSION_STEP.pullRequest : SUBMISSION_STEP.rendering,
            count: SUBMISSION_STEP_COUNT,
            runId: run.id,
        };
    } catch (error) {
        if (error instanceof RendererWorkflowFailedError) {
            return {type: 'error', code: 'preview', terminal: true};
        }
        throw error;
    }
}

export async function finalizeThemeJob(
    token: string,
    receipt: unknown,
    knownRunId: unknown,
): Promise<SubmissionEvent> {
    const {octokit, profile, job} = await authenticate(token, receipt);
    if (job.existingPr) {
        return readExistingSubmission(octokit, job, job.existingPr);
    }
    const ci = createCiOctokit();
    const run = await findRun(ci, job, parseRunId(knownRunId));
    if (!run) {
        throw new Error('Workflow not found');
    }
    const result = await collectResult(ci, job, run);
    if (!result) {
        return {
            type: 'step',
            index: SUBMISSION_STEP.rendering,
            count: SUBMISSION_STEP_COUNT,
            runId: run.id,
        };
    }
    const {metadata, payload} = result.input;
    const files = buildGalleryFiles({metadata, payload, previews: result.previews});
    const {branch, pr: existing} = await resolveSubmission(
        octokit,
        profile,
        metadata.id,
        job,
        files,
    );
    if (existing) {
        return {
            type: 'done',
            pullRequestUrl: existing.html_url,
            pullRequestNumber: existing.number,
        };
    }
    const fork = await prepareFork(octokit, profile);
    const commitSha = await commitGalleryFiles({
        octokit,
        fork,
        job,
        metadata,
        files,
        branch,
    });
    const {data: ref} = await octokit.git.getRef({
        owner: fork.owner,
        repo: fork.repo,
        ref: `heads/${branch}`,
    });
    if (ref.object.sha !== commitSha) {
        throw new Error('Submission branch changed externally');
    }
    const pr = await openPullRequest({
        octokit,
        fork,
        metadata,
        profile,
        branch,
        commitSha,
        job,
    });
    return {type: 'done', pullRequestUrl: pr.url, pullRequestNumber: pr.number};
}
