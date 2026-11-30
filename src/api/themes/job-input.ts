import {validateThemeMetadata} from '@gravity-ui/themes/schema';

import {sha256, validateThemePayload} from './gallery-files';
import type {ThemeInput} from './types';

export const hashJobInput = (metadata: unknown, payload: unknown) =>
    sha256(JSON.stringify({metadata, payload}));

export function validatedJobPayload(input: ThemeInput, themeHash: string) {
    if (
        !input ||
        Object.keys(input).length !== 2 ||
        !Object.hasOwn(input, 'metadata') ||
        !Object.hasOwn(input, 'payload') ||
        hashJobInput(input.metadata, input.payload) !== themeHash
    ) {
        return null;
    }
    // The receipt binds the original JSON. A newer validator can normalize a valid color differently.
    validateThemeMetadata(input.metadata);
    return validateThemePayload(input.payload);
}
