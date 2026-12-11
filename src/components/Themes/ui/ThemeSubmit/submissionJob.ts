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
    // Renewal replaces the signed receipt in the original slot, atomically for all tabs.
    storageReceipt?: string;
    needsNewReceipt?: boolean;
    input: ThemeInput;
    expiresAt: number;
    dispatchAttempted: boolean;
    userId: number;
    requestFingerprint?: string;
    // Workflow run reported by the server; sent back so it does not search for the run again.
    runId?: number;
}

export const receiptSlot = (job: StoredSubmission) => job.storageReceipt ?? job.receipt;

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
        return job && receiptSlot(job) === receipt ? job : null;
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
                (candidate !== key && candidate !== submissionKey(key, receiptSlot(job)))
            )
                continue;
            if (!Number.isFinite(job.expiresAt) || job.expiresAt <= Date.now()) {
                clearSubmission(key, receiptSlot(job));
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
            jobs.find(
                (job) =>
                    receiptSlot(job) === preferred &&
                    (job.dispatchAttempted || job.needsNewReceipt),
            ) ??
            (includeDispatched
                ? jobs.find((job) => job.dispatchAttempted || job.needsNewReceipt)
                : null) ??
            null
        );
    } catch {
        throw new SubmissionStorageError();
    }
}

export function saveSubmission(key: string, job: StoredSubmission) {
    try {
        // Existing receipts stay readable by tabs running the previous client.
        const legacy = readJob(key);
        const target =
            legacy && receiptSlot(legacy) === receiptSlot(job)
                ? key
                : submissionKey(key, receiptSlot(job));
        localStorage.setItem(target, JSON.stringify(job));
    } catch {
        throw new SubmissionStorageError();
    }
}

export function clearSubmission(key: string, receipt: string) {
    try {
        localStorage.removeItem(submissionKey(key, receipt));
        const legacy = readJob(key);
        if (legacy && receiptSlot(legacy) === receipt) localStorage.removeItem(key);
    } catch {
        throw new SubmissionStorageError();
    }
}

export function submissionResultBinding(
    key: string,
    job: StoredSubmission,
    matchedFingerprint?: string | null,
) {
    const jobId = uuidv5(receiptSlot(job), uuidv5.URL);
    let fingerprint: string | undefined;
    let payload = job.input.payload;
    if (job.requestFingerprint) {
        try {
            const original = JSON.parse(job.requestFingerprint);
            if (original?.meta && original?.theme) {
                fingerprint = job.requestFingerprint;
                payload = original.theme;
            }
        } catch {
            // Recover an unreadable legacy fingerprint by its receipt.
        }
    }
    const exactDraft = fingerprint || matchedFingerprint;
    if (!fingerprint && matchedFingerprint) payload = JSON.parse(matchedFingerprint).theme;
    const theme = JSON.stringify(payload, null, 2);
    const themeKey = sharedThemeResultKey(`${key}:result`, theme);
    const receiptKey = `${key}:result:receipt:${jobId}`;
    const draftKey = exactDraft ? sharedThemeResultKey(themeKey, exactDraft) : receiptKey;
    // Tabs with different forms still observe the same legacy receipt's completion.
    return {theme, themeKey, draftKey, jobId, completionKey: fingerprint ? draftKey : receiptKey};
}

export function completeSubmission(
    key: string,
    job: StoredSubmission,
    url: string,
    binding: ReturnType<typeof submissionResultBinding>,
) {
    const {draftKey, jobId, completionKey} = binding;
    const record = {url, jobId};
    const sessionSaved = saveSubmittedPullRequest(draftKey, record);
    const sharedSaved = saveSharedSubmissionResult(completionKey, record);
    const draftSaved =
        draftKey === completionKey ? sharedSaved : saveSharedSubmissionResult(draftKey, record);
    if (sharedSaved || sessionSaved) {
        try {
            const slot = receiptSlot(job);
            const stored = loadSubmission(key, slot);
            if (stored?.receipt === job.receipt) {
                clearSubmission(key, slot);
                // Removing the large receipt may free enough quota for the shared result.
                if (!sharedSaved && !saveSharedSubmissionResult(completionKey, record))
                    saveSubmission(key, stored);
            }
        } catch {
            // At least one durable URL already exists.
        }
    }
    return sessionSaved || sharedSaved || draftSaved;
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
export async function withSubmissionLock(key: string, select: () => void | Promise<void>) {
    if (!navigator.locks) throw new SubmissionStorageError();
    await navigator.locks.request(key, async () => select());
}

async function dispatchJob(job: StoredSubmission, key: string, signal: AbortSignal) {
    const stored = loadSubmission(key, receiptSlot(job));
    if (
        signal.aborted ||
        stored?.receipt !== job.receipt ||
        stored.dispatchAttempted ||
        stored.needsNewReceipt
    )
        return null;
    // A lost response must only be reconciled by polling.
    saveSubmission(key, {...stored, dispatchAttempted: true});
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
    const current = loadSubmission(key, receiptSlot(job));
    if (current?.receipt === job.receipt && !signal.aborted) {
        saveSubmission(key, {...current, dispatchAttempted: false});
    }
    if (response.status === 401) {
        return {type: 'error', code: 'session-expired'} as const;
    }
    return toSubmissionEvent(body);
}

// Storage is fresher than the job object the polling loop started with.
function storedRunId(job: StoredSubmission, key: string) {
    return loadSubmission(key, receiptSlot(job))?.runId;
}

function saveRunId(job: StoredSubmission, key: string, runId: number | undefined) {
    const stored = loadSubmission(key, receiptSlot(job));
    if (stored?.receipt !== job.receipt || stored.runId === runId) {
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
