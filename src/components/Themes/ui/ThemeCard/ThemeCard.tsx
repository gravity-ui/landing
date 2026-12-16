import {Moon, Sun} from '@gravity-ui/icons';
import {Button, Flex, Label, Text} from '@gravity-ui/uikit';
import {useTranslation} from 'next-i18next';
import React from 'react';

import {block} from '../../../../utils';
import {getThemePreviewUrl} from '../../gallery';
import type {LocalizedString, ThemeMetadata, ThemePreviewMode, ThemeTag} from '../../gallery';

import './ThemeCard.scss';

const b = block('theme-card');

// Theme metadata only ships `en`/`ru` copy; every other locale reads the
// English original rather than a raw key.
const pickLocalized = (value: LocalizedString, language: string) =>
    language.startsWith('ru') ? value.ru : value.en;

// Spelled out rather than built from the tag at call time: the keys stay
// greppable for the translation tooling, and adding a tag without a label
// fails the typecheck.
export const TAG_LABEL_KEYS: Record<ThemeTag, string> = {
    'high-contrast': 'gallery_tag_high-contrast',
    accessible: 'gallery_tag_accessible',
    creative: 'gallery_tag_creative',
    modern: 'gallery_tag_modern',
    'high-readability': 'gallery_tag_high-readability',
    corporate: 'gallery_tag_corporate',
    minimal: 'gallery_tag_minimal',
    colorful: 'gallery_tag_colorful',
    pastel: 'gallery_tag_pastel',
};

interface ThemeCardProps {
    metadata: Pick<ThemeMetadata, 'name' | 'author' | 'tags' | 'description'> &
        Partial<Pick<ThemeMetadata, 'id' | 'brandColor'>>;
    mode?: ThemePreviewMode;
    language?: string;
    selected?: boolean;
    active?: boolean;
    onApply?: (id: string, mode: ThemePreviewMode) => void;
    /** Replaces the pre-rendered PNG, e.g. with a live preview of an unsaved theme. */
    renderPreview?: (mode: ThemePreviewMode) => React.ReactNode;
    /** Renders description and tags statically under the author instead of a hover overlay. */
    expanded?: boolean;
    className?: string;
}

export const ThemeCard: React.FC<ThemeCardProps> = ({
    metadata,
    mode,
    language,
    selected = false,
    active = true,
    onApply,
    renderPreview,
    expanded = false,
    className,
}) => {
    const {t, i18n} = useTranslation('themes');
    // Every card opens dark regardless of `metadata.previewMode` — a mixed
    // light/dark grid reads as visual noise. The light preview is one click
    // away on the mode toggle below the card.
    const [localMode, setPreviewMode] = React.useState<ThemePreviewMode>('dark');

    const previewMode = mode ?? localMode;
    const description = pickLocalized(metadata.description, language ?? i18n.language);
    return (
        <div
            className={b({selected, live: Boolean(renderPreview), expanded}, className)}
            style={{['--theme-card-brand' as string]: metadata.brandColor}}
        >
            {/* The whole preview is the hit area — the Apply Theme button
                stays as the visible affordance and the keyboard-reachable
                control, its click just bubbles up to this handler. */}
            <div
                className={b('preview-stack')}
                onClick={() => metadata.id && onApply?.(metadata.id, previewMode)}
            >
                <div className={b('preview-area')} data-mode={previewMode}>
                    {renderPreview ? (
                        renderPreview(previewMode)
                    ) : (
                        <React.Fragment>
                            <img
                                className={b('preview-image')}
                                src={
                                    active && metadata.id
                                        ? getThemePreviewUrl(metadata.id, previewMode)
                                        : undefined
                                }
                                alt={t(
                                    previewMode === 'dark'
                                        ? 'gallery_card_preview_alt_dark'
                                        : 'gallery_card_preview_alt_light',
                                    {name: metadata.name},
                                )}
                                loading="lazy"
                                decoding="async"
                                onError={(event) => {
                                    // eslint-disable-next-line no-param-reassign
                                    event.currentTarget.style.visibility = 'hidden';
                                }}
                            />
                            <span className={b('preview-name')} aria-hidden="true">
                                {metadata.name}
                            </span>
                        </React.Fragment>
                    )}
                </div>
                {!expanded && (
                    <React.Fragment>
                        <div className={b('selection-frame')} aria-hidden="true" />
                        <div className={b('hover-content')}>
                            <div className={b('overlay-text-block')}>
                                <Text variant="body-2" className={b('description')}>
                                    {description}
                                </Text>
                                {metadata.tags.length > 0 && (
                                    <div className={b('tags')}>
                                        {metadata.tags.slice(0, 3).map((tag) => (
                                            <Label key={tag} theme="unknown" size="s">
                                                {t(TAG_LABEL_KEYS[tag], {
                                                    lng: language ?? i18n.language,
                                                })}
                                            </Label>
                                        ))}
                                    </div>
                                )}
                            </div>
                            {onApply && (
                                <Button view="action" size="l">
                                    {t('gallery_card_apply')}
                                </Button>
                            )}
                        </div>
                    </React.Fragment>
                )}
            </div>
            <Flex
                className={b('meta')}
                alignItems="flex-start"
                justifyContent="space-between"
                gap={3}
            >
                <Flex direction="column" className={b('name-block')}>
                    <Text variant={expanded ? 'header-1' : 'subheader-1'} className={b('name')}>
                        {metadata.name}
                    </Text>
                    <Text variant="body-1" className={b('author')}>
                        {t('gallery_card_author', {
                            author: metadata.author.name,
                            lng: language ?? i18n.language,
                        })}
                    </Text>
                    {expanded && description.trim() && (
                        <Text variant="body-1" className={b('static-description')}>
                            {description}
                        </Text>
                    )}
                    {expanded && metadata.tags.length > 0 && (
                        <div className={b('tags', {static: true})}>
                            {metadata.tags.slice(0, 3).map((tag) => (
                                <Label key={tag} theme="unknown" size="s">
                                    {t(TAG_LABEL_KEYS[tag], {lng: language ?? i18n.language})}
                                </Label>
                            ))}
                        </div>
                    )}
                </Flex>
                {!mode && (
                    <div className={b('mode-toggle')}>
                        <Button
                            view="flat-secondary"
                            size="s"
                            selected={previewMode === 'dark'}
                            onClick={() => setPreviewMode('dark')}
                            aria-label={t('gallery_card_show_dark_aria')}
                            aria-pressed={previewMode === 'dark'}
                        >
                            <Button.Icon>
                                <Moon />
                            </Button.Icon>
                        </Button>
                        <Button
                            view="flat-secondary"
                            size="s"
                            selected={previewMode === 'light'}
                            onClick={() => setPreviewMode('light')}
                            aria-label={t('gallery_card_show_light_aria')}
                            aria-pressed={previewMode === 'light'}
                        >
                            <Button.Icon>
                                <Sun />
                            </Button.Icon>
                        </Button>
                    </div>
                )}
            </Flex>
        </div>
    );
};
