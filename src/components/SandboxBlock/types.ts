import {SandboxProps, SandboxType} from 'src/content/components';

type SandboxBlockTypes = {
    libId: string;
    componentId: string;
    sandboxConfig?: SandboxProps;
    updateOnInteraction?: SandboxType['updateOnInteraction'];
    isSupportRTL?: boolean;
};

type OptionType = {
    value: string;
    content: string;
};

export type {SandboxBlockTypes, OptionType};
