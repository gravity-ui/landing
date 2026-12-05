import {buildThemeMetadata, validateThemePayload} from '@gravity-ui/themes/validation';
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
    isPullRequestUrl,
    loadSharedResult,
    loadSubmissionResult,
    saveSubmitReturn,
    selectCompletedSubmission,
    sharedThemeResultKey,
    takeSignInFailed,
} from '../../lib/themeCreatorPersistence';

import {
    ACTIVE_JOB_KEY,
    API_BASE,
    SubmissionStorageError,
    advanceSubmission,
    clearSubmission,
    completeSubmission,
    findSubmission,
    loadSubmission,
    receiptSlot,
    saveSubmission,
    submissionKey,
    submissionResultBinding,
    withSubmissionLock,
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
          savedWithDraft: boolean;
          unsavedBinding?: ReturnType<typeof submissionResultBinding>;
      }
    | {
          status: 'error';
          code: SubmissionErrorCode;
          rejectedName?: string;
          resumeReceipt?: string;
          forkUrl?: string;
          existingPullRequestUrl?: string;
          fields?: SubmissionFieldErrors;
      };

export function useThemeSubmission(
    isOpen: boolean,
    draft: SubmissionDraft,
    onSubmitted: (result: SubmittedTheme | null) => void,
    hasDraft = true,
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

    const preparation = React.useRef<AbortController | null>(null);
    React.useEffect(() => () => preparation.current?.abort(), [user?.id]);
    const preparedJob = React.useRef<{
        job: StoredSubmission;
        reuseBefore: number;
        replaces?: string;
    } | null>(null);

    const resumedSlot = React.useRef<string | null>(null);
    const profileRequest = React.useRef<AbortController | null>(null);
    const polling = React.useRef<AbortController | null>(null);
    const accountId = React.useRef<number | null>(null);
    const changeUser = React.useCallback((profile: GithubUser | null) => {
        if (accountId.current !== (profile?.id ?? null)) {
            preparation.current?.abort();
            polling.current?.abort();
            resumedSlot.current = null;
            preparedJob.current = null;
            setActiveJob(null);
            setState({status: 'idle'});
        }
        accountId.current = profile?.id ?? null;
        setUser((previous) =>
            previous?.id === profile?.id && previous?.login === profile?.login ? previous : profile,
        );
    }, []);

    // Back from a GitHub sign-in that the server could not finish.
    React.useEffect(() => {
        if (isOpen && takeSignInFailed()) {
            setState({status: 'error', code: 'sign-in'});
        }
    }, [isOpen]);

    // The session is checked with the page, not on opening, so the dialog
    // opens straight on the right step.
    const refreshProfile = React.useCallback(async () => {
        profileRequest.current?.abort();
        const controller = new AbortController();
        profileRequest.current = controller;
        try {
            const response = await fetch(`${API_BASE}/auth/me`, {
                signal: controller.signal,
                credentials: 'same-origin',
            });
            const profile: GithubUser | null = response.ok ? await response.json() : null;
            if (!controller.signal.aborted && (response.ok || response.status === 401)) {
                const authenticated =
                    profile && Number.isSafeInteger(profile.id) && profile.id > 0 ? profile : null;
                changeUser(authenticated);
                return authenticated;
            }
        } catch {
            // A failed refresh does not establish a different account.
        } finally {
            if (!controller.signal.aborted) setUserLoading(false);
        }
        return null;
    }, [changeUser]);
    React.useEffect(() => {
        refreshProfile();
        window.addEventListener('focus', refreshProfile);
        return () => {
            profileRequest.current?.abort();
            window.removeEventListener('focus', refreshProfile);
        };
    }, [refreshProfile]);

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
    const matchesDraft = React.useCallback(
        (job: StoredSubmission) => {
            if (job.requestFingerprint === requestBody) return true;
            if (!requestBody || !user) return false;
            if (job.requestFingerprint) {
                try {
                    const original = JSON.parse(job.requestFingerprint);
                    if (original?.meta && original?.theme) return false;
                } catch {
                    // Older or unreadable fingerprints still have the server's canonical input.
                }
            }
            try {
                const {meta, theme: exported} = JSON.parse(requestBody);
                const expected = buildThemeMetadata(meta, user);
                const {metadata, payload} = job.input;
                return (
                    metadata.name === expected.name &&
                    metadata.description?.en === expected.description.en &&
                    metadata.description?.ru === expected.description.ru &&
                    (!metadata.brandColor || metadata.brandColor === expected.brandColor) &&
                    JSON.stringify(metadata.tags) === JSON.stringify(expected.tags) &&
                    JSON.stringify(payload) === JSON.stringify(validateThemePayload(exported))
                );
            } catch {
                return false;
            }
        },
        [requestBody, user],
    );
    const editor = React.useRef({theme, requestBody, matchesDraft});
    React.useEffect(() => {
        editor.current = {theme, requestBody, matchesDraft};
    }, [theme, requestBody, matchesDraft]);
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
        preparation.current?.abort();
        setLogoutStatus('pending');
        try {
            const response = await fetch(`${API_BASE}/auth/logout`, {
                method: 'POST',
                credentials: 'same-origin',
            });
            if (response.ok) {
                profileRequest.current?.abort();
                changeUser(null);
                setLogoutStatus('idle');
                return;
            }
        } catch {
            // The session may still be active after a lost response.
        }
        setLogoutStatus('error');
    }, [changeUser]);

    const [pollAttempt, retryPolling] = React.useReducer((value: number) => value + 1, 0);
    const activeKey = user ? `${ACTIVE_JOB_KEY}:${user.id}` : null;
    const resultKey = activeKey ? `${activeKey}:result` : null;
    const themeKey = React.useMemo(
        () => resultKey && theme && sharedThemeResultKey(resultKey, theme),
        [resultKey, theme],
    );
    const draftKey = React.useMemo(
        () => themeKey && requestBody && sharedThemeResultKey(themeKey, requestBody),
        [themeKey, requestBody],
    );
    const publishedUrl = React.useRef<string | null>(null);
    const publish = React.useCallback(
        (result: SubmittedTheme | null) => {
            if (!result && !publishedUrl.current) return;
            publishedUrl.current = result?.url ?? null;
            onSubmitted(result);
        },
        [onSubmitted],
    );
    const finish = React.useCallback(
        (
            key: string,
            job: StoredSubmission,
            url: string,
            number: number,
            binding: ReturnType<typeof submissionResultBinding>,
        ) => {
            const saved = completeSubmission(key, job, url, binding);
            const matches = editor.current.matchesDraft(job);
            const savedWithDraft =
                matches &&
                saved &&
                !selectCompletedSubmission(key + ':result', binding.themeKey, binding.draftKey, {
                    url,
                    jobId: binding.jobId,
                });
            if (matches) publish({url, theme: binding.theme});
            setActiveJob(null);
            setState({
                status: 'success',
                pullRequestUrl: url,
                pullRequestNumber: number,
                job,
                savedWithDraft,
                unsavedBinding: !saved || savedWithDraft ? binding : undefined,
            });
        },
        [publish],
    );
    React.useEffect(() => {
        if (!resultKey || !themeKey || !theme) {
            publish(null);
            return undefined;
        }
        const restoreResult = () => {
            const result = loadSubmissionResult(
                resultKey,
                themeKey,
                hasDraft ? draftKey : null,
                requestBody,
            );
            publish(result ? {url: result.url, theme} : null);
        };
        restoreResult();
        const onStorage = (event: StorageEvent) => {
            if (
                event.key === draftKey ||
                event.key === resultKey ||
                (!hasDraft && event.key?.startsWith(themeKey))
            )
                restoreResult();
        };
        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
    }, [resultKey, themeKey, draftKey, hasDraft, theme, requestBody, publish]);

    React.useEffect(() => {
        try {
            setActiveJob(
                activeKey && user
                    ? findSubmission(activeKey, user.id, editor.current.matchesDraft)
                    : null,
            );
        } catch {
            setState({status: 'error', code: 'storage'});
        }
    }, [activeKey, user]);
    React.useEffect(() => {
        if (!activeJob || !user || activeJob.userId !== user.id || !activeKey || !resultKey) {
            return undefined;
        }
        const current = editor.current;
        const binding = submissionResultBinding(
            activeKey,
            activeJob,
            current.matchesDraft(activeJob) ? current.requestBody : null,
        );
        try {
            window.sessionStorage.setItem(activeKey, receiptSlot(activeJob));
            if (current.matchesDraft(activeJob)) {
                if (binding.completionKey !== binding.draftKey) {
                    window.sessionStorage.setItem(binding.draftKey, binding.completionKey);
                }
                window.sessionStorage.setItem(resultKey, binding.draftKey);
            }
        } catch {
            // Shared receipt discovery still works if the tab cannot remember its selection.
        }
        const controller = new AbortController();
        polling.current = controller;
        let timer: ReturnType<typeof setTimeout>;
        const restoreCompletion = () => {
            const result =
                loadSharedResult(binding.completionKey) ?? loadSharedResult(binding.draftKey);
            if (result?.jobId !== binding.jobId || controller.signal.aborted) return false;
            const {url} = result;
            controller.abort();
            clearTimeout(timer);
            finish(activeKey, activeJob, url, Number(url.slice(url.lastIndexOf('/') + 1)), binding);
            return true;
        };
        const onStorage = (event: StorageEvent) => {
            if (event.key === binding.completionKey || event.key === binding.draftKey)
                restoreCompletion();
        };
        let pollInterval = DISPATCH_POLL_INTERVAL_MS;
        let transportFailures = 0;
        // Every open tab would spend the shared GitHub App rate limit: only the visible one polls.
        // The loop pauses while the page is hidden and resumes when it is shown again.
        let isPaused = false;
        const pollOnce = async () => {
            if (document.visibilityState !== 'visible') {
                isPaused = true;
                return;
            }
            try {
                if (controller.signal.aborted || restoreCompletion()) return;
                const stored = loadSubmission(activeKey, receiptSlot(activeJob));
                if (!stored) {
                    setActiveJob(null);
                    setState({status: 'idle'});
                    return;
                }
                if (
                    stored.receipt !== activeJob.receipt ||
                    (stored.needsNewReceipt && !activeJob.needsNewReceipt)
                ) {
                    setActiveJob(stored);
                    return;
                }
                if (activeJob.needsNewReceipt) {
                    setState({status: 'error', code: 'receipt-expired'});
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
                const latest = loadSubmission(activeKey, receiptSlot(activeJob));
                if (latest?.receipt !== activeJob.receipt) {
                    if (!restoreCompletion()) {
                        setActiveJob(latest);
                        if (!latest) setState({status: 'idle'});
                    }
                    return;
                }
                transportFailures = 0;
                if (event.type === 'error' && event.code === 'session-expired') {
                    profileRequest.current?.abort();
                    changeUser(null);
                }
                if (event.type === 'done') {
                    finish(
                        activeKey,
                        activeJob,
                        event.pullRequestUrl,
                        event.pullRequestNumber,
                        binding,
                    );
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
                    if (event.code === 'receipt-expired' && event.retryWithNewReceipt === true) {
                        const renewable = {...latest, needsNewReceipt: true};
                        setActiveJob(renewable);
                        saveSubmission(activeKey, renewable);
                        return;
                    }
                    if (event.terminal) {
                        clearSubmission(activeKey, receiptSlot(activeJob));
                        setActiveJob(null);
                    }
                    setState({
                        status: 'error',
                        code: event.code,
                        rejectedName:
                            event.code === 'name-taken' ? activeJob.input.metadata.name : undefined,
                        fields: event.fields,
                        forkUrl: event.forkUrl,
                        existingPullRequestUrl:
                            event.code === 'name-taken' &&
                            isPullRequestUrl(event.existingPullRequestUrl)
                                ? event.existingPullRequestUrl
                                : undefined,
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
        // The visible windows may both be polling. Only one may advance or replace this receipt at a time.
        const poll = () =>
            withSubmissionLock(activeKey, pollOnce).catch(() => {
                if (!controller.signal.aborted) setState({status: 'error', code: 'storage'});
            });
        const resumeWhenVisible = () => {
            if (isPaused && document.visibilityState === 'visible') {
                isPaused = false;
                poll();
            }
        };
        window.addEventListener('storage', onStorage);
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
            window.removeEventListener('storage', onStorage);
            document.removeEventListener('visibilitychange', resumeWhenVisible);
        };
    }, [activeJob, user, activeKey, resultKey, pollAttempt, finish, changeUser]);

    const submit = React.useCallback(async () => {
        if (!user || !activeKey) {
            return;
        }
        const renewal = activeJob?.needsNewReceipt ? activeJob : null;
        if (activeJob && !renewal) {
            // Re-enter polling without reserving another attempt.
            retryPolling();
            return;
        }
        try {
            const pending = !renewal && findSubmission(activeKey, user.id, matchesDraft, true);
            if (pending) {
                const resumePrevious =
                    state.status === 'error' && state.resumeReceipt === pending.receipt;
                if (matchesDraft(pending) || resumePrevious) {
                    if (resumePrevious) resumedSlot.current = receiptSlot(pending);
                    setActiveJob(pending);
                } else {
                    setState({
                        status: 'error',
                        code: 'other-submission',
                        resumeReceipt: pending.receipt,
                    });
                }
                return;
            }
        } catch {
            setState({status: 'error', code: 'storage'});
            return;
        }
        if (!renewal && Object.keys(fieldErrors).length) {
            setState({status: 'error', code: 'invalid-metadata', fields: fieldErrors});
            return;
        }
        const body = renewal
            ? JSON.stringify({receipt: renewal.receipt, input: renewal.input})
            : requestBody;
        if (!body) {
            setState({status: 'error', code: 'invalid'});
            return;
        }
        setState({
            status: 'submitting',
            stepIndex: SUBMISSION_STEP.sending,
            stepCount: SUBMISSION_STEP_COUNT,
        });
        preparation.current?.abort();
        const controller = new AbortController();
        preparation.current = controller;
        const previousResult = draftKey ? loadSharedResult(draftKey) : null;
        try {
            let prepared = preparedJob.current;
            if (
                !prepared ||
                prepared.job.userId !== user.id ||
                prepared.replaces !== renewal?.receipt ||
                (!renewal && prepared.job.requestFingerprint !== requestBody) ||
                prepared.reuseBefore <= Date.now() ||
                prepared.job.expiresAt <= Date.now()
            ) {
                // Preparation has no side effects. Only reuse it while dispatch can still start.
                const reuseBefore = Date.now() + DISPATCH_WINDOW_MS;
                const response = await fetch(`${API_BASE}/submit`, {
                    method: 'POST',
                    credentials: 'same-origin',
                    headers: {'Content-Type': 'application/json'},
                    body,
                    signal: controller.signal,
                });
                const result = await response.json();
                if (controller.signal.aborted) return;
                if (!response.ok || typeof result.receipt !== 'string') {
                    if (response.status === 401 || result.code === 'session-expired') {
                        profileRequest.current?.abort();
                        changeUser(null);
                    }
                    if (
                        renewal &&
                        (result.code === 'receipt-invalid' || result.code === 'receipt-expired') &&
                        !result.retryWithNewReceipt
                    ) {
                        // The signed input can no longer be renewed. Leave the draft available for a fresh submission.
                        const slot = receiptSlot(renewal);
                        if (loadSubmission(activeKey, slot)?.receipt === renewal.receipt)
                            clearSubmission(activeKey, slot);
                        setActiveJob(null);
                    }
                    setState({
                        status: 'error',
                        code: response.status === 401 ? 'session-expired' : result.code || 'github',
                        rejectedName:
                            result.code === 'name-taken'
                                ? renewal?.input.metadata.name ?? draft.name
                                : undefined,
                        fields: result.fields,
                        existingPullRequestUrl:
                            result.code === 'name-taken' &&
                            isPullRequestUrl(result.existingPullRequestUrl)
                                ? result.existingPullRequestUrl
                                : undefined,
                    });
                    return;
                }
                const legacy = result.userId === undefined;
                // Older servers return the authenticated author's canonical profile URL in the input.
                const sameOwner = legacy
                    ? result.input?.metadata?.author?.url === `https://github.com/${user.login}`
                    : result.userId === user.id;
                if (!sameOwner) {
                    changeUser(null);
                    setUserLoading(true);
                    refreshProfile();
                    return;
                }
                if (legacy) {
                    const confirmed = await refreshProfile();
                    if (controller.signal.aborted) return;
                    if (confirmed?.id !== user.id || confirmed.login !== user.login) {
                        setState({status: 'error', code: 'session-expired'});
                        return;
                    }
                }
                const job: StoredSubmission = {
                    ...result,
                    userId: user.id,
                    dispatchAttempted: false,
                    requestFingerprint: renewal
                        ? renewal.requestFingerprint
                        : requestBody ?? undefined,
                    storageReceipt: renewal ? receiptSlot(renewal) : undefined,
                };
                prepared = {job, reuseBefore, replaces: renewal?.receipt};
                preparedJob.current = prepared;
            }
            // Both receipt and immutable canonical input are durable before dispatch starts.
            const {job} = prepared;
            await withSubmissionLock(activeKey, () => {
                if (controller.signal.aborted) return;
                if (renewal) {
                    const current = loadSubmission(activeKey, receiptSlot(renewal));
                    if (current?.receipt === renewal.receipt) {
                        saveSubmission(activeKey, job);
                        setActiveJob(job);
                    } else if (current) {
                        setActiveJob(current);
                    } else {
                        // A peer completed or cancelled while prepare was in flight.
                        retryPolling();
                    }
                    return;
                }
                const current = findSubmission(activeKey, user.id, matchesDraft, true);
                if (current && !matchesDraft(current)) {
                    setState({
                        status: 'error',
                        code: 'other-submission',
                        resumeReceipt: current.receipt,
                    });
                } else {
                    if (!current) {
                        const completed = draftKey ? loadSharedResult(draftKey) : null;
                        if (
                            completed?.jobId &&
                            completed.jobId !== previousResult?.jobId &&
                            theme
                        ) {
                            const binding = submissionResultBinding(activeKey, job);
                            finish(
                                activeKey,
                                job,
                                completed.url,
                                Number(completed.url.slice(completed.url.lastIndexOf('/') + 1)),
                                {...binding, jobId: completed.jobId},
                            );
                            return;
                        }
                        saveSubmission(activeKey, job);
                    }
                    setActiveJob(current ?? job);
                }
            });
            preparedJob.current = null;
        } catch (error) {
            if (controller.signal.aborted) return;
            setState({
                status: 'error',
                code: error instanceof SubmissionStorageError ? 'storage' : 'github',
            });
        }
    }, [
        activeJob,
        fieldErrors,
        requestBody,
        user,
        activeKey,
        draft.name,
        matchesDraft,
        state,
        changeUser,
        refreshProfile,
        draftKey,
        theme,
        finish,
    ]);

    const reset = React.useCallback(() => {
        preparation.current?.abort();
        polling.current?.abort();
        if (activeKey && activeJob) {
            try {
                const slot = receiptSlot(activeJob);
                if (loadSubmission(activeKey, slot)?.receipt === activeJob.receipt)
                    clearSubmission(activeKey, slot);
            } catch {
                setState({status: 'error', code: 'storage'});
                return;
            }
        }
        preparedJob.current = null;
        setActiveJob(null);
        setState({status: 'idle'});
    }, [activeKey, activeJob]);

    const isJobEdited = Boolean(state.status === 'error' && activeJob && !matchesDraft(activeJob));
    // dispatchJob persists the flag before the request, so storage is fresher than activeJob.
    const readDispatchFlag = React.useCallback(() => {
        if (state.status !== 'error' || !activeJob || !activeKey) {
            return false;
        }
        try {
            return Boolean(
                activeJob.needsNewReceipt ||
                    loadSubmission(activeKey, receiptSlot(activeJob))?.dispatchAttempted,
            );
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
                        event.key === submissionKey(activeKey, receiptSlot(activeJob)))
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
    // so keep polling the original input. Editing a form only detaches an undispatched receipt.
    React.useEffect(() => {
        if (isJobEdited && !isJobDispatched && !readDispatchFlag()) {
            setActiveJob(null);
            setState({status: 'idle'});
        }
    }, [isJobEdited, isJobDispatched, readDispatchFlag]);
    const isRenderedVersionStale = isJobEdited && isJobDispatched;

    const retrySave = () => {
        if (
            state.status !== 'success' ||
            !state.unsavedBinding ||
            !activeKey ||
            state.job.userId !== accountId.current
        )
            return;
        finish(
            activeKey,
            state.job,
            state.pullRequestUrl,
            state.pullRequestNumber,
            state.unsavedBinding,
        );
    };
    const matchesSubmittedDraft = state.status === 'success' && matchesDraft(state.job);
    return {
        user,
        isUserLoading,
        state:
            (state.status === 'success' && !state.unsavedBinding && !matchesSubmittedDraft) ||
            (state.status === 'error' &&
                state.rejectedName !== undefined &&
                toThemeId(state.rejectedName) !== toThemeId(draft.name))
                ? ({status: 'idle'} as const)
                : state,
        resumedSubmission:
            state.status === 'success' &&
            !matchesSubmittedDraft &&
            state.job.userId === user?.id &&
            resumedSlot.current === receiptSlot(state.job)
                ? {name: state.job.input.metadata.name, url: state.pullRequestUrl}
                : undefined,
        fieldErrors,
        isJobDispatched,
        isRenderedVersionStale,
        signIn,
        signOut,
        logoutStatus,
        retrySave,
        submit,
        reset,
    };
}
