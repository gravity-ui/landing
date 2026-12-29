import {mappingOptions} from '../utils';

const loadingTypes = ['User', 'Block', 'Multilines', 'User + block'] as const;

export type LoadingType = (typeof loadingTypes)[number];

export const loadingTypeControl = {
    type: 'select',
    values: mappingOptions([...loadingTypes]),
    defaultValue: 'User + block',
};
