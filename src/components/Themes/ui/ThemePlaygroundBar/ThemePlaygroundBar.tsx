import {BREAKPOINTS} from '@gravity-ui/page-constructor';
import {Button, Text} from '@gravity-ui/uikit';
import {useTranslation} from 'next-i18next';
import React from 'react';

import galleryBgDesktopPng from '../../../../assets/themes/gallery-bg-desktop.png';
import galleryBgDesktopWebp from '../../../../assets/themes/gallery-bg-desktop.webp';
import galleryBgMobilePng from '../../../../assets/themes/gallery-bg-mobile.png';
import galleryBgTabletPng from '../../../../assets/themes/gallery-bg-tablet.png';
import galleryBgTabletWebp from '../../../../assets/themes/gallery-bg-tablet.webp';
import {useWindowBreakpoint} from '../../../../hooks/useWindowBreakpoint';
import {block} from '../../../../utils';
import {BRAND_COLORS_PRESETS, type BrandPreset} from '../../lib/constants';

import './ThemePlaygroundBar.scss';

const b = block('theme-playground-bar');

interface ThemePlaygroundBarProps {
    activePresetIndex?: number | null;
    onSelectPreset?: (preset: BrandPreset, index: number) => void;
    onOpenGallery?: () => void;
    className?: string;
    firstSwatchRef?: React.Ref<HTMLButtonElement>;
}

export const ThemePlaygroundBar: React.FC<ThemePlaygroundBarProps> = ({
    activePresetIndex = null,
    onSelectPreset,
    onOpenGallery,
    className,
    firstSwatchRef,
}) => {
    const {t} = useTranslation('themes');
    const breakpoint = useWindowBreakpoint();
    // The preset row scrolls when it can't fit. CSS alone can't tell whether
    // it currently overflows, so the trailing fade that advertises the scroll
    // is toggled from a ResizeObserver.
    const swatchesRef = React.useRef<HTMLDivElement>(null);
    const [isSwatchRowScrollable, setSwatchRowScrollable] = React.useState(false);

    React.useEffect(() => {
        const node = swatchesRef.current;
        if (!node) {
            return undefined;
        }
        const update = () => {
            setSwatchRowScrollable(node.scrollWidth - node.clientWidth > 1);
        };
        update();
        const observer = new ResizeObserver(update);
        observer.observe(node);
        for (const child of Array.from(node.children)) {
            observer.observe(child);
        }
        return () => observer.disconnect();
    }, []);
    const isDesktop = breakpoint >= BREAKPOINTS.xl;
    const isMobile = breakpoint < BREAKPOINTS.sm;
    // Mobile source ships PNG only — WebP came out larger than the PNG for
    // that asset so the variant was dropped during compression.
    let webp: typeof galleryBgDesktopWebp | null = galleryBgTabletWebp;
    let png = galleryBgTabletPng;
    if (isDesktop) {
        webp = galleryBgDesktopWebp;
        png = galleryBgDesktopPng;
    } else if (isMobile) {
        webp = null;
        png = galleryBgMobilePng;
    }

    return (
        <div className={b(null, className)}>
            <picture className={b('background')} aria-hidden="true">
                {webp && <source srcSet={webp.src} type="image/webp" />}
                <img className={b('background-img')} src={png.src} alt="" />
            </picture>
            <div className={b('content')}>
                <div className={b('text')}>
                    <Text variant="header-1" className={b('title')}>
                        {t('gallery_playground_title')}
                    </Text>
                    <Text variant="body-2" className={b('description')}>
                        {t('gallery_playground_description')}
                    </Text>
                </div>
                <div className={b('bottom-row')}>
                    <div
                        ref={swatchesRef}
                        className={b('swatches', {scrollable: isSwatchRowScrollable})}
                    >
                        {BRAND_COLORS_PRESETS.map((preset, i) => {
                            const active = i === activePresetIndex;
                            return (
                                <button
                                    key={preset.brandColor}
                                    ref={i === 0 ? firstSwatchRef : undefined}
                                    type="button"
                                    className={b('swatch', {active})}
                                    onClick={() => onSelectPreset?.(preset, i)}
                                    aria-label={t('gallery_playground_preset_aria', {
                                        color: preset.brandColor,
                                    })}
                                    aria-pressed={active}
                                >
                                    <span
                                        className={b('swatch-color')}
                                        style={{background: preset.brandColor}}
                                    />
                                </button>
                            );
                        })}
                    </div>
                    <Button
                        view="outlined-contrast"
                        size="l"
                        className={b('gallery-button')}
                        onClick={onOpenGallery}
                    >
                        {t('gallery_open_button')}
                    </Button>
                </div>
            </div>
        </div>
    );
};
