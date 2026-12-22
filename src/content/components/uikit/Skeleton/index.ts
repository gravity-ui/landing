import dynamic from 'next/dynamic';

import {Repos} from '../../../../types/common';
import {getGithubUrl, getReadmeUrl} from '../../utils';
import {loadingTypeControl} from '../loadingTypes';

const getterOptions = {repoName: Repos.Uikit, componentName: 'Skeleton'};

export const skeletonConfig = {
    id: 'skeleton',
    title: 'Skeleton',
    githubUrl: getGithubUrl(getterOptions),
    isSupportRTL: true,
    content: {
        readmeUrl: getReadmeUrl(getterOptions),
    },
    sandbox: {
        component: dynamic(() =>
            import('./SkeletonComponent').then((mod) => mod.SkeletonComponent),
        ),
        props: {type: loadingTypeControl},
    },
};
