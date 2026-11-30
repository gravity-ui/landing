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

export const isPullRequestUrl = (url: string) =>
    /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/pull\/[1-9]\d*$/.test(url);

export function saveSubmittedPullRequest(url: string, theme: string) {
    try {
        const store = storage();
        if (!store || !isPullRequestUrl(url)) return false;
        store.setItem(PULL_REQUEST_KEY, JSON.stringify({url, theme}));
        return true;
    } catch {
        return false;
    }
}

// One small URL per account and theme. Metadata edits do not change the submitted theme.
export function sharedThemeResultKey(key: string, theme: string) {
    return `${key}:${uuidv5(theme, uuidv5.URL)}`;
}

export function saveSharedSubmissionResult(key: string, url: string) {
    try {
        window.localStorage.setItem(key, url);
        return true;
    } catch {
        return false;
    }
}

export function loadSharedSubmissionResult(key: string, themeKey: string, theme: string) {
    try {
        const url = window.localStorage.getItem(themeKey);
        if (url && isPullRequestUrl(url)) return {url, theme};
        // Earlier versions kept the full submission fingerprint in one account slot.
        const raw = window.localStorage.getItem(key);
        const result = raw ? JSON.parse(raw) : null;
        if (
            result &&
            typeof result.url === 'string' &&
            isPullRequestUrl(result.url) &&
            typeof result.fingerprint === 'string' &&
            JSON.stringify(JSON.parse(result.fingerprint).theme, null, 2) === theme
        ) {
            return {url: result.url, theme};
        }
    } catch {
        // The tab copy remains available if the shared store cannot be read.
    }
    return null;
}

export function loadSubmittedPullRequest(theme: string): string | null {
    try {
        const value = storage()?.getItem(PULL_REQUEST_KEY);
        const result: unknown = value ? JSON.parse(value) : null;
        return isRecord(result) &&
            result.theme === theme &&
            typeof result.url === 'string' &&
            isPullRequestUrl(result.url)
            ? result.url
            : null;
    } catch {
        return null;
    }
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
    Boolean(value) && typeof value === 'object' && !Array.isArray(value);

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
        tabAlreadySaved = store?.getItem(STATE_KEY) === raw;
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

export function clearSubmitDraft() {
    try {
        const store = storage();
        const raw = store?.getItem(STATE_KEY);
        store?.removeItem(PENDING_DRAFT_KEY);
        if (!raw) return;
        const snapshot = parseSnapshot(raw);
        const sharedRaw = window.localStorage.getItem(DRAFT_KEY);
        if (
            sharedRaw === raw ||
            (snapshot?.sharedSnapshotHash &&
                sharedRaw &&
                uuidv5(sharedRaw, uuidv5.URL) === snapshot.sharedSnapshotHash)
        ) {
            window.localStorage.removeItem(DRAFT_KEY);
        }
        store?.setItem(STATE_KEY, JSON.stringify({state: snapshot?.state, draft: null}));
    } catch {
        // Storage may be disabled.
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
