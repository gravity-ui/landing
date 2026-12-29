import dynamic from 'next/dynamic';

import {Repos} from '../../../../types/common';
import {getGithubUrl, getReadmeUrl, mappingOptions} from '../../utils';

const getterOptions = {repoName: Repos.Uikit, componentName: 'Alert'};

export const alertConfig = {
    id: 'alert',
    title: 'Alert',
    githubUrl: getGithubUrl(getterOptions),
    isSupportRTL: true,
    content: {
        readmeUrl: getReadmeUrl(getterOptions),
    },
    sandbox: {
        component: dynamic(() => import('./AlertComponent').then((mod) => mod.AlertComponent)),
        props: {
            size: {type: 'radioButton', values: mappingOptions(['s', 'm', 'l']), defaultValue: 'm'},
            layout: {
                type: 'radioButton',
                values: mappingOptions(['vertical', 'horizontal']),
                defaultValue: 'vertical',
            },
            closable: {type: 'switch', defaultValue: true},
            theme: {
                type: 'select',
                values: mappingOptions([
                    'normal',
                    'info',
                    'success',
                    'warning',
                    'danger',
                    'utility',
                ]),
                defaultValue: 'normal',
            },
            view: {
                type: 'select',
                values: mappingOptions(['filled', 'outlined']),
                defaultValue: 'filled',
            },
            corners: {
                type: 'radioButton',
                values: mappingOptions(['rounded', 'square']),
                defaultValue: 'rounded',
            },
            showTitle: {type: 'switch', defaultValue: true},
            title: {type: 'input', visibleWhen: 'showTitle', defaultValue: 'Alert title'},
            message: {type: 'input', defaultValue: 'Alert message'},
        },
    },
};
