import {v5 as uuidv5} from 'uuid';

import {SUBMISSION_STEP} from '../../../../api/themes/types';
import type {SubmissionEvent, ThemeInput} from '../../../../api/themes/types';
import {
    isPullRequestUrl,
    saveSharedSubmissionResult,
    saveSubmittedPullRequest,
    sharedThemeResultKey,
} from '../../lib/themeCreatorPersistence';

import {ERROR_KEYS} from './submissionErrors';

export const API_BASE = '/api/themes';
export const ACTIVE_JOB_KEY = 'themes.activeSubmissionReceipt';

export interface StoredSubmission {
    receipt: string;
    input: ThemeInput;
    expiresAt: number;
    dispatchAttempted: boolean;
    userId: number;
    requestFingerprint?: string;
    // Workflow run reported by the server; sent back so it does not search for the run again.
    runId?: number;
}

export class SubmissionStorageError extends Error {}

export function submissionKey(accountKey: string, receipt: string) {
    return `${accountKey}:job:${receipt}`;
}

function readJob(key: string): StoredSubmission | null {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    try {
        return JSON.parse(raw);
    } catch {
        return null;
    }
}

export function loadSubmission(key: string, receipt: string): StoredSubmission | null {
    try {
        const job = readJob(submissionKey(key, receipt)) ?? readJob(key);
        return job?.receipt === receipt ? job : null;
    } catch {
        throw new SubmissionStorageError();
    }
}

export function findSubmission(
    key: string,
    userId: number,
    matches: (job: StoredSubmission) => boolean,
    includeDispatched = false,
) {
    try {
        // Only discovery scans keys. Polling and cleanup address the receipt directly.
        const keys = Array.from({length: localStorage.length}, (_, index) =>
            localStorage.key(index),
        );
        const jobs: StoredSubmission[] = [];
        for (const candidate of keys) {
            if (!candidate || (candidate !== key && !candidate.startsWith(`${key}:job:`))) continue;
            const job = readJob(candidate);
            if (
                !job ||
                job.userId !== userId ||
                typeof job.receipt !== 'string' ||
                !job.input?.metadata ||
                !job.input.payload ||
                (candidate !== key && candidate !== submissionKey(key, job.receipt))
            )
                continue;
            if (!Number.isFinite(job.expiresAt) || job.expiresAt <= Date.now()) {
                clearSubmission(key, job.receipt);
                continue;
            }
            jobs.push(job);
        }
        let preferred = null;
        try {
            preferred = window.sessionStorage.getItem(key);
        } catch {
            // Other tabs can still resume a receipt from the shared store.
        }
        return (
            jobs.find(matches) ??
            jobs.find((job) => job.receipt === preferred && job.dispatchAttempted) ??
            (includeDispatched ? jobs.find((job) => job.dispatchAttempted) : null) ??
            null
        );
    } catch {
        throw new SubmissionStorageError();
    }
}

export function saveSubmission(key: string, job: StoredSubmission) {
    try {
        // Existing receipts stay readable by tabs running the previous client.
        const target =
            readJob(key)?.receipt === job.receipt ? key : submissionKey(key, job.receipt);
        localStorage.setItem(target, JSON.stringify(job));
    } catch {
        throw new SubmissionStorageError();
    }
}

export function clearSubmission(key: string, receipt: string) {
    try {
        localStorage.removeItem(submissionKey(key, receipt));
        if (readJob(key)?.receipt === receipt) localStorage.removeItem(key);
    } catch {
        throw new SubmissionStorageError();
    }
}

export function submissionResultBinding(
    key: string,
    job: StoredSubmission,
    matchedFingerprint?: string | null,
) {
    // The canonical payload also identifies jobs prepared before fingerprints were stored.
    let payload = job.input.payload;
    const fingerprint = job.requestFingerprint || matchedFingerprint;
    if (fingerprint) {
        try {
            payload = JSON.parse(fingerprint).theme ?? payload;
        } catch {
            // The server already confirmed the canonical input for this receipt.
        }
    }
    const theme = JSON.stringify(payload, null, 2);
    const themeKey = sharedThemeResultKey(`${key}:result`, theme);
    const jobId = uuidv5(job.receipt, uuidv5.URL);
    const draftKey = sharedThemeResultKey(themeKey, fingerprint || job.receipt);
    return {theme, draftKey, jobId};
}

export function completeSubmission(
    key: string,
    job: StoredSubmission,
    url: string,
    binding: ReturnType<typeof submissionResultBinding>,
) {
    const {theme, draftKey, jobId} = binding;
    const record = {url, jobId};
    const sessionSaved = saveSubmittedPullRequest(draftKey, record);
    const sharedSaved = saveSharedSubmissionResult(draftKey, record);
    if (sessionSaved || sharedSaved) {
        try {
            clearSubmission(key, job.receipt);
            // Removing the receipt can free the space needed by the shared URL.
            if (!sharedSaved) saveSharedSubmissionResult(draftKey, record);
        } catch {
            // A remaining receipt reconciles the same PR after reload.
        }
    }
    return {url, theme};
}

const isFiniteNumber = (value: unknown): value is number =>
    typeof value === 'number' && Number.isFinite(value);

function isSubmissionEvent(value: unknown): value is SubmissionEvent {
    if (!value || typeof value !== 'object') {
        return false;
    }
    const event = value as Record<string, unknown>;
    switch (event.type) {
        case 'step':
            return (
                isFiniteNumber(event.index) &&
                isFiniteNumber(event.count) &&
                (event.runId === undefined || isFiniteNumber(event.runId))
            );
        case 'done':
            return (
                typeof event.pullRequestUrl === 'string' &&
                isPullRequestUrl(event.pullRequestUrl) &&
                isFiniteNumber(event.pullRequestNumber)
            );
        case 'error':
            return (
                typeof event.code === 'string' &&
                (event.code === 'run-invalid' ||
                    Object.prototype.hasOwnProperty.call(ERROR_KEYS, event.code))
            );
        default:
            return false;
    }
}

// A body that is not JSON (a proxy error page) did not come from the submission API:
// the caller handles it as a lost response.
async function readJson(response: Response): Promise<unknown> {
    try {
        return await response.json();
    } catch {
        throw new Error(`Unreadable response ${response.status}`);
    }
}

// Guard rejections such as {error: 'forbidden'} carry no submission code: show the generic error.
function toSubmissionEvent(body: unknown): SubmissionEvent {
    return isSubmissionEvent(body) ? body : {type: 'error', code: 'github'};
}

async function requestJob(path: string, body: unknown, signal: AbortSignal) {
    const response = await fetch(`${API_BASE}/${path}`, {
        method: 'POST',
        credentials: 'same-origin',
        signal,
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(body),
    });
    if (response.status === 401) {
        return {type: 'error', code: 'session-expired'} as const;
    }
    return toSubmissionEvent(await readJson(response));
}

// Web Storage has no cross-tab compare-and-set. Serialize receipt selection and dispatch claims.
export function withSubmissionLock<T>(key: string, select: () => T): Promise<T> {
    const locks = window.navigator?.locks;
    return locks ? locks.request(key, select) : Promise.resolve(select());
}

async function dispatchJob(job: StoredSubmission, key: string, signal: AbortSignal) {
    const claimed = await withSubmissionLock(key, () => {
        const stored = loadSubmission(key, job.receipt);
        if (signal.aborted || !stored || stored.dispatchAttempted) return false;
        // A lost response must only be reconciled by polling.
        saveSubmission(key, {...stored, dispatchAttempted: true});
        return true;
    });
    if (!claimed) return null;
    let response: Response;
    try {
        response = await fetch(`${API_BASE}/dispatch`, {
            method: 'POST',
            credentials: 'same-origin',
            signal,
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({receipt: job.receipt, input: job.input}),
        });
    } catch {
        return null;
    }
    if (response.ok) {
        return null;
    }
    let body: unknown;
    if (response.status !== 401) {
        try {
            body = await readJson(response);
        } catch {
            // A proxy error page may hide an accepted dispatch, like a lost response.
            return null;
        }
    }
    // An explicit rejection is not an ambiguous write. Retry can dispatch this receipt.
    const current = loadSubmission(key, job.receipt);
    if (current) {
        saveSubmission(key, {...current, dispatchAttempted: false});
    }
    if (response.status === 401) {
        return {type: 'error', code: 'session-expired'} as const;
    }
    return toSubmissionEvent(body);
}

// Storage is fresher than the job object the polling loop started with.
function storedRunId(job: StoredSubmission, key: string) {
    return loadSubmission(key, job.receipt)?.runId;
}

function saveRunId(job: StoredSubmission, key: string, runId: number | undefined) {
    const stored = loadSubmission(key, job.receipt);
    if (!stored || stored.runId === runId) {
        return;
    }
    saveSubmission(key, {...stored, runId});
}

export async function advanceSubmission(
    job: StoredSubmission,
    key: string,
    signal: AbortSignal,
    onFinalizing: (count: number) => void,
): Promise<SubmissionEvent> {
    const rejection = await dispatchJob(job, key, signal);
    if (rejection) {
        return rejection;
    }
    const runId = storedRunId(job, key);
    const event = await requestJob('status', {receipt: job.receipt, runId}, signal);
    if (event.type === 'error' && event.code === 'run-invalid') {
        saveRunId(job, key, undefined);
        return event;
    }
    if (event.type !== 'step') {
        return event;
    }
    saveRunId(job, key, event.runId);
    if (event.index === SUBMISSION_STEP.pullRequest && !signal.aborted) {
        onFinalizing(event.count);
        const finalized = await requestJob(
            'finalize',
            {receipt: job.receipt, runId: event.runId},
            signal,
        );
        if (finalized.type === 'error' && finalized.code === 'run-invalid') {
            saveRunId(job, key, undefined);
        }
        return finalized;
    }
    return event;
}
