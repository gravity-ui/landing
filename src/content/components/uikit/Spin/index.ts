import dynamic from 'next/dynamic';

import {Repos} from '../../../../types/common';
import {getGithubUrl, getReadmeUrl, mappingOptions} from '../../utils';
import {loadingTypeControl} from '../loadingTypes';

const getterOptions = {repoName: Repos.Uikit, componentName: 'Spin'};

export const spinConfig = {
    id: 'spin',
    title: 'Spin',
    githubUrl: getGithubUrl(getterOptions),
    content: {
        readmeUrl: getReadmeUrl(getterOptions),
    },
    sandbox: {
        component: dynamic(() => import('./SpinComponent').then((mod) => mod.SpinComponent)),
        props: {
            type: loadingTypeControl,
            size: {
                type: 'radioButton',
                values: mappingOptions(['xs', 's', 'm', 'l', 'xl']),
                defaultValue: 'm',
            },
        },
    },
};
