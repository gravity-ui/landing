import {
    ChevronsCollapseUpRight,
    ChevronsExpandUpRight,
    TextAlignLeft,
    TextAlignRight,
} from '@gravity-ui/icons';
import {
    Direction,
    Icon,
    Row,
    SegmentedRadioGroup,
    Select,
    Skeleton,
    Spin,
    Switch,
    Text,
    TextInput,
    Theme,
    Tooltip,
} from '@gravity-ui/uikit';
import {useTranslation} from 'next-i18next';
import React from 'react';

import themeIcon from '../../assets/icons/theme.svg';
import {EnvironmentContext} from '../../contexts';
import {useLocale} from '../../hooks/useLocale';
import {block} from '../../utils';

import './SandboxBlock.scss';
import type {OptionType, SandboxBlockTypes} from './types';

const b = block('sandbox-block');

const SandboxBlock = React.memo<SandboxBlockTypes>(
    ({libId, componentId, sandboxConfig, updateOnInteraction, isSupportRTL}) => {
        const {t} = useTranslation('component');
        const {isClient} = React.useContext(EnvironmentContext);
        // Middleware strips locale prefixes from /sandbox routes.
        const locale = useLocale();

        const [props, setProps] = React.useState(() => {
            const defaultProps: Record<string, string | number | boolean | undefined> = {};
            if (sandboxConfig) {
                const propsKeys = Object.keys(sandboxConfig);

                propsKeys.forEach((propKey) => {
                    if (typeof sandboxConfig[propKey].defaultValue !== 'undefined') {
                        defaultProps[propKey] = sandboxConfig[propKey].defaultValue;
                    }
                });
            }
            return defaultProps;
        });

        const [previewVersion, setPreviewVersion] = React.useState(0);
        const isIframeLoaded = previewVersion > 0;
        const [isFullScreen, setIsFullScreen] = React.useState(false);
        const [iframeTheme, setIframeTheme] = React.useState<Theme>('dark');
        const [iframeDirection, setIframeDirection] = React.useState<Direction>('ltr');

        const iframeRef = React.useRef() as React.MutableRefObject<HTMLIFrameElement | null>;
        const fullScreenButtonRef = React.useRef<HTMLButtonElement>(null);

        React.useEffect(() => {
            if (!isFullScreen) return undefined;

            const onKeyDown = (event: KeyboardEvent) => {
                if (event.key === 'Escape' && !event.defaultPrevented) {
                    setIsFullScreen(false);
                    fullScreenButtonRef.current?.focus();
                }
            };

            // Keyboard events inside the preview do not bubble to the parent window.
            const preview = iframeRef.current?.contentDocument;
            window.addEventListener('keydown', onKeyDown);
            preview?.addEventListener('keydown', onKeyDown);
            return () => {
                window.removeEventListener('keydown', onKeyDown);
                preview?.removeEventListener('keydown', onKeyDown);
            };
        }, [isFullScreen, previewVersion]);

        React.useEffect(() => {
            const onPreviewUpdate = (event: MessageEvent) => {
                if (
                    event.origin !== window.origin ||
                    event.source !== iframeRef.current?.contentWindow
                )
                    return;
                if (event.data?.type === 'sandbox-ready') {
                    setPreviewVersion((version) => version + 1);
                } else if (updateOnInteraction && event.data?.type === 'sandbox-control-update') {
                    const updates: Record<string, number | boolean> = {};
                    for (const key of updateOnInteraction) {
                        const value = event.data.updates?.[key];
                        if (typeof value !== 'boolean' && !Number.isFinite(value)) return;
                        updates[key] = value;
                    }
                    setProps((current) => ({...current, ...updates}));
                }
            };
            window.addEventListener('message', onPreviewUpdate);
            return () => window.removeEventListener('message', onPreviewUpdate);
        }, [updateOnInteraction]);

        const options = React.useMemo(() => {
            if (!sandboxConfig) return null;
            const propsKeys = Object.keys(sandboxConfig);

            return propsKeys.map((prop) => {
                const option = sandboxConfig[prop];

                if (option.visibleWhen && !props[option.visibleWhen]) return null;

                switch (option.type) {
                    case 'select':
                        return (
                            <Row key={prop} space="0">
                                <div className={b('prop')}>
                                    <Text className={b('prop-title')}>{prop}</Text>
                                    <Select
                                        key={prop}
                                        aria-label={prop}
                                        value={[props[prop as keyof typeof props] as string]}
                                        placeholder={prop}
                                        options={option.values as OptionType[]}
                                        width="max"
                                        disabled={!isIframeLoaded}
                                        onUpdate={([nextValue]) =>
                                            setProps({
                                                ...props,
                                                [prop]: nextValue,
                                            })
                                        }
                                    />
                                </div>
                            </Row>
                        );

                    case 'radioButton':
                        return (
                            <Row key={prop} space="0">
                                <div className={b('prop')}>
                                    <Text className={b('prop-title')}>{prop}</Text>
                                    <SegmentedRadioGroup
                                        key={prop}
                                        aria-label={prop}
                                        value={props[prop as keyof typeof props] as string}
                                        options={option.values as OptionType[]}
                                        width="max"
                                        disabled={!isIframeLoaded}
                                        onUpdate={(nextValue) =>
                                            setProps({
                                                ...props,
                                                [prop]: nextValue,
                                            })
                                        }
                                    />
                                </div>
                            </Row>
                        );

                    case 'switch':
                        return (
                            <Row key={prop} space="0">
                                <div className={b('prop')}>
                                    <div className={b('prop-switch')}>
                                        <Text variant="body-1">{prop}</Text>
                                        <Switch
                                            key={prop}
                                            controlProps={{'aria-label': prop}}
                                            title={prop}
                                            size="m"
                                            disabled={!isIframeLoaded}
                                            checked={props[prop as keyof typeof props] as boolean}
                                            onUpdate={(checked) => {
                                                setProps({
                                                    ...props,
                                                    [prop as keyof typeof props]: checked,
                                                });
                                            }}
                                        />
                                    </div>
                                </div>
                            </Row>
                        );

                    case 'input':
                        return (
                            <Row key={prop} space="0">
                                <div className={b('prop')}>
                                    <Text className={b('prop-title')}>{prop}</Text>
                                    <TextInput
                                        controlProps={{'aria-label': prop}}
                                        placeholder={prop}
                                        disabled={!isIframeLoaded}
                                        value={props[prop as keyof typeof props] as string}
                                        onUpdate={(nextValue) => {
                                            setProps({
                                                ...props,
                                                [prop]: nextValue,
                                            });
                                        }}
                                    />
                                </div>
                            </Row>
                        );

                    default:
                        return null;
                }
            });
        }, [sandboxConfig, props, isIframeLoaded]);

        React.useEffect(() => {
            if (previewVersion > 0) {
                iframeRef.current?.contentWindow?.postMessage(
                    {
                        pageProps: {theme: iframeTheme, direction: iframeDirection},
                        componentProps: props,
                    },
                    window.origin,
                );
            }
        }, [previewVersion, props, iframeTheme, iframeDirection]);

        const isRtl = iframeDirection === 'rtl';

        const rtlIcon = isRtl ? TextAlignRight : TextAlignLeft;
        const directionLabel = isSupportRTL ? t(isRtl ? 'rtlOff' : 'rtlOn') : t('rtlNotSupported');
        const fullScreenLabel = t(isFullScreen ? 'exitFullScreen' : 'enterFullScreen');

        const handleThemeChange = React.useCallback(() => {
            setIframeTheme((theme) => (theme === 'dark' ? 'light' : 'dark'));
        }, []);

        const handleDirectionChange = React.useCallback(() => {
            setIframeDirection((direction) => (direction === 'ltr' ? 'rtl' : 'ltr'));
        }, []);

        const handleFullScreenChange = React.useCallback(() => {
            setIsFullScreen((isFullScreenLocal) => !isFullScreenLocal);
        }, []);

        return (
            <div className={b({'full-screen': isFullScreen})}>
                <div className={b('row')}>
                    <div className={b('wrapper-iframe')}>
                        <Spin size="s" />
                        {isClient ? (
                            <iframe
                                ref={iframeRef}
                                title={t('sandboxPreview', {component: componentId})}
                                src={`/sandbox/${libId}/${componentId}?lang=${locale}`}
                                frameBorder={0}
                                className={b('iframe')}
                            />
                        ) : (
                            <Skeleton className={b('iframe')} />
                        )}
                    </div>
                    <div className={b('frame-controls')}>
                        <div className={b('top-actions')}>
                            <div className={b('top-actions-wrapper')}>
                                <Tooltip content={t('theme')}>
                                    <button
                                        type="button"
                                        aria-label={t('theme')}
                                        className={b('control-icon')}
                                        onClick={handleThemeChange}
                                    >
                                        <Icon data={themeIcon} size={18} />
                                    </button>
                                </Tooltip>

                                <Tooltip content={directionLabel}>
                                    <button
                                        type="button"
                                        aria-label={directionLabel}
                                        aria-disabled={!isSupportRTL}
                                        className={b('control-icon')}
                                        onClick={isSupportRTL ? handleDirectionChange : undefined}
                                    >
                                        <Icon data={rtlIcon} size={18} />
                                    </button>
                                </Tooltip>
                            </div>
                            <button
                                ref={fullScreenButtonRef}
                                type="button"
                                aria-label={fullScreenLabel}
                                title={fullScreenLabel}
                                className={b('control-icon')}
                                onClick={handleFullScreenChange}
                            >
                                {isFullScreen ? (
                                    <ChevronsCollapseUpRight aria-hidden height={18} />
                                ) : (
                                    <ChevronsExpandUpRight aria-hidden height={18} />
                                )}
                            </button>
                        </div>
                        <div className={b('actions')}>{options}</div>
                    </div>
                </div>
            </div>
        );
    },
);

export {SandboxBlock};
