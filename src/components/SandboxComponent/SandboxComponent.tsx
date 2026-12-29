import {Direction, Theme, ThemeProvider} from '@gravity-ui/uikit';
import React from 'react';

import type {Component} from '../../content/components';
import {block} from '../../utils';
import {getLibComponents} from '../../utils/components';
import {UIKitDemoContent} from '../UIKitDemoFrame/UIKitDemoContent';

import './SandboxComponent.scss';

const b = block('sandbox-component');

export type ComponentProps = {
    componentId: string;
    libId: string;
};

export const SandboxComponent: React.FC<ComponentProps> = ({componentId, libId}) => {
    const [isMounted, setIsMounted] = React.useState(false);

    const [componentProps, setComponentProps] = React.useState<Record<string, unknown>>({});
    const [pageProps, setPageProps] = React.useState<{theme?: Theme; direction?: Direction}>({});

    const components = getLibComponents(libId) as Component[];

    const sandboxConfig = components?.find(
        (component: Component) => component.id === componentId,
    )?.sandbox;

    const DynamicComponent = sandboxConfig?.component ?? null;

    const handleListeningMessages = React.useCallback((e: MessageEvent) => {
        if (e.origin !== window.origin || e.source !== window.parent || !e.data) return;
        if (e.data.pageProps) {
            setPageProps({...e.data.pageProps});
        }
        if (e.data.componentProps) {
            setComponentProps({...e.data.componentProps});
        }
    }, []);

    React.useEffect(() => {
        window.addEventListener('message', handleListeningMessages);
        if (window.parent !== window)
            window.parent.postMessage({type: 'sandbox-ready'}, window.origin);

        return () => {
            window.removeEventListener('message', handleListeningMessages);
        };
    }, []);

    React.useEffect(() => {
        if (sandboxConfig) {
            const defaultProps: Record<string, unknown> = {};
            const propsKeys = Object.keys(sandboxConfig.props);
            propsKeys.forEach((propKey) => {
                if (typeof sandboxConfig.props[propKey].defaultValue !== 'undefined') {
                    defaultProps[propKey] = sandboxConfig.props[propKey].defaultValue;
                }
            });
            setComponentProps(defaultProps);
        }
    }, [sandboxConfig]);

    React.useEffect(() => {
        setIsMounted(true);
    }, []);

    const theme = pageProps.theme || 'dark';
    const direction = pageProps.direction || 'ltr';

    const updateOnInteraction = sandboxConfig?.updateOnInteraction;
    const interactionProps = updateOnInteraction
        ? {
              onUpdate: (...values: (boolean | number)[]) => {
                  const updates = Object.fromEntries(
                      updateOnInteraction.map((key, index) => [key, values[index]]),
                  );
                  setComponentProps((current) => ({...current, ...updates}));
                  if (window.parent !== window) {
                      window.parent.postMessage(
                          {type: 'sandbox-control-update', updates},
                          window.origin,
                      );
                  }
              },
          }
        : {};

    if (!DynamicComponent || !isMounted) {
        return null;
    }

    if (libId === 'uikit') {
        return (
            <UIKitDemoContent body={document.body} theme={theme} direction={direction} fill>
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        height: '100%',
                        boxSizing: 'border-box',
                        padding: sandboxConfig?.expandedContainer ? 0 : 20,
                    }}
                >
                    <DynamicComponent {...componentProps} {...interactionProps} />
                </div>
            </UIKitDemoContent>
        );
    }

    return (
        <ThemeProvider
            theme={theme}
            direction={direction}
            rootClassName={b('wrapper', null, 'sandbox')}
        >
            <div className={b()}>
                <div
                    className={b('component', {
                        theme,
                        expanded: sandboxConfig?.expandedContainer,
                    })}
                >
                    {DynamicComponent && (
                        <DynamicComponent {...componentProps} {...interactionProps} />
                    )}
                </div>
            </div>
        </ThemeProvider>
    );
};
