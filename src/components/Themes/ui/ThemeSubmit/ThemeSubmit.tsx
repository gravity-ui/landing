import {Moon, Sun, Xmark} from '@gravity-ui/icons';
import {BREAKPOINTS} from '@gravity-ui/page-constructor';
import {
    Alert,
    Button,
    Flex,
    Icon,
    Loader,
    Modal,
    Progress,
    SegmentedRadioGroup,
    Text,
} from '@gravity-ui/uikit';
import {useTranslation} from 'next-i18next';
import React from 'react';
import {useWindowBreakpoint} from 'src/hooks/useWindowBreakpoint';

import githubIcon from '../../../../assets/icons/github.svg';
import {block} from '../../../../utils/block';
import type {ThemePreviewMode} from '../../gallery';
import {useThemeCreator} from '../../hooks';
import type {SubmissionDraft} from '../../lib/submissionValidation';
import {isBuiltInFontFamily} from '../../lib/typography/utils';
import {TAG_LABEL_KEYS} from '../ThemeCard/ThemeCard';

import {ThemeCardLivePreview} from './ThemeCardLivePreview';
import './ThemeSubmit.scss';
import {ThemeSubmitForm} from './ThemeSubmitForm';
import {ProgressWait, SignInContent, SuccessContent} from './ThemeSubmitStatus';
import type {SubmissionErrorCode, ThemeSubmitProps} from './types';
import {useThemeSubmission} from './useThemeSubmission';

const b = block('theme-submit');

const INITIAL_DRAFT: SubmissionDraft = {
    name: '',
    descriptionEn: '',
    descriptionRu: '',
    tags: [],
};

const OAUTH_RETURN_MIN_MS = 800;

export const ThemeSubmit: React.FC<ThemeSubmitProps> = ({
    isOpen,
    isOAuthReturn = false,
    onOAuthReturnDone,
    onClose,
    onCreateTheme,
    draft: savedDraft,
    onUpdateDraft,
    onDiscardDraft,
    onSubmitted,
}) => {
    const {t, i18n} = useTranslation('themes');
    const titleId = React.useId();
    const [previewLanguage, setPreviewLanguage] = React.useState(() =>
        i18n.language.startsWith('ru') ? 'ru' : 'en',
    );
    const [previewMode, setPreviewMode] = React.useState<ThemePreviewMode>('dark');
    const breakpoint = useWindowBreakpoint();
    const isDesktop = breakpoint >= BREAKPOINTS.sm;

    const draft = savedDraft ?? INITIAL_DRAFT;
    const {
        user,
        isUserLoading,
        state,
        fieldErrors,
        resumedSubmission,
        isJobDispatched,
        isRenderedVersionStale,
        signIn,
        signOut,
        logoutStatus,
        retrySave,
        submit,
        reset,
    } = useThemeSubmission(isOpen, draft, onSubmitted, Boolean(savedDraft));
    const {gravityTheme} = useThemeCreator();

    const updateDraft = (patch: Partial<SubmissionDraft>) => onUpdateDraft({...draft, ...patch});

    // The gallery stores only the theme JSON, so the loading link of a custom
    // font would be lost and the published theme would fall back to the default font.
    const hasCustomFont = Object.entries(gravityTheme.typography.fontFamilies).some(
        ([fontType, options]) => !isBuiltInFontFamily(fontType, options?.mainFont),
    );
    const canSubmit = !Object.keys(fieldErrors).length && !hasCustomFont;
    const controlSize = isDesktop ? 'l' : 'xl';
    const author = user?.login
        ? `@${user.login}`
        : t('submit_theme_author_placeholder', {lng: previewLanguage});
    const previewName = draft.name.trim();
    const russianDescription = previewLanguage === 'ru' ? draft.descriptionRu.trim() : '';
    const description = russianDescription || draft.descriptionEn.trim();
    const descriptionLanguage = russianDescription ? 'ru' : 'en';

    const handleDone = () => {
        if (state.status !== 'success') {
            return;
        }
        if (!state.unsavedBinding) onDiscardDraft();
        reset();
        onClose();
    };

    const [returnProgress, setReturnProgress] = React.useState(48);
    const showReturningModal = isOpen && isOAuthReturn;

    React.useEffect(() => {
        if (!showReturningModal) {
            return undefined;
        }
        setReturnProgress(48);
        if (isUserLoading) {
            return undefined;
        }
        const fillTimer = window.setTimeout(() => setReturnProgress(100), 120);
        const doneTimer = window.setTimeout(() => {
            onOAuthReturnDone?.();
        }, OAUTH_RETURN_MIN_MS);
        return () => {
            window.clearTimeout(fillTimer);
            window.clearTimeout(doneTimer);
        };
    }, [showReturningModal, isUserLoading, onOAuthReturnDone]);

    const closeDialog = state.status === 'success' ? handleDone : onClose;

    if (showReturningModal) {
        const returningTitle = t('submit_theme_returning_title');
        return (
            <Modal
                open={isOpen}
                onOpenChange={(open) => {
                    if (!open) {
                        onOAuthReturnDone?.();
                        onClose();
                    }
                }}
                aria-labelledby={titleId}
                contentClassName={b('modal', {returning: true})}
                disableHeightTransition
            >
                <div className={b('returning')} role="status">
                    <div className={b('returning-brand')}>
                        <Icon data={githubIcon} size={16} />
                        <Text variant="body-2" color="secondary">
                            {t('submit_theme_returning_provider')}
                        </Text>
                    </div>
                    <Text as="h2" id={titleId} variant="header-1" className={b('returning-title')}>
                        {returningTitle}
                    </Text>
                    <div
                        role="progressbar"
                        aria-label={returningTitle}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={returnProgress}
                    >
                        <Progress
                            value={returnProgress}
                            size="xs"
                            theme="warning"
                            className={b('returning-progress')}
                        />
                    </div>
                </div>
            </Modal>
        );
    }
    let main: React.ReactNode;
    let buttons: React.ReactNode;

    if (isUserLoading) {
        main = (
            <Flex alignItems="center" justifyContent="center" className={b('loading')}>
                <Loader size="m" />
            </Flex>
        );
    } else if (!user) {
        main = <SignInContent errorCode={state.status === 'error' ? state.code : null} />;
        buttons = (
            <Button view="action" size="xl" onClick={signIn}>
                <Icon data={githubIcon} size={20} />
                {t('submit_theme_sign_in_btn')}
            </Button>
        );
    } else if (state.status === 'submitting') {
        main = (
            <ProgressWait
                step={state.stepIndex}
                value={state.stepCount ? ((state.stepIndex + 1) / state.stepCount) * 100 : 0}
            />
        );
        buttons = (
            <Button view="action" size="xl" loading disabled>
                {t('submit_theme_submit_btn')}
            </Button>
        );
    } else if (state.status === 'success') {
        main = (
            <SuccessContent
                name={state.job.input.metadata.name}
                pullRequestUrl={state.pullRequestUrl}
                pullRequestNumber={state.pullRequestNumber}
                savedWithDraft={state.savedWithDraft}
                onRetrySave={state.unsavedBinding ? retrySave : undefined}
            />
        );
        buttons = (
            <React.Fragment>
                {!state.unsavedBinding && (
                    <Button
                        size="xl"
                        onClick={() => {
                            onDiscardDraft();
                            reset();
                            onCreateTheme();
                        }}
                    >
                        {t('submit_theme_create_new_btn')}
                    </Button>
                )}
                <Button view="action" size="xl" onClick={handleDone}>
                    {t(
                        state.unsavedBinding && !state.savedWithDraft
                            ? 'submit_theme_close'
                            : 'submit_theme_done_btn',
                    )}
                </Button>
            </React.Fragment>
        );
    } else {
        const errorCode: SubmissionErrorCode | null = state.status === 'error' ? state.code : null;
        const resumePrevious = state.status === 'error' && Boolean(state.resumeReceipt);
        let buttonLabel = t(errorCode ? 'submit_theme_retry_btn' : 'submit_theme_submit_btn');
        if (resumePrevious) buttonLabel = t('submit_theme_resume_previous');
        main = (
            <ThemeSubmitForm
                size={controlSize}
                draft={draft}
                resumedSubmission={resumedSubmission}
                errorCode={errorCode}
                forkUrl={state.status === 'error' ? state.forkUrl : undefined}
                existingPullRequestUrl={
                    state.status === 'error' ? state.existingPullRequestUrl : undefined
                }
                hasCustomFont={hasCustomFont}
                fieldErrors={{
                    ...fieldErrors,
                    ...(state.status === 'error' ? state.fields : undefined),
                }}
                isRenderedVersionStale={isRenderedVersionStale}
                onChange={updateDraft}
                onStartOver={reset}
            />
        );
        buttons = (
            <Button
                view="action"
                size="xl"
                // Retry of a dispatched job only resumes the rendered version, whatever the draft is now.
                disabled={
                    logoutStatus === 'pending' ||
                    (!isJobDispatched && !resumePrevious && !canSubmit)
                }
                onClick={submit}
            >
                {buttonLabel}
            </Button>
        );
    }

    const showAccount = user && state.status !== 'success' && state.status !== 'submitting';

    return (
        <Modal
            open={isOpen}
            onOpenChange={(open) => {
                if (!open) closeDialog();
            }}
            aria-labelledby={titleId}
            contentClassName={b('modal', {touch: !isDesktop})}
            contentOverflow="visible"
            disableHeightTransition
        >
            <div className={b('panel')}>
                <header className={b('header')}>
                    <Text as="h2" id={titleId} variant="header-1">
                        {t('submit_theme_title')}
                    </Text>
                    <Button
                        view="flat-secondary"
                        size={controlSize}
                        onClick={closeDialog}
                        aria-label={t('submit_theme_close')}
                    >
                        <Icon data={Xmark} size={16} />
                    </Button>
                </header>
                <div
                    className={b('body')}
                    key={state.status === 'success' ? 'success' : 'submission'}
                >
                    <div className={b('preview')}>
                        <div className={b('preview-toolbar')}>
                            <Text variant="subheader-1">{t('submit_theme_preview')}</Text>
                            <div className={b('preview-controls')}>
                                <SegmentedRadioGroup
                                    size={controlSize}
                                    value={previewLanguage}
                                    onUpdate={setPreviewLanguage}
                                    aria-label={t('submit_theme_preview_language')}
                                    options={[
                                        {value: 'en', content: 'EN'},
                                        {value: 'ru', content: 'RU'},
                                    ]}
                                />
                                <SegmentedRadioGroup
                                    size={controlSize}
                                    value={previewMode}
                                    onUpdate={(mode) =>
                                        setPreviewMode(mode === 'light' ? 'light' : 'dark')
                                    }
                                    aria-label={t('submit_theme_preview_mode')}
                                >
                                    <SegmentedRadioGroup.Option
                                        value="dark"
                                        controlProps={{
                                            'aria-label': t('gallery_card_show_dark_aria'),
                                        }}
                                    >
                                        <Icon data={Moon} size={16} />
                                    </SegmentedRadioGroup.Option>
                                    <SegmentedRadioGroup.Option
                                        value="light"
                                        controlProps={{
                                            'aria-label': t('gallery_card_show_light_aria'),
                                        }}
                                    >
                                        <Icon data={Sun} size={16} />
                                    </SegmentedRadioGroup.Option>
                                </SegmentedRadioGroup>
                            </div>
                        </div>
                        <div className={b('preview-card')}>
                            <div className={b('preview-image')}>
                                {isOpen && (
                                    <ThemeCardLivePreview
                                        mode={previewMode}
                                        language={previewLanguage}
                                    />
                                )}
                            </div>
                            <div className={b('preview-details')} lang={previewLanguage}>
                                <div className={b('preview-name', {empty: !previewName})}>
                                    {previewName ||
                                        t('submit_theme_name_label', {lng: previewLanguage})}
                                </div>
                                <div className={b('preview-author')}>{author}</div>
                                {description && (
                                    <p
                                        className={b('preview-description')}
                                        lang={descriptionLanguage}
                                    >
                                        {description}
                                    </p>
                                )}
                                {draft.tags.length > 0 && (
                                    <Flex gap={2} wrap className={b('preview-tags')}>
                                        {draft.tags.map((tag) => (
                                            <span key={tag} className={b('preview-tag')}>
                                                {t(TAG_LABEL_KEYS[tag], {lng: previewLanguage})}
                                            </span>
                                        ))}
                                    </Flex>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className={b('main')}>
                        {logoutStatus === 'error' && user && (
                            <Alert theme="danger" title={t('submit_theme_logout_error')} />
                        )}
                        {main}
                    </div>
                </div>
                {(showAccount || buttons) && (
                    <footer className={b('footer', {account: Boolean(showAccount)})}>
                        {showAccount && (
                            <div className={b('account')}>
                                <Icon data={githubIcon} size={16} />
                                <Text>{author}</Text>
                                <Button
                                    view="flat-secondary"
                                    size={controlSize}
                                    loading={logoutStatus === 'pending'}
                                    disabled={logoutStatus === 'pending'}
                                    onClick={signOut}
                                >
                                    {t('submit_theme_sign_out_btn')}
                                </Button>
                            </div>
                        )}
                        <div className={b('actions')}>{buttons}</div>
                    </footer>
                )}
            </div>
        </Modal>
    );
};
