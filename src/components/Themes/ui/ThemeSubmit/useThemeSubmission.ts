import React from 'react';

import {SUBMIT_RETURN_PARAM, type SubmissionFailure} from '../../../../api/themes/types';
import {allowNextPageUnload} from '../../../../hooks/useOnLeavePageConfirmation';
import {useThemeNames} from '../../gallery';
import {useThemeCreator} from '../../hooks';
import {type SubmissionDraft, validateSubmissionDraft} from '../../lib/submissionValidation';
import {exportTheme} from '../../lib/themeCreatorExport';
import {
    type SubmittedTheme,
    isPullRequestUrl,
    refreshOnFocus,
    saveSubmitReturn,
    takeSignInFailed,
} from '../../lib/themeCreatorPersistence';

const API_BASE = '/api/themes';
export interface GithubUser {
    id: number;
    login: string;
    name: string;
    avatarUrl: string;
}

type State =
    | {status: 'idle'}
    | {status: 'submitting'}
    | {status: 'success'; pullRequestUrl: string; pullRequestNumber: number}
    | ({status: 'error'} & (
          | SubmissionFailure
          | {
                code: 'sign-in' | 'storage';
                fields?: never;
                forkUrl?: never;
                existingPullRequestUrl?: never;
            }
      ));

type LogoutStatus = 'idle' | 'pending' | 'error';

interface SubmissionStore {
    user: GithubUser | null;
    isUserLoading: boolean;
    logoutStatus: LogoutStatus;
    state: State;
}

type Action =
    | {type: 'reset'}
    | {type: 'setState'; state: State}
    | {type: 'profileLoaded'; user: GithubUser | null; resetState?: boolean}
    | {type: 'profileError'; showError: boolean}
    | {type: 'logoutStart'}
    | {type: 'logoutSuccess'}
    | {type: 'logoutError'}
    | {type: 'sessionExpired'};

const INITIAL_STORE: SubmissionStore = {
    user: null,
    isUserLoading: true,
    logoutStatus: 'idle',
    state: {status: 'idle'},
};

function submissionReducer(store: SubmissionStore, action: Action): SubmissionStore {
    switch (action.type) {
        case 'reset':
            return {...store, state: {status: 'idle'}};
        case 'setState':
            return {...store, state: action.state};
        case 'profileLoaded':
            return {
                ...store,
                user: action.user,
                isUserLoading: false,
                state: action.resetState ? {status: 'idle'} : store.state,
            };
        case 'profileError':
            return {
                ...store,
                isUserLoading: false,
                state: action.showError ? {status: 'error', code: 'github'} : store.state,
            };
        case 'logoutStart':
            return {...store, logoutStatus: 'pending'};
        case 'logoutSuccess':
            return {...store, user: null, logoutStatus: 'idle', state: {status: 'idle'}};
        case 'logoutError':
            return {...store, logoutStatus: 'error'};
        case 'sessionExpired':
            return {...store, user: null, state: {status: 'error', code: 'session-expired'}};
        default:
            return store;
    }
}

export function useThemeSubmission(
    draft: SubmissionDraft,
    onSubmitted: (result: SubmittedTheme | null) => void,
) {
    const themeState = useThemeCreator();
    const names = useThemeNames(true);
    const fieldErrors = validateSubmissionDraft(draft, names);
    const [{user, isUserLoading, logoutStatus, state}, dispatch] = React.useReducer(
        submissionReducer,
        INITIAL_STORE,
    );
    const request = React.useRef<AbortController | null>(null);
    const profileRevision = React.useRef(0);
    const reset = React.useCallback(() => dispatch({type: 'reset'}), []);

    React.useEffect(() => {
        if (takeSignInFailed()) {
            dispatch({type: 'setState', state: {status: 'error', code: 'sign-in'}});
        }
        let activeId: number | undefined;
        const stop = refreshOnFocus(async (signal) => {
            if (request.current) return;
            const revision = profileRevision.current;
            try {
                const response = await fetch(API_BASE + '/auth/me', {signal});
                if (!response.ok && response.status !== 401) throw new Error();
                const profile = response.ok ? await response.json() : null;
                if (signal.aborted || revision !== profileRevision.current) return;
                const accountChanged = Boolean(activeId && profile?.id !== activeId);
                if (accountChanged) {
                    onSubmitted(null);
                }
                activeId = profile?.id;
                dispatch({type: 'profileLoaded', user: profile, resetState: accountChanged});
            } catch {
                if (!signal.aborted) {
                    dispatch({
                        type: 'profileError',
                        showError: revision === profileRevision.current && !activeId,
                    });
                }
            }
        });
        return () => {
            stop();
            request.current?.abort();
        };
    }, [onSubmitted]);

    const signIn = React.useCallback(() => {
        if (!saveSubmitReturn(themeState)) {
            dispatch({type: 'setState', state: {status: 'error', code: 'storage'}});
            return;
        }
        // The changes stay unsaved: only this redirect skips the leave prompt.
        allowNextPageUnload();
        const returnTo = `${window.location.pathname}?${SUBMIT_RETURN_PARAM}=1`;
        window.location.assign(`${API_BASE}/auth/login?returnTo=${encodeURIComponent(returnTo)}`);
    }, [themeState]);

    const signOut = React.useCallback(async () => {
        dispatch({type: 'logoutStart'});
        try {
            const response = await fetch(`${API_BASE}/auth/logout`, {
                method: 'POST',
                credentials: 'same-origin',
            });
            if (response.ok) {
                profileRevision.current += 1;
                onSubmitted(null);
                dispatch({type: 'logoutSuccess'});
                return;
            }
        } catch {
            // The session may still be active after a lost response.
        }
        dispatch({type: 'logoutError'});
    }, [onSubmitted]);

    async function submit() {
        if (!user || request.current || Object.keys(fieldErrors).length) return;
        const controller = new AbortController();
        profileRevision.current += 1;
        request.current = controller;
        const timer = window.setTimeout(() => controller.abort(), 60000);
        dispatch({type: 'setState', state: {status: 'submitting'}});
        try {
            const theme = exportTheme({themeState, format: 'json', ignoreDefaultValues: true});
            const response = await fetch(API_BASE + '/submit', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({userId: user.id, meta: draft, theme: JSON.parse(theme)}),
                signal: controller.signal,
            });
            const result = await response.json();
            if (response.status === 401 || result.code === 'session-expired') {
                dispatch({type: 'sessionExpired'});
                return;
            }
            if (!response.ok) {
                dispatch({
                    type: 'setState',
                    state: {
                        status: 'error',
                        code: result.code ?? 'github',
                        fields: result.fields,
                        forkUrl: result.forkUrl,
                        existingPullRequestUrl: result.existingPullRequestUrl,
                    },
                });
                return;
            }
            if (
                !isPullRequestUrl(result.pullRequestUrl) ||
                !Number.isSafeInteger(result.pullRequestNumber)
            )
                throw new Error();
            onSubmitted({theme, userId: user.id, url: result.pullRequestUrl});
            dispatch({
                type: 'setState',
                state: {
                    status: 'success',
                    pullRequestUrl: result.pullRequestUrl,
                    pullRequestNumber: result.pullRequestNumber,
                },
            });
        } catch {
            dispatch({type: 'setState', state: {status: 'error', code: 'github'}});
        } finally {
            window.clearTimeout(timer);
            request.current = null;
        }
    }

    return {user, isUserLoading, state, fieldErrors, signIn, signOut, logoutStatus, submit, reset};
}
