import {LogoGithub, Moon, Sun, Xmark} from '@gravity-ui/icons';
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
import {ThemeCard} from '../ThemeCard/ThemeCard';

import {ThemeCardLivePreview} from './ThemeCardLivePreview';
import './ThemeSubmit.scss';
import {ThemeSubmitForm} from './ThemeSubmitForm';
import {SignInContent, SuccessContent} from './ThemeSubmitStatus';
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

function SubmissionPreview({
    draft,
    user,
    size,
}: {
    draft: SubmissionDraft;
    user: ReturnType<typeof useThemeSubmission>['user'];
    size: 'l' | 'xl';
}) {
    const {t, i18n} = useTranslation('themes');
    const [previewLanguage, setPreviewLanguage] = React.useState(() =>
        i18n.language.startsWith('ru') ? 'ru' : 'en',
    );
    const [previewMode, setPreviewMode] = React.useState<ThemePreviewMode>('dark');
    const previewName = draft.name.trim();
    const author =
        user?.name?.trim() ||
        user?.login ||
        t('submit_theme_author_placeholder', {lng: previewLanguage});
    return (
        <div className={b('preview')}>
            <div className={b('preview-toolbar')}>
                <Text variant="subheader-1">{t('submit_theme_preview')}</Text>
                <div className={b('preview-controls')}>
                    <SegmentedRadioGroup
                        size={size}
                        value={previewLanguage}
                        onUpdate={setPreviewLanguage}
                        aria-label={t('submit_theme_preview_language')}
                        options={[
                            {value: 'en', content: 'EN'},
                            {value: 'ru', content: 'RU'},
                        ]}
                    />
                    <SegmentedRadioGroup
                        size={size}
                        value={previewMode}
                        onUpdate={(mode) => setPreviewMode(mode === 'light' ? 'light' : 'dark')}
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
            <ThemeCard
                expanded
                mode={previewMode}
                language={previewLanguage}
                metadata={{
                    name: previewName || t('submit_theme_name_label', {lng: previewLanguage}),
                    author: {name: author},
                    description: {
                        en: draft.descriptionEn,
                        ru: draft.descriptionRu.trim() || draft.descriptionEn,
                    },
                    tags: draft.tags,
                }}
                renderPreview={(mode) => <ThemeCardLivePreview mode={mode} />}
            />
        </div>
    );
}

function ReturningModal({
    onClose,
    onOAuthReturnDone,
    isUserLoading,
}: Pick<ThemeSubmitProps, 'onClose' | 'onOAuthReturnDone'> & {isUserLoading: boolean}) {
    const {t} = useTranslation('themes');
    const titleId = React.useId();
    const [returnProgress, setReturnProgress] = React.useState(48);

    React.useEffect(() => {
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
    }, [isUserLoading, onOAuthReturnDone]);

    const returningTitle = t('submit_theme_returning_title');
    return (
        <Modal
            open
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

export const ThemeSubmit: React.FC<ThemeSubmitProps> = ({
    isOAuthReturn = false,
    onOAuthReturnDone,
    onClose,
    onCreateTheme,
    draft: savedDraft,
    onUpdateDraft,
    onDiscardDraft,
    onSubmitted,
}) => {
    const {t} = useTranslation('themes');
    const titleId = React.useId();
    const breakpoint = useWindowBreakpoint();
    const isDesktop = breakpoint >= BREAKPOINTS.sm;

    const draft = savedDraft ?? INITIAL_DRAFT;
    const {user, isUserLoading, state, fieldErrors, signIn, signOut, logoutStatus, submit, reset} =
        useThemeSubmission(draft, onSubmitted);
    const {gravityTheme} = useThemeCreator();

    const updateDraft = (patch: Partial<SubmissionDraft>) => {
        reset();
        onUpdateDraft({...draft, ...patch});
    };

    // The gallery stores only the theme JSON, so the loading link of a custom
    // font would be lost and the published theme would fall back to the default font.
    const hasCustomFont = Object.entries(gravityTheme.typography.fontFamilies).some(
        ([fontType, options]) => !isBuiltInFontFamily(fontType, options?.mainFont),
    );
    const canSubmit = !Object.keys(fieldErrors).length && !hasCustomFont;
    const controlSize = isDesktop ? 'l' : 'xl';
    const handleDone = () => {
        if (state.status !== 'success') {
            return;
        }
        onDiscardDraft();
        reset();
        onClose();
    };

    const closeDialog = state.status === 'success' ? handleDone : onClose;

    if (isOAuthReturn) {
        return (
            <ReturningModal
                onClose={onClose}
                onOAuthReturnDone={onOAuthReturnDone}
                isUserLoading={isUserLoading}
            />
        );
    }
    const failure = state.status === 'error' ? state : undefined;
    const errorCode: SubmissionErrorCode | null = failure?.code ?? null;
    let main: React.ReactNode;
    let buttons: React.ReactNode;

    if (isUserLoading) {
        main = (
            <Flex alignItems="center" justifyContent="center" className={b('loading')}>
                <Loader size="m" />
            </Flex>
        );
    } else if (!user) {
        main = <SignInContent errorCode={errorCode} />;
        buttons = (
            <Button view="action" size="xl" onClick={signIn}>
                <Icon data={githubIcon} size={20} />
                {t('submit_theme_sign_in_btn')}
            </Button>
        );
    } else if (state.status === 'submitting') {
        main = <div role="status">{t('submit_theme_progress_pull_request')}</div>;
        buttons = (
            <Button view="action" size="xl" loading disabled>
                {t('submit_theme_submit_btn')}
            </Button>
        );
    } else if (state.status === 'success') {
        main = (
            <SuccessContent
                name={draft.name}
                pullRequestUrl={state.pullRequestUrl}
                pullRequestNumber={state.pullRequestNumber}
            />
        );
        buttons = (
            <>
                <Button
                    size="xl"
                    onClick={() => {
                        reset();
                        onCreateTheme();
                    }}
                >
                    {t('submit_theme_create_new_btn')}
                </Button>
                <Button view="action" size="xl" onClick={handleDone}>
                    {t('submit_theme_done_btn')}
                </Button>
            </>
        );
    } else {
        const buttonLabel = t(errorCode ? 'submit_theme_retry_btn' : 'submit_theme_submit_btn');
        main = (
            <ThemeSubmitForm
                size={controlSize}
                draft={draft}
                errorCode={errorCode}
                forkUrl={failure?.forkUrl}
                existingPullRequestUrl={failure?.existingPullRequestUrl}
                hasCustomFont={hasCustomFont}
                fieldErrors={{
                    ...fieldErrors,
                    ...failure?.fields,
                }}
                onChange={updateDraft}
            />
        );
        buttons = (
            <Button
                view="action"
                size="xl"
                disabled={logoutStatus === 'pending' || !canSubmit}
                onClick={submit}
            >
                {buttonLabel}
            </Button>
        );
    }

    const showAccount = user && !['success', 'submitting'].includes(state.status);

    return (
        <Modal
            open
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
                    <SubmissionPreview draft={draft} user={user} size={controlSize} />
                    <div className={b('main')}>
                        {logoutStatus === 'error' && (
                            <Alert theme="danger" title={t('submit_theme_logout_error')} />
                        )}
                        {main}
                    </div>
                </div>
                {(showAccount || buttons) && (
                    <footer className={b('footer', {account: Boolean(showAccount)})}>
                        {showAccount && (
                            <div className={b('account')}>
                                <Icon data={LogoGithub} size={16} />
                                <Text>@{user.login}</Text>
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
