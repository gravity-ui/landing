import dynamic from 'next/dynamic';

import {Repos} from '../../../../types/common';
import {getGithubUrl, getReadmeUrl, mappingOptions} from '../../utils';

const getterOptions = {repoName: Repos.Uikit, componentName: 'Label'};

export const labelConfig = {
    id: 'label',
    title: 'Label',
    githubUrl: getGithubUrl(getterOptions),
    isSupportRTL: true,
    content: {
        readmeUrl: getReadmeUrl(getterOptions),
    },
    sandbox: {
        component: dynamic(() => import('./LabelComponent').then((mod) => mod.LabelComponent)),
        props: {
            theme: {
                type: 'select',
                values: mappingOptions([
                    'normal',
                    'info',
                    'success',
                    'warning',
                    'danger',
                    'utility',
                    'unknown',
                    'clear',
                ]),
                defaultValue: 'normal',
            },
            type: {
                type: 'radioButton',
                values: mappingOptions(['default', 'close', 'copy', 'info']),
                defaultValue: 'default',
            },
            size: {
                type: 'radioButton',
                values: mappingOptions(['2xs', 'xs', 's', 'm']),
                defaultValue: 's',
            },
            iconOnly: {type: 'switch', defaultValue: false},
            disabled: {
                type: 'switch',
                defaultValue: false,
            },
            interactive: {
                type: 'switch',
                defaultValue: false,
            },
            value: {
                type: 'input',
            },
            copyText: {
                type: 'input',
                defaultValue: 'Text to copy',
            },
            children: {
                type: 'input',
                defaultValue: 'Label',
            },
        },
    },
};
