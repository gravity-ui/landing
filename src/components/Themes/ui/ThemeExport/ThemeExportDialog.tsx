import {Button, Flex, Icon, Text} from '@gravity-ui/uikit';
import {useTranslation} from 'next-i18next';
import React, {PropsWithChildren} from 'react';

import githubIcon from '../../../../assets/icons/github.svg';
import {sendAnalyticsEvent} from '../../../../utils/analytics';
import {block} from '../../../../utils/block';
import {ThemeActionDialog} from '../ThemeActionDialog/ThemeActionDialog';

import './ThemeExport.scss';
import type {ThemeExportProps} from './types';

const b = block('theme-export');

interface ThemeExportDialogProps extends PropsWithChildren, ThemeExportProps {
    onSaveThemeCSSClick: () => void;
    onSaveThemeJSONClick: () => void;
    storybookThemeLink: string;
    onSubmitThemeClick?: () => void;
    pullRequestUrl?: string | null;
    breakpoint: number;
}
export const ThemeExportDialog: React.FC<ThemeExportDialogProps> = ({
    isOpen,
    onClose,
    onSaveThemeCSSClick,
    onSaveThemeJSONClick,
    storybookThemeLink,
    onSubmitThemeClick,
    pullRequestUrl,
    breakpoint,
    children,
}) => {
    const {t} = useTranslation('themes');

    return (
        <ThemeActionDialog
            open={isOpen}
            onClose={onClose}
            breakpoint={breakpoint}
            title={t('export_theme_config')}
            children={children}
            bottomContent={
                <Flex
                    direction="row"
                    gap={2}
                    width="100%"
                    justifyContent="space-between"
                    wrap
                    className={b('dialog-footer')}
                >
                    <Flex direction="row" gap={2} wrap>
                        <Button
                            className={b('theme-action-btn')}
                            onClick={onSaveThemeCSSClick}
                            view="action"
                            size="xl"
                        >
                            <Text>{t('export_theme_apply_btn_css')}</Text>
                        </Button>
                        <Button
                            className={b('theme-action-btn')}
                            onClick={onSaveThemeJSONClick}
                            view="outlined-action"
                            size="xl"
                        >
                            <Text>{t('export_theme_apply_btn_json')}</Text>
                        </Button>
                        <Button
                            className={b('theme-action-btn')}
                            href={storybookThemeLink}
                            target="_blank"
                            view="outlined-action"
                            size="xl"
                            onClick={() => sendAnalyticsEvent('theme_export', 'storybook')}
                        >
                            <Text>{t('export_theme_open_storybook')}</Text>
                        </Button>
                    </Flex>
                    {onSubmitThemeClick && (
                        <Button
                            className={b('theme-action-btn')}
                            view="outlined-action"
                            size="xl"
                            href={pullRequestUrl ?? undefined}
                            target={pullRequestUrl ? '_blank' : undefined}
                            onClick={pullRequestUrl ? undefined : onSubmitThemeClick}
                        >
                            <Icon data={githubIcon} size={20} />
                            <Text>
                                {t(pullRequestUrl ? 'btn_view_theme_pr' : 'btn_submit_theme')}
                            </Text>
                        </Button>
                    )}
                </Flex>
            }
        />
    );
};
