import React from 'react';

import {DISPATCH_WINDOW_MS} from '../../../../api/themes/config';

import {
    SUBMISSION_STEP,
    SUBMISSION_STEP_COUNT,
    SUBMIT_RETURN_PARAM,
} from '../../../../api/themes/types';
import {allowNextPageUnload} from '../../../../hooks/useOnLeavePageConfirmation';
import {useThemeNames} from '../../gallery';
import {toThemeId} from '../../gallery/schema';
import {useThemeCreator, useThemePaletteColor} from '../../hooks';
import {
    type SubmissionDraft,
    type SubmissionFieldErrors,
    validateSubmissionDraft,
} from '../../lib/submissionValidation';
import {exportTheme} from '../../lib/themeCreatorExport';
import {
    loadSharedSubmissionResult,
    saveSharedSubmissionResult,
    saveSubmitReturn,
    saveSubmittedPullRequest,
    sharedThemeResultKey,
    takeSignInFailed,
} from '../../lib/themeCreatorPersistence';

import {
    ACTIVE_JOB_KEY,
    API_BASE,
    SubmissionStorageError,
    advanceSubmission,
    clearSubmission,
    findSubmission,
    loadSubmission,
    saveSubmission,
    submissionKey,
} from './submissionJob';
import type {StoredSubmission} from './submissionJob';
import type {SubmissionErrorCode, SubmittedTheme} from './types';

// Fast polling only while the dispatched run is not found yet.
const DISPATCH_POLL_INTERVAL_MS = 2000;
// Rendering takes minutes, and every status call spends the shared GitHub App rate limit.
const RENDERING_POLL_INTERVAL_MS = 10000;
// Network errors and proxy error pages are retried with backoff, then shown as a GitHub error.
const MAX_TRANSPORT_FAILURES = 5;
const MAX_TRANSPORT_BACKOFF_MS = 60000;

export interface GithubUser {
    id: number;
    login: string;
    name: string;
    avatarUrl: string;
}

type SubmissionState =
    | {status: 'idle'}
    | {status: 'submitting'; stepIndex: number; stepCount: number}
    | {
          status: 'success';
          pullRequestUrl: string;
          pullRequestNumber: number;
          job: StoredSubmission;
          theme: string;
      }
    | {
          status: 'error';
          code: SubmissionErrorCode;
          rejectedName?: string;
          forkUrl?: string;
          fields?: SubmissionFieldErrors;
      };

export function useThemeSubmission(
    isOpen: boolean,
    draft: SubmissionDraft,
    onSubmitted: (result: SubmittedTheme) => void,
) {
    const takenNames = useThemeNames(isOpen);
    const fieldErrors = React.useMemo(
        () => validateSubmissionDraft(draft, takenNames),
        [draft, takenNames],
    );
    const themeState = useThemeCreator();
    const [brandColor] = useThemePaletteColor({token: 'brand', theme: 'light'});
    const [user, setUser] = React.useState<GithubUser | null>(null);
    // Until the session is known the dialog shows neither sign-in nor the form.
    const [isUserLoading, setUserLoading] = React.useState(true);
    const [state, setState] = React.useState<SubmissionState>({status: 'idle'});
    const [activeJob, setActiveJob] = React.useState<StoredSubmission | null>(null);

    const preparedJob = React.useRef<{job: StoredSubmission; reuseBefore: number} | null>(null);

    // Back from a GitHub sign-in that the server could not finish.
    React.useEffect(() => {
        if (isOpen && takeSignInFailed()) {
            setState({status: 'error', code: 'sign-in'});
        }
    }, [isOpen]);

    // The session is checked with the page, not on opening, so the dialog
    // opens straight on the right step.
    React.useEffect(() => {
        const controller = new AbortController();
        fetch(`${API_BASE}/auth/me`, {signal: controller.signal, credentials: 'same-origin'})
            .then((response) => (response.ok ? response.json() : null))
            .then((data: GithubUser | null) => {
                if (data && Number.isSafeInteger(data.id) && data.id > 0) {
                    setUser(data);
                }
                setUserLoading(false);
            })
            .catch(() => {
                if (!controller.signal.aborted) {
                    setUserLoading(false);
                }
            });
        return () => controller.abort();
    }, []);

    const theme = React.useMemo(() => {
        try {
            return exportTheme({themeState, format: 'json'});
        } catch {
            return null;
        }
    }, [themeState]);
    const requestBody = React.useMemo(
        () =>
            theme &&
            JSON.stringify({
                meta: {...draft, brandColor: brandColor.value},
                theme: JSON.parse(theme),
            }),
        [draft, brandColor.value, theme],
    );
    const editor = React.useRef({theme, requestBody});
    React.useEffect(() => {
        editor.current = {theme, requestBody};
    }, [theme, requestBody]);
    // GitHub sign-in leaves the page: the unsaved editor state is kept for the
    // way back, where the Themer restores it and reopens this dialog.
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
                preparedJob.current = null;
                setUser(null);
                setActiveJob(null);
                setState({status: 'idle'});
                setLogoutStatus('idle');
                return;
            }
        } catch {
            // The session may still be active after a lost response.
        }
        setLogoutStatus('error');
    }, []);

    const [pollAttempt, retryPolling] = React.useReducer((value: number) => value + 1, 0);
    const activeKey = user ? `${ACTIVE_JOB_KEY}:${user.id}` : null;
    const resultKey = activeKey ? `${activeKey}:result` : null;
    React.useEffect(() => {
        if (!resultKey || !theme) return undefined;
        const themeKey = sharedThemeResultKey(resultKey, theme);
        const restoreResult = () => {
            const result = loadSharedSubmissionResult(resultKey, themeKey, theme);
            if (result) {
                saveSubmittedPullRequest(result.url, result.theme);
                onSubmitted(result);
            }
        };
        restoreResult();
        const onStorage = (event: StorageEvent) => {
            if (event.key === themeKey || event.key === resultKey) restoreResult();
        };
        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
    }, [resultKey, theme, onSubmitted]);

    React.useEffect(() => {
        try {
            setActiveJob(
                activeKey && user
                    ? findSubmission(activeKey, user.id, editor.current.requestBody)
                    : null,
            );
        } catch {
            setState({status: 'error', code: 'storage'});
        }
    }, [activeKey, user]);
    React.useEffect(() => {
        if (!activeJob || !user || !activeKey || !resultKey) {
            return undefined;
        }
        try {
            window.sessionStorage.setItem(activeKey, activeJob.receipt);
        } catch {
            // Shared receipt discovery still works if the tab cannot remember its selection.
        }
        const controller = new AbortController();
        let timer: ReturnType<typeof setTimeout>;
        let pollInterval = DISPATCH_POLL_INTERVAL_MS;
        let transportFailures = 0;
        // Every open tab would spend the shared GitHub App rate limit: only the visible one polls.
        // The loop pauses while the page is hidden and resumes when it is shown again.
        let isPaused = false;
        const poll = async () => {
            if (document.visibilityState !== 'visible') {
                isPaused = true;
                return;
            }
            try {
                if (activeJob.userId !== user.id || !loadSubmission(activeKey, activeJob.receipt)) {
                    setActiveJob(null);
                    setState({status: 'idle'});
                    return;
                }
                const event = await advanceSubmission(
                    activeJob,
                    activeKey,
                    controller.signal,
                    (count) => {
                        setState({
                            status: 'submitting',
                            stepIndex: SUBMISSION_STEP.pullRequest,
                            stepCount: count,
                        });
                    },
                );
                if (controller.signal.aborted) {
                    return;
                }
                transportFailures = 0;
                if (event.type === 'error' && event.code === 'session-expired') {
                    setUser(null);
                }
                if (event.type === 'done') {
                    // Old receipts can lack a request fingerprint; the canonical payload is still theirs.
                    const theme = JSON.stringify(
                        activeJob.requestFingerprint
                            ? JSON.parse(activeJob.requestFingerprint).theme
                            : activeJob.input.payload,
                        null,
                        2,
                    );
                    const themeKey = sharedThemeResultKey(resultKey, theme);
                    const sessionSaved = saveSubmittedPullRequest(event.pullRequestUrl, theme);
                    const sharedSaved = saveSharedSubmissionResult(themeKey, event.pullRequestUrl);
                    if (theme === editor.current.theme) {
                        onSubmitted({url: event.pullRequestUrl, theme});
                    }
                    if (sessionSaved || sharedSaved) {
                        try {
                            clearSubmission(activeKey, activeJob.receipt);
                            // Removing the receipt can free the space needed by the shared URL.
                            if (!sharedSaved)
                                saveSharedSubmissionResult(themeKey, event.pullRequestUrl);
                        } catch {
                            // A remaining receipt reconciles the same PR after reload.
                        }
                    }
                    setActiveJob(null);
                    setState({
                        status: 'success',
                        pullRequestUrl: event.pullRequestUrl,
                        pullRequestNumber: event.pullRequestNumber,
                        job: activeJob,
                        theme,
                    });
                    return;
                }
                if (event.type === 'step') {
                    pollInterval =
                        event.runId === undefined
                            ? DISPATCH_POLL_INTERVAL_MS
                            : RENDERING_POLL_INTERVAL_MS;
                    setState({
                        status: 'submitting',
                        stepIndex: event.index,
                        stepCount: event.count,
                    });
                } else if (event.code === 'run-invalid') {
                    // advanceSubmission dropped the stored run id; the next poll searches for the run.
                    pollInterval = DISPATCH_POLL_INTERVAL_MS;
                } else {
                    if (event.terminal) {
                        clearSubmission(activeKey, activeJob.receipt);
                        setActiveJob(null);
                    }
                    setState({
                        status: 'error',
                        code: event.code,
                        rejectedName:
                            event.code === 'name-taken' ? activeJob.input.metadata.name : undefined,
                        fields: event.fields,
                        forkUrl: event.forkUrl,
                    });
                    return;
                }
            } catch (error) {
                if (controller.signal.aborted) {
                    return;
                }
                if (error instanceof SubmissionStorageError) {
                    setState({status: 'error', code: 'storage'});
                    return;
                }
                // A lost response is not a new submission. Resume the same durable job.
                transportFailures += 1;
                if (transportFailures >= MAX_TRANSPORT_FAILURES) {
                    // Retry re-enters polling of the same job.
                    setState({status: 'error', code: 'github'});
                    return;
                }
            }
            timer = setTimeout(
                poll,
                Math.min(pollInterval * 2 ** transportFailures, MAX_TRANSPORT_BACKOFF_MS),
            );
        };
        const resumeWhenVisible = () => {
            if (isPaused && document.visibilityState === 'visible') {
                isPaused = false;
                poll();
            }
        };
        document.addEventListener('visibilitychange', resumeWhenVisible);
        setState({
            status: 'submitting',
            stepIndex: SUBMISSION_STEP.sending,
            stepCount: SUBMISSION_STEP_COUNT,
        });
        poll();
        return () => {
            controller.abort();
            clearTimeout(timer);
            document.removeEventListener('visibilitychange', resumeWhenVisible);
        };
    }, [activeJob, user, activeKey, resultKey, pollAttempt, onSubmitted]);

    const submit = React.useCallback(async () => {
        if (!user || !activeKey) {
            return;
        }
        if (activeJob) {
            // Re-enter polling without reserving another attempt.
            retryPolling();
            return;
        }
        if (Object.keys(fieldErrors).length) {
            setState({status: 'error', code: 'invalid-metadata', fields: fieldErrors});
            return;
        }
        if (!requestBody) {
            setState({status: 'error', code: 'invalid'});
            return;
        }
        setState({
            status: 'submitting',
            stepIndex: SUBMISSION_STEP.sending,
            stepCount: SUBMISSION_STEP_COUNT,
        });
        try {
            let prepared = preparedJob.current;
            if (
                !prepared ||
                prepared.job.userId !== user.id ||
                prepared.job.requestFingerprint !== requestBody ||
                prepared.reuseBefore <= Date.now() ||
                prepared.job.expiresAt <= Date.now()
            ) {
                // Preparation has no side effects. Only reuse it while dispatch can still start.
                const reuseBefore = Date.now() + DISPATCH_WINDOW_MS;
                const response = await fetch(`${API_BASE}/submit`, {
                    method: 'POST',
                    credentials: 'same-origin',
                    headers: {'Content-Type': 'application/json'},
                    body: requestBody,
                });
                const result = await response.json();
                if (!response.ok || typeof result.receipt !== 'string') {
                    if (response.status === 401 || result.code === 'session-expired') {
                        setUser(null);
                    }
                    setState({
                        status: 'error',
                        code: response.status === 401 ? 'session-expired' : result.code || 'github',
                        rejectedName: result.code === 'name-taken' ? draft.name : undefined,
                        fields: result.fields,
                    });
                    return;
                }
                const job: StoredSubmission = {
                    ...result,
                    userId: user.id,
                    dispatchAttempted: false,
                    requestFingerprint: requestBody,
                };
                prepared = {job, reuseBefore};
                preparedJob.current = prepared;
            }
            // Both receipt and immutable canonical input are durable before dispatch starts.
            const {job} = prepared;
            const current = findSubmission(activeKey, user.id, job.requestFingerprint);
            if (current) {
                if (current.requestFingerprint === job.requestFingerprint) {
                    setActiveJob(current);
                } else {
                    setState({status: 'error', code: 'other-submission'});
                }
            } else {
                saveSubmission(activeKey, job);
                setActiveJob(job);
            }

            preparedJob.current = null;
        } catch (error) {
            setState({
                status: 'error',
                code: error instanceof SubmissionStorageError ? 'storage' : 'github',
            });
        }
    }, [activeJob, fieldErrors, requestBody, user, activeKey, draft.name]);

    const reset = React.useCallback(() => {
        if (activeKey && activeJob) {
            try {
                clearSubmission(activeKey, activeJob.receipt);
            } catch {
                setState({status: 'error', code: 'storage'});
                return;
            }
        }
        preparedJob.current = null;
        setActiveJob(null);
        setState({status: 'idle'});
    }, [activeKey, activeJob]);

    const isJobEdited = Boolean(
        state.status === 'error' && activeJob && activeJob.requestFingerprint !== requestBody,
    );
    // dispatchJob persists the flag before the request, so storage is fresher than activeJob.
    const readDispatchFlag = React.useCallback(() => {
        if (state.status !== 'error' || !activeJob || !activeKey) {
            return false;
        }
        try {
            return Boolean(loadSubmission(activeKey, activeJob.receipt)?.dispatchAttempted);
        } catch {
            // Keep the receipt until its dispatch state can be checked.
            return true;
        }
    }, [state, activeJob, activeKey]);
    const subscribeToDispatch = React.useCallback(
        (notify: () => void) => {
            const onStorage = (event: StorageEvent) => {
                if (
                    event.key === null ||
                    event.key === activeKey ||
                    (activeKey &&
                        activeJob &&
                        event.key === submissionKey(activeKey, activeJob.receipt))
                ) {
                    notify();
                }
            };
            window.addEventListener('storage', onStorage);
            return () => window.removeEventListener('storage', onStorage);
        },
        [activeJob, activeKey],
    );
    const isJobDispatched = React.useSyncExternalStore(
        subscribeToDispatch,
        readDispatchFlag,
        () => false,
    );
    // A dispatched job has spent a daily attempt and the server finalizes the rendered input,
    // so it is kept until it completes or fails terminally. Only an undispatched job is dropped.
    React.useEffect(() => {
        if (isJobEdited && !isJobDispatched && !readDispatchFlag()) {
            reset();
        }
    }, [isJobEdited, isJobDispatched, readDispatchFlag, reset]);
    const isRenderedVersionStale = isJobEdited && isJobDispatched;

    const matchesSubmittedDraft =
        state.status === 'success' &&
        (state.job.requestFingerprint
            ? state.job.requestFingerprint === requestBody
            : state.theme === theme &&
              state.job.input.metadata.name === draft.name.trim() &&
              state.job.input.metadata.description?.en === draft.descriptionEn.trim() &&
              state.job.input.metadata.description?.ru ===
                  (draft.descriptionRu.trim() || draft.descriptionEn.trim()) &&
              JSON.stringify(state.job.input.metadata.tags) === JSON.stringify(draft.tags));
    return {
        user,
        isUserLoading,
        state:
            (state.status === 'success' && !matchesSubmittedDraft) ||
            (state.status === 'error' &&
                state.rejectedName !== undefined &&
                toThemeId(state.rejectedName) !== toThemeId(draft.name))
                ? ({status: 'idle'} as const)
                : state,
        fieldErrors,
        isJobDispatched,
        isRenderedVersionStale,
        signIn,
        signOut,
        logoutStatus,
        submit,
        reset,
    };
}
