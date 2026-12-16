import {settings as dateUtilsSettings} from '@gravity-ui/date-utils';
import {ArrowUpFromSquare} from '@gravity-ui/icons';
import {BREAKPOINTS, Grid} from '@gravity-ui/page-constructor';
import {
    Button,
    Dialog,
    Flex,
    Icon,
    Text,
    Toaster,
    ToasterComponent,
    ToasterProvider,
    useToaster,
} from '@gravity-ui/uikit';
import {parseJSON} from '@gravity-ui/uikit-themer';
import {useTranslation} from 'next-i18next';
import dynamic from 'next/dynamic';
import {useRouter} from 'next/router';
import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {ThemeExport} from 'src/components/Themes/ui/ThemeExport/ThemeExport';

import {CONTENT_WRAPPER_ID} from '../../constants';
import {useWindowBreakpoint} from '../../hooks/useWindowBreakpoint';
import {block, getContentScrollElement, sendAnalyticsEvent} from '../../utils';
import {TagItem, Tags} from '../Tags/Tags';

import './Themes.scss';
// PreviewTab renders heavy UISamples that aren't SSR-safe in the current
// uikit/navigation stack — one of the descendant components resolves to
// `undefined` during server render, so it is mounted only after hydration
// (see `isPreviewReady` below).
//
// It has to be a STATIC import, not `next/dynamic`. With `dynamic(..., {ssr:
// false})` Next only emits this subtree's CSS as a `<link rel=preload>` on a
// client-side route transition and never promotes it to a stylesheet, so
// arriving at /themes from another page left the UI samples (AsideHeader in
// particular) completely unstyled until a hard reload.
import type {ThemePreviewMode} from './gallery';
import {THEME_TAGS, type ThemeTag, loadThemePayload} from './gallery';
import {useThemeCreator, useThemeCreatorMethods} from './hooks';
import {BRAND_COLORS_PRESETS, DEFAULT_THEME} from './lib/constants';
import type {BrandPreset} from './lib/constants';
import {normalizeImportedTheme} from './lib/normalizeImportedTheme';
import type {SubmissionDraft} from './lib/submissionValidation';
import {exportTheme} from './lib/themeCreatorExport';
import {
    SIGN_IN_FAILED_PARAM,
    SUBMIT_RETURN_PARAM,
    type SubmittedTheme,
    clearSubmitDraft,
    refreshOnFocus,
    restoreSubmitReturn,
    restoreSubmittedTheme,
    saveSubmitDraft,
    saveSubmittedTheme,
    submitReturnCleanupPath,
    takeSubmitReopen,
} from './lib/themeCreatorPersistence';
import {BorderRadiusTab} from './ui/BorderRadiusTab/BorderRadiusTab';
import {parseRgbStringToHex} from './ui/ColorPickerInput/utils';
import {ColorsTab} from './ui/ColorsTab/ColorsTab';
import {CommunityThemesModal} from './ui/CommunityThemesModal';
import {GalleryHintPopover} from './ui/GalleryHintPopover/GalleryHintPopover';
import {PreviewModeToggle} from './ui/PreviewModeToggle/PreviewModeToggle';
import {PreviewTab} from './ui/PreviewTab/PreviewTab';
import {SpecificTab} from './ui/SpecificTab/SpecificTab';
import {ThemeCreatorContextProvider} from './ui/ThemeCreatorContextProvider';
import {ThemeGalleryDrawer} from './ui/ThemeGalleryDrawer';
import {ThemeImport} from './ui/ThemeImport/ThemeImport';
import {ThemePlaygroundBar} from './ui/ThemePlaygroundBar/ThemePlaygroundBar';
import {ThemeSubmitContext} from './ui/ThemeSubmit/ThemeSubmitContext';
import {TypographyTab} from './ui/TypographyTab/TypographyTab';

const b = block('themes');

const MAIN_MENU_HEIGHT_VAR = '--themes-main-menu-height';
const STICKY_HEADER_HEIGHT_VAR = '--themes-sticky-header-height';

enum ThemeTab {
    Colors = 'colors',
    Typography = 'typography',
    BorderRadius = 'borderRadius',
    Specific = 'specific',
    Preview = 'preview',
}

// PreviewTab is rendered explicitly because it has required props; the
// lookup covers the prop-less tabs.
const tabToComponent: Partial<Record<ThemeTab, React.ComponentType>> = {
    [ThemeTab.Colors]: ColorsTab,
    [ThemeTab.Typography]: TypographyTab,
    [ThemeTab.BorderRadius]: BorderRadiusTab,
    [ThemeTab.Specific]: SpecificTab,
};

type PendingApply =
    | {type: 'preset'; preset: BrandPreset; index: number}
    | {type: 'theme'; id: string; mode: ThemePreviewMode};

const ThemeSubmit = dynamic(() => import('./ui/ThemeSubmit').then((module) => module.ThemeSubmit));
type ThemesProps = {submissionEnabled: boolean};
const ThemesContent = ({submissionEnabled}: ThemesProps) => {
    const {t, i18n} = useTranslation('themes');

    const breakpoint = useWindowBreakpoint();
    const isMobile = breakpoint < BREAKPOINTS.sm;
    const compactActions = breakpoint < BREAKPOINTS.md;

    const themeCreator = useThemeCreator();
    const {importTheme, restoreState, applyBrandPreset} = useThemeCreatorMethods();
    const {add: addToast} = useToaster();

    const stickyBarRef = useRef<HTMLDivElement>(null);
    const headerRowRef = useRef<HTMLDivElement>(null);
    const firstSwatchRef = useRef<HTMLButtonElement>(null);
    // Bumped on every apply so a slower-resolving theme load can't overwrite a
    // more recent selection (last-click-wins instead of last-resolve-wins).
    const applyGenerationRef = useRef(0);

    const [isExportDialogVisible, setIsExportDialogVisible] = useState(false);
    const [isImportDialogVisible, setIsImportDialogVisible] = useState(false);
    const [isSubmitDialogVisible, setIsSubmitDialogVisible] = useState(false);
    const [submittedTheme, setSubmittedTheme] = useState<SubmittedTheme | null>(null);
    const handleSubmitted = useCallback((result: SubmittedTheme | null) => {
        setSubmittedTheme(result);
        saveSubmittedTheme(result);
    }, []);
    useEffect(() => {
        if (!submissionEnabled || isSubmitDialogVisible) return undefined;
        return refreshOnFocus(async (signal) => {
            const result = await restoreSubmittedTheme(signal);
            if (!signal.aborted && result !== undefined) setSubmittedTheme(result);
        });
    }, [submissionEnabled, isSubmitDialogVisible]);
    const pullRequestUrl = useMemo(
        () =>
            submittedTheme &&
            submittedTheme.theme === exportTheme({themeState: themeCreator, format: 'json'})
                ? submittedTheme.url
                : null,
        [submittedTheme, themeCreator],
    );
    const [galleryDrawerOpen, setGalleryDrawerOpen] = useState(false);
    const [communityModalOpen, setCommunityModalOpen] = useState(false);
    const [activeThemeId, setActiveThemeId] = useState<string | null>(null);
    // DEFAULT_THEME is built from DEFAULT_BRAND_COLORS[0], i.e. the first
    // preset is already applied to the samples on load — mark it as selected
    // so the swatch row matches what the page actually shows.
    const [activePresetIndex, setActivePresetIndex] = useState<number | null>(0);
    const [pendingApply, setPendingApply] = useState<PendingApply | null>(null);
    const [isStickyBarVisible, setStickyBarVisible] = useState(false);
    const [forcedPreviewMode, setForcedPreviewMode] = useState<ThemePreviewMode | null>(null);

    const [draft, setDraft] = useState<SubmissionDraft | null>(null);
    const discardDraft = () => {
        clearSubmitDraft({state: themeCreator, draft});
        setDraft(null);
    };
    const resetBoundDraft = useCallback(() => {
        setDraft(null);
    }, []);

    const openExportDialog = useCallback(() => setIsExportDialogVisible(true), []);
    const closeExportDialog = useCallback(() => setIsExportDialogVisible(false), []);
    const openImportDialog = useCallback(() => setIsImportDialogVisible(true), []);
    const closeImportDialog = useCallback(() => setIsImportDialogVisible(false), []);
    const openSubmitDialog = useCallback(() => setIsSubmitDialogVisible(true), []);
    const closeSubmitDialog = useCallback(() => setIsSubmitDialogVisible(false), []);
    // A hand-pasted theme replaces whatever the gallery/playground had applied,
    // so drop their selection — otherwise the previously applied card keeps its
    // orange frame and the UI misreports the current theme. Bumping the
    // generation also drops a gallery load still in flight so it can't land on
    // top of the freshly imported theme.
    const handleImportSuccess = useCallback(() => {
        resetBoundDraft();
        setSubmittedTheme(null);
        sendAnalyticsEvent('theme_import');
        applyGenerationRef.current += 1;
        setActiveThemeId(null);
        setActivePresetIndex(null);
        setForcedPreviewMode(null);
    }, [resetBoundDraft]);

    const showThemeImportedToast = useCallback(() => {
        addToast({
            name: 'theme-imported',
            title: t('gallery_toast_imported_title'),
            content: t('gallery_toast_imported_content'),
            theme: 'success',
            autoHiding: 5000,
        });
    }, [addToast, t]);

    const showThemeApplyErrorToast = useCallback(() => {
        addToast({
            name: 'theme-apply-error',
            title: t('gallery_toast_error_title'),
            content: t('gallery_toast_error_content'),
            theme: 'danger',
            autoHiding: 5000,
        });
    }, [addToast, t]);

    const performApplyPreset = useCallback(
        (preset: BrandPreset, index: number) => {
            // Invalidate any in-flight theme load so it can't overwrite this preset.
            applyGenerationRef.current += 1;
            const brand = themeCreator.gravityTheme.baseColors.brand;
            if (
                index === activePresetIndex &&
                !themeCreator.changesExist &&
                brand.light.value === preset.brandColor &&
                brand.dark.value === preset.brandColor
            ) {
                return;
            }
            resetBoundDraft();
            setSubmittedTheme(null);
            applyBrandPreset(preset);
            sendAnalyticsEvent('theme_preset_select', parseRgbStringToHex(preset.brandColor));
            setActivePresetIndex(index);
            setActiveThemeId(null);
            setForcedPreviewMode(null);
            // No toast here: switching a swatch is an instant local preview,
            // nothing was imported — the "Theme imported" toast only belongs
            // to applying a gallery theme.
        },
        [activePresetIndex, applyBrandPreset, resetBoundDraft, themeCreator],
    );

    const performApplyTheme = useCallback(
        async (id: string, mode: ThemePreviewMode) => {
            const generation = (applyGenerationRef.current += 1);
            try {
                const payload = await loadThemePayload(id);
                // A newer apply happened while this load was in flight — drop it.
                if (generation !== applyGenerationRef.current) {
                    return;
                }
                const gravityTheme = normalizeImportedTheme(parseJSON(payload), payload);
                resetBoundDraft();
                setSubmittedTheme(null);
                importTheme(gravityTheme);
                sendAnalyticsEvent('theme_apply', id);
                setActiveThemeId(id);
                setActivePresetIndex(null);
                setForcedPreviewMode(mode);
                setCommunityModalOpen(false);
                // Desktop/tablet keep the drawer open on purpose: applying a
                // theme is meant to be tried on, so the user can keep picking
                // from the list. On phone the sheet covers the whole screen
                // and would hide the result, so close it (DATAUI-3748).
                if (isMobile) {
                    setGalleryDrawerOpen(false);
                }
                showThemeImportedToast();
            } catch (error) {
                if (generation !== applyGenerationRef.current) {
                    return;
                }
                // eslint-disable-next-line no-console
                console.error('Failed to apply theme', id, error);
                showThemeApplyErrorToast();
            }
        },
        [importTheme, showThemeImportedToast, showThemeApplyErrorToast, isMobile, resetBoundDraft],
    );

    const handleStartFromScratch = useCallback(() => {
        resetBoundDraft();
        setSubmittedTheme(null);
        sendAnalyticsEvent('theme_start_scratch');
        applyGenerationRef.current += 1;
        setCommunityModalOpen(false);
        importTheme(DEFAULT_THEME);
        setActiveThemeId(null);
        setActivePresetIndex(null);
        setForcedPreviewMode(null);
    }, [importTheme, resetBoundDraft]);

    const createTheme = () => {
        handleStartFromScratch();
        openSubmitDialog();
    };
    const handleImportFromModal = useCallback(() => {
        setCommunityModalOpen(false);
        setIsImportDialogVisible(true);
    }, []);

    const hasDraftContent = Boolean(
        draft &&
            (draft.name.trim() ||
                draft.descriptionEn.trim() ||
                draft.descriptionRu.trim() ||
                draft.tags.length > 0),
    );

    const handleSelectPreset = useCallback(
        (preset: BrandPreset, index: number) => {
            if (themeCreator.changesExist || hasDraftContent) {
                setPendingApply({type: 'preset', preset, index});
            } else {
                performApplyPreset(preset, index);
            }
        },
        [themeCreator.changesExist, hasDraftContent, performApplyPreset],
    );

    const handleApplyTheme = useCallback(
        (id: string, mode: ThemePreviewMode) => {
            if (themeCreator.changesExist || hasDraftContent) {
                setPendingApply({type: 'theme', id, mode});
            } else {
                performApplyTheme(id, mode);
            }
        },
        [themeCreator.changesExist, hasDraftContent, performApplyTheme],
    );

    const confirmPendingApply = useCallback(() => {
        if (!pendingApply) {
            return;
        }
        if (pendingApply.type === 'preset') {
            performApplyPreset(pendingApply.preset, pendingApply.index);
        } else {
            performApplyTheme(pendingApply.id, pendingApply.mode);
        }
        setPendingApply(null);
    }, [pendingApply, performApplyPreset, performApplyTheme]);

    const cancelPendingApply = useCallback(() => setPendingApply(null), []);

    const toggleGalleryDrawer = useCallback(() => {
        if (!galleryDrawerOpen) {
            sendAnalyticsEvent('gallery_open');
        }
        setGalleryDrawerOpen(!galleryDrawerOpen);
    }, [galleryDrawerOpen]);

    const tags: TagItem<ThemeTab>[] = useMemo(
        () => [
            {value: ThemeTab.Preview, title: t('tags_preview')},
            {value: ThemeTab.Colors, title: t('tags_colors')},
            {value: ThemeTab.Typography, title: t('tags_typography')},
            {value: ThemeTab.BorderRadius, title: t('tags_borderRadius')},
            {value: ThemeTab.Specific, title: t('tags_specific')},
        ],
        [t],
    );

    useEffect(() => {
        const contentEl = document.getElementById(CONTENT_WRAPPER_ID);

        if (!contentEl) {
            return undefined;
        }

        // The landing-wide menu is sticky-pinned to viewport top with its own
        // z-index. Measure its bottom edge so the Theme Gallery drawer can
        // permanently sit beneath it, and the sticky tabs+button bar can pin
        // right under it on scroll. Re-measure on resize because the menu's
        // height changes between breakpoints (mobile hamburger vs full nav).
        const updateMenuHeight = () => {
            const menuHeight = contentEl.getBoundingClientRect().top;
            document.documentElement.style.setProperty(MAIN_MENU_HEIGHT_VAR, `${menuHeight}px`);
        };
        updateMenuHeight();
        window.addEventListener('resize', updateMenuHeight);

        const onScroll = () => {
            const headerRow = headerRowRef.current;
            if (!headerRow) {
                return;
            }
            // Hand over to the sticky bar exactly when the in-flow header row
            // slides under the menu. Compared as viewport rects rather than
            // via `scrollTop`, so it keeps working no matter which element
            // owns the scrolling (the layout wrapper delegates it to an
            // overlayscrollbars viewport) and needs no hardcoded offset.
            setStickyBarVisible(
                headerRow.getBoundingClientRect().top < contentEl.getBoundingClientRect().top,
            );
        };
        onScroll();

        const scrollEl = getContentScrollElement() ?? contentEl;
        scrollEl.addEventListener('scroll', onScroll, {passive: true});

        return () => {
            scrollEl.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', updateMenuHeight);
            document.documentElement.style.removeProperty(MAIN_MENU_HEIGHT_VAR);
        };
    }, []);

    // The drawer sits below the sticky bar, so it needs the bar's height as a
    // CSS variable. Kept in sync with a ResizeObserver: the bar wraps to two
    // rows on narrow viewports, and a one-off measurement taken at the moment
    // of sticking would leave the drawer offset stale after a resize.
    useEffect(() => {
        const stickyBar = stickyBarRef.current;
        if (!stickyBar || !isStickyBarVisible) {
            document.documentElement.style.removeProperty(STICKY_HEADER_HEIGHT_VAR);
            return undefined;
        }
        const updateHeight = () => {
            document.documentElement.style.setProperty(
                STICKY_HEADER_HEIGHT_VAR,
                `${stickyBar.getBoundingClientRect().height}px`,
            );
        };
        updateHeight();
        const observer = new ResizeObserver(updateHeight);
        observer.observe(stickyBar);
        return () => {
            observer.disconnect();
            document.documentElement.style.removeProperty(STICKY_HEADER_HEIGHT_VAR);
        };
    }, [isStickyBarVisible]);

    const [activeTab, setActiveTab] = useState<ThemeTab>(ThemeTab.Preview);

    // Restore a persisted editor revision after OAuth, reload or a later visit.
    // A plain visit does not reopen the submit dialog.
    const router = useRouter();
    const parkedStateRestored = useRef(false);
    const [restoreComplete, setRestoreComplete] = useState(false);
    const [isOAuthReturn, setIsOAuthReturn] = useState(false);
    const handleOAuthReturnDone = useCallback(() => setIsOAuthReturn(false), []);
    useEffect(() => {
        if (!router.isReady || parkedStateRestored.current) {
            return;
        }
        parkedStateRestored.current = true;
        const returningFromOAuth = router.query[SUBMIT_RETURN_PARAM] === '1';
        if (returningFromOAuth) {
            setIsOAuthReturn(true);
        }
        const snapshot = restoreSubmitReturn({
            signInFailed: router.query[SIGN_IN_FAILED_PARAM] === '1',
            reopen: returningFromOAuth,
        });
        if (snapshot?.draft) {
            setDraft({
                ...snapshot.draft,
                tags: snapshot.draft.tags.filter((tag): tag is ThemeTag =>
                    THEME_TAGS.includes(tag as ThemeTag),
                ),
            });
        }
        const parkedState = snapshot?.state;
        if (parkedState) {
            restoreState(parkedState);
            applyGenerationRef.current += 1;
            setActiveThemeId(null);
            const brand = parkedState.gravityTheme.baseColors.brand;
            const matchedPreset = BRAND_COLORS_PRESETS.findIndex(
                (preset) =>
                    brand?.light.value === preset.brandColor &&
                    brand?.dark.value === preset.brandColor,
            );
            setActivePresetIndex(matchedPreset >= 0 ? matchedPreset : null);
            setForcedPreviewMode(null);
        }
        if (returningFromOAuth) {
            setActiveTab(ThemeTab.Colors);
        }
        setRestoreComplete(true);
    }, [router, restoreState, themeCreator]);

    useEffect(() => {
        if (!restoreComplete || !draft) return undefined;
        const save = () => saveSubmitDraft(draft, themeCreator);
        const timer = window.setTimeout(save, 300);
        window.addEventListener('pagehide', save);
        return () => {
            window.clearTimeout(timer);
            window.removeEventListener('pagehide', save);
        };
    }, [draft, restoreComplete, themeCreator]);

    useEffect(() => {
        if (restoreComplete && takeSubmitReopen()) {
            openSubmitDialog();
        }
    }, [restoreComplete, openSubmitDialog]);

    useEffect(() => {
        if (!restoreComplete || router.query[SUBMIT_RETURN_PARAM] !== '1') {
            return;
        }
        const path = submitReturnCleanupPath(router.asPath);
        if (path) {
            router.replace(path, undefined, {shallow: true});
        }
    }, [router, restoreComplete]);

    // PreviewTab's UI samples are not SSR-safe (see the import comment), so the
    // subtree is skipped on the server pass and mounted once hydration is done.
    //
    // Mounting also waits for the dayjs locale of the current language. The
    // Apartment sample renders a `DatePicker`, and date-components reads
    // `dayjs.Ls[lang].formats` synchronously in a `useState` initializer. The
    // landing kicks off `settings.loadLocale()` for every language at startup
    // but never awaits it, so on a slow connection the sample mounted before
    // the `ru` locale chunk arrived and the whole /ru/themes page died with
    // "Cannot read properties of undefined (reading 'formats')". `loadLocale`
    // is idempotent (`en` is preloaded), so awaiting it is free once the locale
    // is in. If the locale chunk fails to load, the samples stay unmounted:
    // an empty Preview tab beats taking the whole page down.
    const [isPreviewReady, setPreviewReady] = useState(false);
    useEffect(() => {
        let cancelled = false;
        setPreviewReady(false);
        dateUtilsSettings.loadLocale(i18n.language).then(
            () => {
                if (!cancelled) {
                    setPreviewReady(true);
                }
            },
            () => undefined,
        );
        return () => {
            cancelled = true;
        };
    }, [i18n.language]);

    const TabComponent = tabToComponent[activeTab];

    let tabContent: React.ReactNode = null;
    if (activeTab === ThemeTab.Preview) {
        tabContent = isPreviewReady ? (
            <PreviewTab
                forcedPreviewMode={forcedPreviewMode}
                onPreviewModeChange={setForcedPreviewMode}
            />
        ) : null;
    } else if (TabComponent) {
        tabContent = <TabComponent />;
    }

    const renderThemeActionsButtons = () => (
        <Flex className={b('theme-action-buttons')} direction="row" gap={2} wrap>
            <Button
                className={b('theme-action-btn')}
                view="outlined-action"
                size="xl"
                onClick={openImportDialog}
            >
                {t(compactActions ? 'btn_import_theme_short' : 'btn_import_theme')}
            </Button>
            <Button
                className={b('theme-action-btn')}
                view="action"
                size="xl"
                onClick={openExportDialog}
            >
                <Icon data={ArrowUpFromSquare} />
                {t(compactActions ? 'btn_export_theme_short' : 'btn_export_theme')}
            </Button>
        </Flex>
    );

    const renderHeaderRow = () => (
        <Flex className={b('header-actions')}>
            <Tags
                className={b('tags')}
                items={tags}
                value={activeTab}
                onChange={setActiveTab}
                wrap="nowrap"
            />
            <div className={b('header-action-buttons')}>
                <PreviewModeToggle
                    className={b('sticky-mode-toggle')}
                    value={forcedPreviewMode}
                    onChange={setForcedPreviewMode}
                />
                {renderThemeActionsButtons()}
            </div>
        </Flex>
    );

    return (
        <>
            <div className={b('content-wrapper')}>
                <div className={b('title')}>
                    <Text className={b('title__text')}>{t('title')}</Text>
                    <Text className={b('title__subtitle')} variant="body-2">
                        {t('subtitle')}
                    </Text>
                </div>
                <div className={b('header-actions-wrapper')} ref={headerRowRef}>
                    {renderHeaderRow()}
                </div>
                <div className={b('sticky-bar', {visible: isStickyBarVisible})} ref={stickyBarRef}>
                    {renderHeaderRow()}
                </div>

                {/* Always mounted so the background image stays decoded and
                    visible the instant the user comes back to the Preview tab
                    — toggling visibility via CSS instead of unmount/remount
                    avoids the load-flash on every tab switch. */}
                <div
                    className={b('playground-bar-wrapper', {
                        hidden: activeTab !== ThemeTab.Preview,
                    })}
                >
                    <ThemePlaygroundBar
                        activePresetIndex={activePresetIndex}
                        onSelectPreset={handleSelectPreset}
                        onOpenGallery={toggleGalleryDrawer}
                        firstSwatchRef={firstSwatchRef}
                    />
                    <GalleryHintPopover anchorRef={firstSwatchRef} />
                </div>

                <ThemeSubmitContext.Provider
                    value={
                        submissionEnabled
                            ? {
                                  openSubmit: openSubmitDialog,
                                  pullRequestUrl,
                                  createTheme,
                              }
                            : null
                    }
                >
                    <Grid className={b('grid')}>
                        <div className={b('grid__content')}>{tabContent}</div>
                    </Grid>
                </ThemeSubmitContext.Provider>
            </div>

            {submissionEnabled && restoreComplete && isSubmitDialogVisible && (
                <ThemeSubmit
                    isOAuthReturn={isOAuthReturn}
                    onOAuthReturnDone={handleOAuthReturnDone}
                    onClose={closeSubmitDialog}
                    draft={draft}
                    onUpdateDraft={setDraft}
                    onDiscardDraft={discardDraft}
                    onSubmitted={handleSubmitted}
                    onCreateTheme={createTheme}
                />
            )}
            <ThemeExport isOpen={isExportDialogVisible} onClose={closeExportDialog} />
            <ThemeImport
                isOpen={isImportDialogVisible}
                onClose={closeImportDialog}
                onImportSuccess={handleImportSuccess}
            />
            <ThemeGalleryDrawer
                open={galleryDrawerOpen}
                onClose={() => setGalleryDrawerOpen(false)}
                activeThemeId={activeThemeId}
                onApplyTheme={handleApplyTheme}
                onOpenAllThemes={() => {
                    sendAnalyticsEvent('gallery_all_open');
                    setGalleryDrawerOpen(false);
                    setCommunityModalOpen(true);
                }}
            />
            <CommunityThemesModal
                open={communityModalOpen}
                onClose={() => setCommunityModalOpen(false)}
                activeThemeId={activeThemeId}
                onApplyTheme={handleApplyTheme}
                onImportTheme={handleImportFromModal}
                onStartFromScratch={handleStartFromScratch}
            />
            <Dialog open={pendingApply !== null} onClose={cancelPendingApply} size="s">
                <Dialog.Header caption={t('gallery_unsaved_title')} />
                <Dialog.Body>
                    <Text>{t('gallery_unsaved_body')}</Text>
                </Dialog.Body>
                <Dialog.Footer
                    onClickButtonCancel={cancelPendingApply}
                    onClickButtonApply={confirmPendingApply}
                    textButtonApply={t('gallery_unsaved_confirm')}
                    textButtonCancel={t('gallery_unsaved_cancel')}
                />
            </Dialog>
        </>
    );
};

export const Themes = ({submissionEnabled}: ThemesProps) => {
    const [toaster] = useState(() => new Toaster());

    return (
        <ToasterProvider toaster={toaster}>
            <ThemeCreatorContextProvider initialTheme={DEFAULT_THEME}>
                <ThemesContent submissionEnabled={submissionEnabled} />
            </ThemeCreatorContextProvider>
            <ToasterComponent />
        </ToasterProvider>
    );
};
