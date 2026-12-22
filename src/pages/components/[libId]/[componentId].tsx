import {BREAKPOINTS} from '@gravity-ui/page-constructor';
import {GetServerSideProps} from 'next';
import {useTranslation} from 'next-i18next';
import React from 'react';
import {Section} from 'src/components/NavigationLayout/types';
import {useWindowBreakpoint} from 'src/hooks/useWindowBreakpoint';

import i18nextConfig from '../../../../next-i18next.config';
import {type LibWithFullData} from '../../../api';
import {ServerApi} from '../../../api/server';
import {Component} from '../../../components/Component/Component';
import {ComponentsLayout} from '../../../components/ComponentsLayout/ComponentsLayout';
import {Layout} from '../../../components/Layout/Layout';
import {libs} from '../../../content/components';
import {
    addGuideToReadme,
    getComponentGuide,
} from '../../../content/components/uikit/componentGuide';
import {ruSearchAliases} from '../../../content/components/uikit/searchAliases';
import {useLocale} from '../../../hooks/useLocale';
import {getMaintainers} from '../../../utils';
import {getCanonicalUrlForLocale} from '../../../utils/canonical';
import {getLibComponents} from '../../../utils/components';
import {getI18nProps} from '../../../utils/i18next';
import {getComponentMeta} from '../../../utils/meta';
import {getBreadcrumbJsonLd, getTechArticleJsonLd} from '../../../utils/structuredData';

export const getServerSideProps: GetServerSideProps = async (ctx) => {
    const components = getLibComponents(ctx.params?.libId as string);
    const component = components.find((item) => item.id === ctx.params?.componentId);

    if (!component) {
        return {
            notFound: true,
        };
    }

    if (!component.content?.readmeUrl) {
        throw new Error(
            `Component "${ctx.params?.componentId}" in library "${ctx.params?.libId}" doesn't have url for readme file`,
        );
    }

    const locale = ctx.locale ?? i18nextConfig.i18n.defaultLocale;

    const libId = ctx.params?.libId as string;

    const libPromise = ServerApi.instance.fetchLibByIdWithCache(libId);
    const i18nPropsPromise = getI18nProps(ctx, ['component', 'libraries-info', 'component-meta']);
    const readmePromise = ServerApi.instance.fetchComponentReadmeWithCache({
        readmeUrl: component.content.readmeUrl,
        componentId: component.id,
        libId,
        locale,
    });

    const [lib, i18nProps, readmeContent, designGuide] = await Promise.all([
        libPromise,
        i18nPropsPromise,
        readmePromise,
        libId === 'uikit' ? getComponentGuide(component.id, locale) : null,
    ]);

    return {
        props: {
            lib,
            componentId: ctx.params?.componentId,
            readmeContent: designGuide
                ? addGuideToReadme(component.id, readmeContent, designGuide, locale)
                : [readmeContent, component.content.design].filter(Boolean).join('\n\n'),
            ...i18nProps,
        },
    };
};

export const ComponentPage = ({
    lib,
    componentId,
    readmeContent,
}: {
    lib: LibWithFullData;
    componentId: string;
    readmeContent: string;
}) => {
    const {t} = useTranslation();
    const locale = useLocale();
    const componentsLib = libs.find((item) => item.id === lib.config.id);
    const component = componentsLib?.components.find((item) => item.id === componentId);

    const windowBreakpoint = useWindowBreakpoint();
    const isMobile = windowBreakpoint < BREAKPOINTS.lg;

    if (!lib || !component) {
        return null;
    }

    // Generate meta description using translation function
    const componentMeta = getComponentMeta({
        libId: lib.config.id,
        libTitle: lib.config.title,
        componentId: component.id,
        componentTitle: component.title,
        t,
    });

    const maintainers = getMaintainers(lib, `/src/components/${component.title}`);

    const componentPath = `/components/${lib.config.id}/${component.id}`;
    const componentUrl = getCanonicalUrlForLocale(locale, componentPath);

    const structuredData = [
        getBreadcrumbJsonLd([
            {name: t('menu_components'), url: getCanonicalUrlForLocale(locale, '/components')},
            {
                name: lib.config.title,
                url: getCanonicalUrlForLocale(locale, `/components/${lib.config.id}`),
            },
            {name: component.title, url: componentUrl},
        ]),
        getTechArticleJsonLd({
            headline: `${lib.config.title} – ${component.title}`,
            description: componentMeta.description,
            url: componentUrl,
            locale,
        }),
    ];

    const sections = React.useMemo<Section[]>(() => {
        return libs.map(({id, title, components}) => {
            return {
                id: id,
                title: title,
                // url: `/components/${lib.id}`, // "Overview" link
                subSections: components.map((componentConfig) => ({
                    id: componentConfig.id,
                    title: componentConfig.title,
                    searchAliases:
                        id === 'uikit' && locale === 'ru'
                            ? ruSearchAliases[componentConfig.id]
                            : undefined,
                    url:
                        componentConfig.isComingSoon === true
                            ? '#'
                            : `/components/${id}/${componentConfig.id}`,
                    isComingSoon: componentConfig.isComingSoon,
                })),
            };
        });
    }, [locale]);

    return (
        <Layout
            title={`${lib.config.title} – ${component.title}`}
            hideFooter
            noScroll={!isMobile}
            meta={componentMeta}
            jsonLd={structuredData}
        >
            <ComponentsLayout libId={lib.config.id} componentId={componentId} sections={sections}>
                <Component
                    libId={lib.config.id}
                    component={component}
                    readmeContent={readmeContent}
                    sections={sections}
                    maintainers={maintainers}
                />
            </ComponentsLayout>
        </Layout>
    );
};

export default ComponentPage;
