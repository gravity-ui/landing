import {ToastProps} from '@gravity-ui/uikit-v8';
import dynamic from 'next/dynamic';

import {Repos} from '../../../../types/common';
import {Component, SandboxProps} from '../../types';
import {type GetterProps, getGithubUrl, getReadmeUrl, mappingOptions} from '../../utils';

import type {SandboxProps as ToasterProxySandboxProps} from './ToasterProxy';

const getterOptions: GetterProps = {repoName: Repos.Uikit, componentName: 'Toaster'};

type SandboxPropsType = SandboxProps[keyof SandboxProps];
type ToasterSandboxProps = Record<
    keyof ToastProps | keyof ToasterProxySandboxProps,
    SandboxPropsType
>;

const sandboxProps: Partial<ToasterSandboxProps> = {
    showTitle: {type: 'switch', defaultValue: true},
    title: {
        type: 'input',
        visibleWhen: 'showTitle',
        defaultValue: 'Done with this task',
    },
    showDescription: {type: 'switch', defaultValue: true},
    content: {
        type: 'input',
        visibleWhen: 'showDescription',
        defaultValue: 'Everything is fine',
    },
    showAction: {type: 'switch', defaultValue: true},
    action: {
        type: 'input',
        visibleWhen: 'showAction',
        defaultValue: 'Okay then',
    },
    theme: {
        type: 'select',
        values: mappingOptions(['normal', 'info', 'success', 'warning', 'danger', 'utility']),
        defaultValue: 'normal',
    },
    autoHiding: {
        type: 'switch',
        defaultValue: false,
    },
    isClosable: {
        type: 'switch',
        defaultValue: false,
    },
    isMobile: {
        type: 'switch',
        defaultValue: false,
    },
};

export const config: Component = {
    id: 'toaster',
    title: 'Toaster',
    githubUrl: getGithubUrl(getterOptions),
    content: {
        readmeUrl: getReadmeUrl(getterOptions),
    },
    sandbox: {
        component: dynamic(() => import('./ToasterProxy').then((exports) => exports.ToasterProxy)),
        props: sandboxProps,
    },
};
