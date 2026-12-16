import {DEFAULT_THEME} from '@gravity-ui/uikit-themer';
import {v5 as uuidv5} from 'uuid';

import {SIGN_IN_FAILED_PARAM, SUBMIT_RETURN_PARAM} from '../../../api/themes/types';

import type {ThemeCreatorState} from './types';

// A tab restores its own editor and form together. The shared draft supports a later
// visit, while the full editor state preserves custom fonts and unsaved changes.
const STATE_KEY = 'gravity-landing:theme-submit:state';

const RESULT_KEY = 'gravity-landing:theme-submit:result';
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

export const isPullRequestUrl = (url: unknown): url is string =>
    typeof url === 'string' &&
    /^https:\/\/github\.com\/[\w-]+\/(?!\.{1,2}\/)[\w.-]+\/pull\/[1-9]\d*$/.test(url);

export interface SubmittedTheme {
    url: string;
    theme: string;
    userId: number;
}

export function saveSubmittedTheme(result: SubmittedTheme | null) {
    try {
        const store = storage();
        store?.removeItem(RESULT_KEY);
        if (result) store?.setItem(RESULT_KEY, JSON.stringify(result));
    } catch {
        // Keep the result in memory when this tab cannot persist it.
    }
}

// A tab can sign in or out while another tab has the form open.
export function refreshOnFocus(refresh: (signal: AbortSignal) => Promise<void>) {
    const controller = new AbortController();
    let pending = false;
    let last = 0;
    const run = async () => {
        if (pending || Date.now() - last < 5000) return;
        pending = true;
        last = Date.now();
        try {
            await refresh(controller.signal);
        } finally {
            pending = false;
        }
    };
    run();
    window.addEventListener('focus', run);
    return () => {
        controller.abort();
        window.removeEventListener('focus', run);
    };
}

export async function restoreSubmittedTheme(
    signal: AbortSignal,
): Promise<SubmittedTheme | null | undefined> {
    try {
        const raw = storage()?.getItem(RESULT_KEY);
        if (!raw) return undefined;
        const result = JSON.parse(raw);
        if (
            !isPullRequestUrl(result.url) ||
            typeof result.theme !== 'string' ||
            !Number.isSafeInteger(result.userId)
        )
            return null;
        const response = await fetch('/api/themes/auth/me', {signal});
        if (response.status === 401) return null;
        if (!response.ok) return undefined;
        if ((await response.json()).id !== result.userId) return null;
        return storage()?.getItem(RESULT_KEY) === raw ? result : undefined;
    } catch {
        return undefined;
    }
}

export function clearSubmitReturn() {
    saveSubmittedTheme(null);
    clearSubmitDraft();
    const store = storage();
    try {
        store?.setItem(STATE_KEY, JSON.stringify({state: null, draft: null}));
    } catch {
        store?.removeItem(STATE_KEY);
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
    if (!fontsComplete) return null;
    const state = value as unknown as ThemeCreatorState;
    // Themer 2 added contrast tokens and renamed the old base-light family.
    const colors = state.gravityTheme.utilityColors;
    const utilityColors = {...DEFAULT_THEME.utilityColors};
    if (Object.keys(utilityColors).every((key) => key in colors)) return state;
    for (const key of Object.keys(utilityColors) as (keyof typeof utilityColors)[]) {
        const previous = key.replace(/^base-contrast-light/, 'base-light') as keyof typeof colors;
        utilityColors[key] = colors[key] ?? colors[previous] ?? utilityColors[key];
    }
    return {...state, gravityTheme: {...state.gravityTheme, utilityColors}};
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
        const state = parseParkedState(value.state);
        const draft = parseDraft(value.draft);
        const sharedSnapshotHash =
            !state && typeof value.sharedSnapshotHash === 'string'
                ? value.sharedSnapshotHash
                : undefined;
        return {
            state,
            draft: state || sharedSnapshotHash ? draft : null,
            sharedSnapshotHash,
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
        const original = store?.getItem(STATE_KEY) ?? null;
        parked = parseSnapshot(original);
        if (reopen) {
            // Keep the draft baseline so returning cannot overwrite a newer draft in another tab.
            if (!parked?.draft) store?.removeItem(STATE_KEY);
            store?.setItem(REOPEN_KEY, '1');
        }
        if (reopen && signInFailed) store?.setItem(SIGN_IN_FAILED_KEY, '1');
        if (parked?.draft && !parked.sharedSnapshotHash) {
            // Use the migrated state as the tab baseline, not a new edit to the shared draft.
            const migrated = JSON.stringify(parked);
            if (migrated !== original) {
                store?.setItem(STATE_KEY, migrated);
                if (window.localStorage.getItem(DRAFT_KEY) === original) {
                    window.localStorage.setItem(DRAFT_KEY, migrated);
                }
            }
            return parked;
        }
        const sharedRaw = window.localStorage.getItem(DRAFT_KEY);
        const saved = parseSnapshot(sharedRaw);
        if (parked?.sharedSnapshotHash) {
            return sharedRaw && uuidv5(sharedRaw, uuidv5.URL) === parked.sharedSnapshotHash
                ? saved
                : parked;
        }
        return parked ?? saved;
    } catch {
        return parked;
    }
}

export function saveSubmitDraft(draft: StoredSubmitDraft, state: ThemeCreatorState) {
    const raw = JSON.stringify({state, draft});
    const store = storage();
    let tabAlreadySaved = false;
    let tabWriteFailed = false;
    try {
        const parkedRaw = store?.getItem(STATE_KEY) ?? null;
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
