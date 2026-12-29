import {Button, Icon} from '@gravity-ui/uikit';
import {useTranslation} from 'next-i18next';
import React from 'react';
import {useLocale} from 'src/hooks/useLocale';

import i18nextConfig from '../../../next-i18next.config';
import {Contributor} from '../../api';
import figmaIcon from '../../assets/icons/figma.svg';
import githubIcon from '../../assets/icons/github.svg';
import {Component as ComponentType} from '../../content/components/types';
import {block} from '../../utils';
import {getReadmeAssetsBasePath, resolveReadmeLink} from '../../utils/components';
import {ArticleNavigation} from '../ArticleNavigation/ArticleNavigation';
import {HeaderMaintainerList} from '../HeaderMaintainerList';
import {MDXRenderer} from '../MDXRenderer/MDXRenderer';
import {Section} from '../NavigationLayout/types';
import {SandboxBlock} from '../SandboxBlock';

import './Component.scss';

const b = block('component');

export type ComponentProps = {
    libId: string;
    component: ComponentType;
    readmeContent: string;
    sections: Section[];
    maintainers: Contributor[];
};

export const Component: React.FC<ComponentProps> = ({
    libId,
    component,
    readmeContent,
    sections,
    maintainers,
}) => {
    const {t} = useTranslation();
    const locale = useLocale();

    const currentSection = React.useMemo(
        () => sections.find((item) => item.id === libId),
        [libId, sections],
    );

    const currentIndex = React.useMemo(() => {
        if (!currentSection || !currentSection.subSections) {
            return null;
        }
        return currentSection.subSections.findIndex((item) => item.id === component.id);
    }, [currentSection, component.id]);

    const nextSection = React.useMemo(() => {
        if (
            !currentSection ||
            !currentSection.subSections ||
            (!currentIndex && currentIndex !== 0)
        ) {
            return null;
        }

        const nextIndex = currentIndex + 1;

        if (nextIndex >= currentSection.subSections.length) {
            return null;
        }

        const nextSubSection = currentSection.subSections[nextIndex];

        return nextSubSection.isComingSoon ? null : nextSubSection;
    }, [currentIndex, currentSection]);

    const prevSection = React.useMemo(() => {
        if (
            !currentSection ||
            !currentSection.subSections ||
            (!currentIndex && currentIndex !== 0)
        ) {
            return null;
        }

        const prevIndex = currentIndex - 1;

        if (prevIndex < 0) {
            return null;
        }

        const prevSubSection = currentSection.subSections[prevIndex];

        return prevSubSection.isComingSoon ? null : prevSubSection;
    }, [currentIndex, currentSection]);

    const contentReadmeUrl = component.content?.readmeUrl[i18nextConfig.i18n.defaultLocale as 'en'];
    const readmeAssetsBasePath = contentReadmeUrl
        ? getReadmeAssetsBasePath(contentReadmeUrl)
        : undefined;

    const rewriteLinks = React.useCallback(
        (link: string) => {
            if (!contentReadmeUrl) {
                return link;
            }
            return resolveReadmeLink(link, contentReadmeUrl, locale);
        },
        [contentReadmeUrl, locale],
    );

    return (
        <div className={b()}>
            <div className={b('header')}>
                <h1 className={b('title')}>{component.title}</h1>
                {maintainers.length > 0 || component.githubUrl || component.figmaUrl ? (
                    <div className={b('buttons')}>
                        {maintainers.length > 0 && (
                            <HeaderMaintainerList maintainers={maintainers} />
                        )}
                        {component.githubUrl ? (
                            <Button
                                key="github"
                                className={b('button')}
                                view="outlined"
                                size="l"
                                href={component.githubUrl}
                                target="_blank"
                            >
                                <Icon data={githubIcon} size={16} />
                                <span>{t('actions_github')}</span>
                            </Button>
                        ) : null}
                        {component.figmaUrl ? (
                            <Button
                                key="figma"
                                className={b('button')}
                                view="outlined"
                                size="l"
                                href={component.figmaUrl}
                                target="_blank"
                            >
                                <Icon data={figmaIcon} size={16} />
                                <span>{t('component:actions_openInFigma')}</span>
                            </Button>
                        ) : null}
                    </div>
                ) : null}
            </div>

            <div className={b('content')}>
                {component.sandbox ? (
                    <SandboxBlock
                        key={`${libId}-${component.id}-sandbox`}
                        libId={libId}
                        componentId={component.id}
                        sandboxConfig={component.sandbox.props}
                        updateOnInteraction={component.sandbox.updateOnInteraction}
                        isSupportRTL={component.isSupportRTL}
                    />
                ) : null}
                <MDXRenderer
                    key={`${libId}-${component.id}-${locale}-overview`}
                    text={readmeContent}
                    rewriteLinks={rewriteLinks}
                    absoluteImgPath={readmeAssetsBasePath}
                    withComponents
                    uikit8={libId === 'uikit'}
                />
            </div>
            <div className={b('navigation')}>
                <ArticleNavigation prevSection={prevSection} nextSection={nextSection} />
            </div>
        </div>
    );
};
