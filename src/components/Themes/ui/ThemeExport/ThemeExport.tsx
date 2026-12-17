import {BREAKPOINTS} from '@gravity-ui/page-constructor';
import {Alert, Flex, Link, Text} from '@gravity-ui/uikit';
import {useTranslation} from 'next-i18next';
import React, {useCallback, useContext, useMemo} from 'react';
import {useWindowBreakpoint} from 'src/hooks/useWindowBreakpoint';

import {useLocale} from '../../../../hooks/useLocale';
import {sendAnalyticsEvent} from '../../../../utils/analytics';
import {block} from '../../../../utils/block';
import {CodeExample} from '../../../CodeExample/CodeExample';
import {useThemeCreator} from '../../hooks';
import {
    APPLY_THEME_TEMPLATE,
    FIGMA_GRAVITY_THEMER_LINK,
    createStorybookThemeLink,
    exportThemeForDialog,
} from '../../lib/themeCreatorExport';
import {ThemeSubmitContext} from '../ThemeSubmit/ThemeSubmitContext';

import './ThemeExport.scss';
import {ThemeExportDialog} from './ThemeExportDialog';
import {ThemeExportSheet} from './ThemeExportSheet';
import type {ThemeExportProps} from './types';

const b = block('theme-export');

export type {ThemeExportProps} from './types';

export const ThemeExport = ({isOpen, onClose}: ThemeExportProps) => {
    const {t} = useTranslation('themes');
    const locale = useLocale();

    const themeState = useThemeCreator();
    const breakpoint = useWindowBreakpoint();
    const submitActions = useContext(ThemeSubmitContext);

    const onSubmitThemeClick = useCallback(() => {
        if (!submitActions) return;
        onClose();
        submitActions.openSubmit();
    }, [onClose, submitActions]);

    const themeStylesCSS = useMemo(
        () => exportThemeForDialog({themeState, format: 'css'}),
        [themeState],
    );
    const storybookThemeLink = useMemo(() => createStorybookThemeLink(themeState), [themeState]);

    const onSaveThemeCSSClick = useCallback(() => {
        sendAnalyticsEvent('theme_export', 'css');

        const blob = new Blob([themeStylesCSS]);

        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', 'styles.css');

        link.click();
    }, [themeStylesCSS]);

    const onSaveThemeJSONClick = useCallback(() => {
        sendAnalyticsEvent('theme_export', 'json');

        const themeStylesJSONString = exportThemeForDialog({themeState, format: 'json'});
        const blob = new Blob([themeStylesJSONString]);

        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', 'styles.json');

        link.click();
    }, [themeState]);

    const ExportContent = useCallback(() => {
        return (
            <Flex direction="column" gap={4}>
                <Alert
                    theme="info"
                    title={t('export_theme_apply-theme-alert-title')}
                    message={
                        <div>
                            <Text variant="code-1" className={b('apply-theme-message')}>
                                {locale === 'ru'
                                    ? APPLY_THEME_TEMPLATE.ru
                                    : APPLY_THEME_TEMPLATE.en}
                            </Text>
                            <Link href={FIGMA_GRAVITY_THEMER_LINK} className={b('figma-link')}>
                                Gravity Themer Plugin
                            </Link>
                        </div>
                    }
                />
                <CodeExample code={themeStylesCSS} className={b('code')} />
            </Flex>
        );
    }, [themeStylesCSS]);

    return breakpoint >= BREAKPOINTS.sm ? (
        <ThemeExportDialog
            onClose={onClose}
            isOpen={isOpen}
            onSaveThemeCSSClick={onSaveThemeCSSClick}
            onSaveThemeJSONClick={onSaveThemeJSONClick}
            storybookThemeLink={storybookThemeLink}
            onSubmitThemeClick={submitActions ? onSubmitThemeClick : undefined}
            pullRequestUrl={submitActions?.pullRequestUrl ?? null}
            breakpoint={breakpoint}
        >
            <ExportContent />
        </ThemeExportDialog>
    ) : (
        <ThemeExportSheet
            onClose={onClose}
            isOpen={isOpen}
            onSaveThemeCSSClick={onSaveThemeCSSClick}
            onSaveThemeJSONClick={onSaveThemeJSONClick}
            storybookThemeLink={storybookThemeLink}
            onSubmitThemeClick={submitActions ? onSubmitThemeClick : undefined}
            pullRequestUrl={submitActions?.pullRequestUrl ?? null}
        >
            <ExportContent />
        </ThemeExportSheet>
    );
};
