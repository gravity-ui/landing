import dynamic from 'next/dynamic';

import {Repos} from '../../../../types/common';
import {getGithubUrl, getReadmeUrl, mappingOptions} from '../../utils';

const getterOptions = {repoName: Repos.Uikit, componentName: 'Breadcrumbs'};

export const breadcrumbsConfig = {
    id: 'breadcrumbs',
    title: 'Breadcrumbs',
    githubUrl: getGithubUrl(getterOptions),
    isSupportRTL: true,
    content: {
        readmeUrl: getReadmeUrl(getterOptions),
    },
    sandbox: {
        component: dynamic(() =>
            import('./BreadcrumbsWrapper').then((mod) => mod.BreadcrumbsWrapper),
        ),
        props: {
            separator: {type: 'select', values: mappingOptions(['/', '—', '›']), defaultValue: '/'},
            startIcon: {type: 'switch', defaultValue: false},
            endArea: {
                type: 'select',
                values: mappingOptions(['none', 'action', 'label', 'select', 'text']),
                defaultValue: 'none',
            },
            showRoot: {
                type: 'switch',
                defaultValue: false,
            },
            maxItems: {
                type: 'input',
                defaultValue: 5,
            },
        },
    },
};
