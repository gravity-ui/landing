import {normalizeThemePayload} from '@gravity-ui/themes/validation';
import {v5 as uuidv5} from 'uuid';

import {SIGN_IN_FAILED_PARAM, SUBMIT_RETURN_PARAM} from '../../../api/themes/types';

import type {ThemeCreatorState} from './types';

// A tab restores its own editor and form together. The shared draft supports a later
// visit, while the full editor state preserves custom fonts and unsaved changes.
const STATE_KEY = 'gravity-landing:theme-submit:state';
const PULL_REQUEST_KEY = 'gravity-landing:theme-submit:pull-request';
const REOPEN_KEY = 'gravity-landing:theme-submit:reopen';
const SIGN_IN_FAILED_KEY = 'gravity-landing:theme-submit:sign-in-failed';

export {SUBMIT_RETURN_PARAM, SIGN_IN_FAILED_PARAM};

export function submitReturnCleanupPath(path: string) {
    const url = new URL(path, window.location.origin);
    if (url.searchParams.get(SUBMIT_RETURN_PARAM) !== '1') {
        return null;
    }
    url.searchParams.delete(SUBMIT_RETURN_PARAM);
    url.searchParams.delete(SIGN_IN_FAILED_PARAM);
    return url.pathname + url.search + url.hash;
}

function storage() {
    try {
        return typeof window === 'undefined' ? null : window.sessionStorage;
    } catch {
        return null;
    }
}

export function saveSubmitReturn(state: ThemeCreatorState): boolean {
    try {
        const store = storage();
        if (!store) return false;
        const snapshot = parseSnapshot(store.getItem(STATE_KEY));
        store.setItem(STATE_KEY, JSON.stringify({...snapshot, state}));
        return true;
    } catch {
        return false;
    }
}

export function clearSubmitReturn() {
    clearSubmitDraft();
    const store = storage();
    try {
        store?.removeItem(PULL_REQUEST_KEY);
        store?.setItem(STATE_KEY, JSON.stringify({state: null, draft: null}));
    } catch {
        store?.removeItem(STATE_KEY);
    }
}

export const isPullRequestUrl = (url: unknown): url is string =>
    typeof url === 'string' &&
    /^https:\/\/github\.com\/[\w-]+\/(?!\.{1,2}\/)[\w.-]+\/pull\/[1-9]\d*$/.test(url);

const isRecord = (value: unknown): value is Record<string, unknown> =>
    Boolean(value) && typeof value === 'object' && !Array.isArray(value);

interface StoredResult {
    url: string;
    jobId?: string;
}

export function sharedThemeResultKey(key: string, value: string) {
    return `${key}:${uuidv5(value, uuidv5.URL)}`;
}

export function saveSubmittedPullRequest(key: string, result: StoredResult) {
    try {
        const store = storage();
        if (!store) return false;
        store.setItem(PULL_REQUEST_KEY, JSON.stringify({key, ...result}));
        return true;
    } catch {
        return false;
    }
}

export function saveSharedSubmissionResult(key: string, result: StoredResult) {
    try {
        window.localStorage.setItem(key, JSON.stringify(result));
        return true;
    } catch {
        return false;
    }
}

export function loadSharedResult(key: string) {
    try {
        return parseResult(window.localStorage.getItem(key));
    } catch {
        return null;
    }
}

function parseResult(raw: string | null): StoredResult | null {
    if (!raw) return null;
    const value = JSON.parse(raw);
    return isRecord(value) && typeof value.url === 'string' && isPullRequestUrl(value.url)
        ? {url: value.url, jobId: typeof value.jobId === 'string' ? value.jobId : undefined}
        : null;
}

function loadLegacyTabResult(accountResultKey: string, value: unknown, fingerprint: string) {
    if (!isRecord(value) || !isPullRequestUrl(value.url) || typeof value.theme !== 'string')
        return null;
    const shared = window.localStorage.getItem(sharedThemeResultKey(accountResultKey, value.theme));
    if (shared !== value.url) return null;
    // Previous exports could contain stale literals alongside their color references.
    const previous = normalizeThemePayload(JSON.parse(value.theme));
    const current = normalizeThemePayload(JSON.parse(fingerprint).theme);
    return JSON.stringify(previous) === JSON.stringify(current) ? {url: value.url} : null;
}

function loadUniqueThemeResult(themeKey: string): StoredResult | null {
    const shared = window.localStorage;
    const url = shared.getItem(themeKey);
    let unique: StoredResult | null = isPullRequestUrl(url) ? {url} : null;
    for (let i = 0; i < shared.length; i++) {
        const key = shared.key(i);
        if (!key?.startsWith(themeKey + ':')) continue;
        const result = loadSharedResult(key);
        if (!result) continue;
        if (unique && result.url !== unique.url) return null;
        unique = result;
    }
    return unique;
}

export function loadSubmissionResult(
    accountResultKey: string,
    themeKey: string,
    draftKey: string | null,
    fingerprint: string | null,
    allowUnselected = true,
): StoredResult | null {
    let selected = draftKey;
    try {
        // Prefer this tab's selection when several drafts used the same theme.
        selected ??= storage()?.getItem(accountResultKey) ?? null;
        const raw = storage()?.getItem(PULL_REQUEST_KEY) ?? null;
        const tabRecord = raw && JSON.parse(raw);
        const tabKey = tabRecord?.key;
        if (!selected && !tabKey && fingerprint) {
            const result = loadLegacyTabResult(accountResultKey, tabRecord, fingerprint);
            if (result) return result;
        }
        if (
            typeof tabKey === 'string' &&
            tabKey.startsWith(themeKey + ':') &&
            (!selected || tabKey === selected)
        ) {
            const result = parseResult(raw);
            if (result) return result;
        }
    } catch {
        // The account-scoped shared record can still be read.
    }
    try {
        if (selected?.startsWith(themeKey + ':')) {
            const result = loadSharedResult(selected);
            if (result) return result;
            // A legacy job may complete while its originating tab is closed.
            const receiptKey = storage()?.getItem(selected);
            if (receiptKey?.startsWith(accountResultKey + ':receipt:')) {
                const completed = loadSharedResult(receiptKey);
                if (
                    completed?.jobId &&
                    receiptKey === `${accountResultKey}:receipt:${completed.jobId}`
                )
                    return completed;
            }
        }
        // Old account records with a full fingerprint still identify the exact draft.
        const raw = window.localStorage.getItem(accountResultKey);
        if (raw && fingerprint && JSON.parse(raw)?.fingerprint === fingerprint)
            return parseResult(raw);
        if (!draftKey && allowUnselected && !selected?.startsWith(themeKey + ':')) {
            return loadUniqueThemeResult(themeKey);
        }
    } catch {
        // An unreadable or ambiguous legacy result cannot identify this submission.
    }
    return null;
}

export function selectCompletedSubmission(
    accountResultKey: string,
    themeKey: string,
    draftKey: string,
    record: StoredResult,
) {
    const canRestore = () => {
        const selected = loadSubmissionResult(accountResultKey, themeKey, null, null, false);
        return selected?.url === record.url && selected.jobId === record.jobId;
    };
    if (canRestore()) return true;
    try {
        storage()?.setItem(accountResultKey, draftKey);
        return canRestore();
    } catch {
        return false;
    }
}

// Checks the parts of a parked state the Themer reads without guards. Every
// font of the theme must have its settings, or the font picker breaks.
function parseParkedState(value: unknown): ThemeCreatorState | null {
    if (!isRecord(value)) return null;
    const theme = value.gravityTheme;
    if (
        !isRecord(theme) ||
        !isRecord(theme.baseColors) ||
        !isRecord(theme.privateColors) ||
        !isRecord(theme.utilityColors) ||
        !isRecord(theme.borders) ||
        !isRecord(theme.typography) ||
        !isRecord(theme.typography.fontFamilies) ||
        !isRecord(value.paletteTokens) ||
        !isRecord(value.borders) ||
        !isRecord(value.typography) ||
        !isRecord(value.typography.fontFamilies)
    ) {
        return null;
    }
    const fontSettings = value.typography.fontFamilies;
    const fontsComplete = Object.keys(theme.typography.fontFamilies).every((key) =>
        isRecord(fontSettings[key]),
    );
    return fontsComplete ? (value as unknown as ThemeCreatorState) : null;
}

const DRAFT_KEY = 'gravity-landing:theme-submit:draft';
const PENDING_DRAFT_KEY = `${DRAFT_KEY}:retry`;

export interface StoredSubmitDraft {
    name: string;
    descriptionEn: string;
    descriptionRu: string;
    tags: string[];
}

interface SubmitSnapshot {
    state: ThemeCreatorState | null;
    draft: StoredSubmitDraft | null;
    needsThemeConfirmation: boolean;
    sharedSnapshotHash?: string;
}

function parseDraft(value: unknown): StoredSubmitDraft | null {
    if (!isRecord(value) || typeof value.name !== 'string') return null;
    return {
        name: value.name,
        descriptionEn: typeof value.descriptionEn === 'string' ? value.descriptionEn : '',
        descriptionRu: typeof value.descriptionRu === 'string' ? value.descriptionRu : '',
        tags: Array.isArray(value.tags)
            ? value.tags.filter((tag): tag is string => typeof tag === 'string')
            : [],
    };
}

function parseSnapshot(raw: string | null): SubmitSnapshot | null {
    if (!raw) return null;
    try {
        const value: unknown = JSON.parse(raw);
        if (!isRecord(value)) return null;
        const state = parseParkedState('state' in value ? value.state : value);
        const draft = parseDraft('draft' in value ? value.draft : value);
        return {
            state,
            draft,
            needsThemeConfirmation: Boolean(draft && (!state || value.needsThemeConfirmation)),
            sharedSnapshotHash:
                !state && typeof value.sharedSnapshotHash === 'string'
                    ? value.sharedSnapshotHash
                    : undefined,
        };
    } catch {
        return null;
    }
}

export function restoreSubmitReturn({
    signInFailed,
    reopen,
}: {
    signInFailed: boolean;
    reopen: boolean;
}): SubmitSnapshot | null {
    const store = storage();
    let parked = null;
    try {
        parked = parseSnapshot(store?.getItem(STATE_KEY) ?? null);
        if (reopen) store?.setItem(REOPEN_KEY, '1');
        if (reopen && signInFailed) store?.setItem(SIGN_IN_FAILED_KEY, '1');
        if (parked?.draft && !parked.sharedSnapshotHash) return parked;
        const sharedRaw = window.localStorage.getItem(DRAFT_KEY);
        const saved = parseSnapshot(sharedRaw);
        if (parked?.sharedSnapshotHash) {
            return sharedRaw && uuidv5(sharedRaw, uuidv5.URL) === parked.sharedSnapshotHash
                ? saved
                : parked;
        }
        // Legacy metadata had no revision. Keep its text, but require an explicit theme choice.
        if (parked && saved?.draft && !saved.state) {
            return {...parked, draft: saved.draft, needsThemeConfirmation: true};
        }
        return parked ?? saved;
    } catch {
        return parked;
    }
}

export function saveSubmitDraft(
    draft: StoredSubmitDraft,
    state: ThemeCreatorState,
    needsThemeConfirmation: boolean,
) {
    const raw = JSON.stringify({state, draft, needsThemeConfirmation});
    const store = storage();
    let tabAlreadySaved = false;
    let tabWriteFailed = false;
    try {
        const parkedRaw = store?.getItem(STATE_KEY) ?? null;
        if (needsThemeConfirmation) {
            const parked = parseSnapshot(parkedRaw);
            // Restoring text without its original theme is not an edit to the shared draft.
            if (
                parked?.sharedSnapshotHash &&
                JSON.stringify(parked.draft) === JSON.stringify(draft)
            ) {
                return;
            }
        }
        tabAlreadySaved = parkedRaw === raw;
        if (!tabAlreadySaved) store?.setItem(STATE_KEY, raw);
    } catch {
        tabWriteFailed = true;
    }

    try {
        const previous = window.localStorage.getItem(DRAFT_KEY);
        if (previous !== raw) {
            // Retry a failed copy only while the other tab's draft has not changed.
            if (
                tabAlreadySaved &&
                store?.getItem(PENDING_DRAFT_KEY) !== uuidv5(previous ?? '', uuidv5.URL)
            ) {
                return;
            }
            try {
                window.localStorage.setItem(DRAFT_KEY, raw);
            } catch {
                store?.setItem(PENDING_DRAFT_KEY, uuidv5(previous ?? '', uuidv5.URL));
                return;
            }
        }
        if (tabWriteFailed) {
            // Keep this tab's text even if another tab later replaces the shared theme.
            store?.setItem(
                STATE_KEY,
                JSON.stringify({draft, sharedSnapshotHash: uuidv5(raw, uuidv5.URL)}),
            );
        }
        store?.removeItem(PENDING_DRAFT_KEY);
    } catch {
        // The tab copy remains available if shared storage is disabled.
    }
}

export function clearSubmitDraft(current?: SubmitSnapshot) {
    const store = storage();
    let raw: string | null = null;
    try {
        raw = store?.getItem(STATE_KEY) ?? null;
    } catch {
        // The form still owns the snapshot it displayed.
    }
    const parked = parseSnapshot(raw);
    const cleared = JSON.stringify({state: current?.state ?? parked?.state, draft: null});
    let savedInTab = false;
    try {
        if (store && (raw || current)) {
            store.setItem(STATE_KEY, cleared);
            savedInTab = true;
        }
        store?.removeItem(PENDING_DRAFT_KEY);
    } catch {
        // The shared snapshot can keep the editor if the full tab write exceeds its quota.
    }
    try {
        const sharedRaw = window.localStorage.getItem(DRAFT_KEY);
        if (
            sharedRaw &&
            (sharedRaw === raw ||
                (!raw && current && sharedRaw === JSON.stringify(current)) ||
                (parked?.sharedSnapshotHash &&
                    uuidv5(sharedRaw, uuidv5.URL) === parked.sharedSnapshotHash))
        ) {
            if (savedInTab || !current) {
                window.localStorage.removeItem(DRAFT_KEY);
            } else {
                window.localStorage.setItem(DRAFT_KEY, cleared);
                // The old partial snapshot points at the copy that still contained the draft.
                try {
                    store?.setItem(
                        STATE_KEY,
                        JSON.stringify({sharedSnapshotHash: uuidv5(cleared, uuidv5.URL)}),
                    );
                } catch {
                    store?.removeItem(STATE_KEY);
                }
            }
        }
    } catch {
        // If shared storage is disabled, any existing tab snapshot remains available.
    }
}

// Whether the last GitHub sign-in failed on the server; the flag is consumed.
export function takeSignInFailed() {
    const store = storage();
    if (!store || store.getItem(SIGN_IN_FAILED_KEY) !== '1') {
        return false;
    }
    store.removeItem(SIGN_IN_FAILED_KEY);
    return true;
}

// Whether the submit dialog should reopen; the flag is consumed.
export function takeSubmitReopen() {
    const store = storage();
    if (!store || store.getItem(REOPEN_KEY) !== '1') {
        return false;
    }
    store.removeItem(REOPEN_KEY);
    return true;
}
