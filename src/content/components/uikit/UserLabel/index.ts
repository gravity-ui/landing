import dynamic from 'next/dynamic';

import avatar from '../../../../assets/avatar-1.png';
import {Repos} from '../../../../types/common';
import type {Component} from '../../types';
import {getGithubUrl, getReadmeUrl, mappingOptions} from '../../utils';

const getterOptions = {repoName: Repos.Uikit, componentName: 'UserLabel'};

export const userLabelConfig: Component = {
    id: 'user-label',
    title: 'UserLabel',
    githubUrl: getGithubUrl(getterOptions),
    isSupportRTL: true,
    content: {
        readmeUrl: getReadmeUrl(getterOptions),
    },
    sandbox: {
        component: dynamic(() => import('./UserLabelSandbox').then((mod) => mod.UserLabelSandbox)),
        props: {
            size: {
                type: 'radioButton',
                values: mappingOptions(['xs', 's', 'm', 'l', 'xl']),
                defaultValue: 's',
            },
            state: {
                type: 'radioButton',
                values: mappingOptions(['default', 'hover']),
                defaultValue: 'default',
            },
            closable: {type: 'switch', defaultValue: false},
            view: {
                type: 'radioButton',
                values: mappingOptions(['outlined', 'clear']),
                defaultValue: 'outlined',
            },
            type: {
                type: 'radioButton',
                values: mappingOptions(['person', 'email', 'empty']),
                defaultValue: 'person',
            },
            avatar: {
                type: 'input',
                defaultValue: avatar.src,
            },
            text: {
                type: 'input',
                defaultValue: 'Charles Darwin',
            },
        },
    },
};
