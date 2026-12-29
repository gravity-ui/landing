import {ElementType} from 'react';

export type Component = {
    id: string;
    title: string;
    description?: string;
    githubUrl?: string;
    figmaUrl?: string;
    isComingSoon?: boolean;
    isSupportRTL?: boolean;
    content?: {
        readmeUrl: {
            en: string;
            ru: string;
        };
        design?: string;
    };
    sandbox?: SandboxType;
};

type OptionType = {
    value: string;
    content: string;
};

export type SandboxProps = {
    [key: string]: {
        type: string;
        defaultValue?: string | number | boolean;
        values?: OptionType[];
        visibleWhen?: string;
    };
};

export type SandboxType = {
    component: ElementType;
    props: SandboxProps;
    expandedContainer?: boolean;
    /** Controls in the order of the preview component's onUpdate arguments. */
    updateOnInteraction?: string[];
};

export type Lib = {
    id: string;
    title: string;
    primary: boolean;
    description?: string;
    components: Component[];
};
