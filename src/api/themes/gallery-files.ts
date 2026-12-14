import {formatThemeMetadataFile, formatThemePayloadFile} from '@gravity-ui/themes/files';

import {GALLERY_DIR} from './config';
import type {ThemeInput} from './types';

export function buildGalleryFiles({metadata, payload}: ThemeInput) {
    return [
        {
            path: `${GALLERY_DIR}/${metadata.id}.meta.json`,
            content: formatThemeMetadataFile(metadata),
        },
        {
            path: `${GALLERY_DIR}/${metadata.id}.theme.json`,
            content: formatThemePayloadFile(payload),
        },
    ];
}
