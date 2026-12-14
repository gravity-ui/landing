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

export function useThemeSubmission(
    draft: SubmissionDraft,
    onSubmitted: (result: SubmittedTheme | null) => void,
) {
    const themeState = useThemeCreator();
    const names = useThemeNames(true);
    const fieldErrors = validateSubmissionDraft(draft, names);
    const [state, setState] = React.useState<State>({status: 'idle'});
    const [user, setUser] = React.useState<GithubUser | null>(null);
    const [isUserLoading, setUserLoading] = React.useState(true);
    const request = React.useRef<AbortController | null>(null);
    const profileRevision = React.useRef(0);
    const reset = () => setState({status: 'idle'});

    React.useEffect(() => {
        if (takeSignInFailed()) setState({status: 'error', code: 'sign-in'});
        let activeId: number | undefined;
        const stop = refreshOnFocus(async (signal) => {
            if (request.current) return;
            const revision = profileRevision.current;
            try {
                const response = await fetch(API_BASE + '/auth/me', {signal});
                if (!response.ok && response.status !== 401) throw new Error();
                const profile = response.ok ? await response.json() : null;
                if (signal.aborted || revision !== profileRevision.current) return;
                if (activeId && profile?.id !== activeId) {
                    reset();
                    onSubmitted(null);
                }
                activeId = profile?.id;
                setUser(profile);
            } catch {
                if (!signal.aborted && revision === profileRevision.current && !activeId) {
                    setState({status: 'error', code: 'github'});
                }
            } finally {
                if (!signal.aborted) setUserLoading(false);
            }
        });
        return () => {
            stop();
            request.current?.abort();
        };
    }, [onSubmitted]);

    const signIn = React.useCallback(() => {
        if (!saveSubmitReturn(themeState)) {
            setState({status: 'error', code: 'storage'});
            return;
        }
        // The changes stay unsaved: only this redirect skips the leave prompt.
        allowNextPageUnload();
        const returnTo = `${window.location.pathname}?${SUBMIT_RETURN_PARAM}=1`;
        window.location.assign(`${API_BASE}/auth/login?returnTo=${encodeURIComponent(returnTo)}`);
    }, [themeState]);

    const [logoutStatus, setLogoutStatus] = React.useState<'idle' | 'pending' | 'error'>('idle');
    const signOut = React.useCallback(async () => {
        setLogoutStatus('pending');
        try {
            const response = await fetch(`${API_BASE}/auth/logout`, {
                method: 'POST',
                credentials: 'same-origin',
            });
            if (response.ok) {
                profileRevision.current += 1;
                reset();
                setUser(null);
                onSubmitted(null);
                setLogoutStatus('idle');
                return;
            }
        } catch {
            // The session may still be active after a lost response.
        }
        setLogoutStatus('error');
    }, [onSubmitted]);

    async function submit() {
        if (!user || request.current || Object.keys(fieldErrors).length) return;
        const controller = new AbortController();
        profileRevision.current += 1;
        request.current = controller;
        const timer = window.setTimeout(() => controller.abort(), 60000);
        setState({status: 'submitting'});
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
                setUser(null);
                setState({status: 'error', code: 'session-expired'});
                return;
            }
            if (!response.ok) {
                setState({
                    status: 'error',
                    code: result.code ?? 'github',
                    fields: result.fields,
                    forkUrl: result.forkUrl,
                    existingPullRequestUrl: result.existingPullRequestUrl,
                });
                return;
            }
            if (
                !isPullRequestUrl(result.pullRequestUrl) ||
                !Number.isSafeInteger(result.pullRequestNumber)
            )
                throw new Error();
            onSubmitted({theme, userId: user.id, url: result.pullRequestUrl});
            setState({
                status: 'success',
                pullRequestUrl: result.pullRequestUrl,
                pullRequestNumber: result.pullRequestNumber,
            });
        } catch {
            setState({status: 'error', code: 'github'});
        } finally {
            window.clearTimeout(timer);
            request.current = null;
        }
    }

    return {user, isUserLoading, state, fieldErrors, signIn, signOut, logoutStatus, submit, reset};
}
