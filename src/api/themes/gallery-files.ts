import {createHash} from 'crypto';

import {formatThemeMetadataFile, formatThemePayloadFile} from '@gravity-ui/themes/files';

import type {ThemeMetadata, ThemePayload} from '../../components/Themes/gallery/schema';

import {GALLERY_DIR, PREVIEWS_DIR} from './config';

export {
    SubmissionMetadataError,
    SubmissionValidationError,
    buildThemeMetadata,
    validateThemePayload,
} from '@gravity-ui/themes/validation';
export interface GalleryFile {
    path: string;
    content: string | Buffer;
}
export const sha256 = (value: string | Buffer) =>
    createHash('sha256')
        .update(typeof value === 'string' ? value : new Uint8Array(value))
        .digest('hex');
export function galleryPaths(id: string) {
    return [
        `${GALLERY_DIR}/${id}.meta.json`,
        `${GALLERY_DIR}/${id}.theme.json`,
        `${PREVIEWS_DIR}/${id}-light.png`,
        `${PREVIEWS_DIR}/${id}-dark.png`,
    ] as const;
}

export function buildGalleryFiles({
    metadata,
    payload,
    previews,
}: {
    metadata: ThemeMetadata;
    payload: ThemePayload;
    previews: {light: Buffer; dark: Buffer};
}) {
    const [meta, theme, light, dark] = galleryPaths(metadata.id);
    return [
        {path: meta, content: formatThemeMetadataFile(metadata)},
        {path: theme, content: formatThemePayloadFile(payload)},
        {path: light, content: previews.light},
        {path: dark, content: previews.dark},
    ];
}
