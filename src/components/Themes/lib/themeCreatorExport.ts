import {generateCSS} from '@gravity-ui/themes/css';
import {SubmissionValidationError, normalizeThemePayload} from '@gravity-ui/themes/validation';
import {DEFAULT_THEME, generateJSON, isThemizedValueWithReference} from '@gravity-ui/uikit-themer';
import type {JsonTheme} from '@gravity-ui/uikit-themer';
import chroma from 'chroma-js';
import {compressToEncodedURIComponent} from 'lz-string';

import {createFontImportsForExport} from './themeCreatorUtils';
import type {ThemeCreatorState} from './types';

export const FIGMA_GRAVITY_THEMER_LINK =
    'https://www.figma.com/community/plugin/1517138252177518072/gravity-themer';
const UIKIT_STORYBOOK_LINK = 'https://preview.gravity-ui.com/uikit/';
const STORYBOOK_THEME_HASH_PARAM = 'theme';

export const APPLY_THEME_TEMPLATE = {
    en: `
        Create styles.css file with the styles created in the Themer (from the section below) and import it after the default UIKit styles.
        
        // Import default UIKit styles
        import '@gravity-ui/uikit/styles/styles.css';

        // Styles from the Themer
        import './styles.css';

        Import the resulting styles into Figma using the`,
    ru: `
        Создайте файл styles.css со стилями, созданными в Темизаторе (из секции ниже), и импортируйте его после стилей UIKit по умолчанию.

        // Импорт стилей UIKit по умолчанию
        import '@gravity-ui/uikit/styles/styles.css';

        // Стили из Темизатора
        import './styles.css';

        Импортируйте получившиеся стили в Figma при помощи`,
};

export type ExportFormat = 'css' | 'json';

type ExportThemeParams = {
    themeState: ThemeCreatorState;
    format?: ExportFormat;
    ignoreDefaultValues?: boolean;
    forPreview?: boolean;
    customRootClassName?: string;
};

function refreshReferencedColorLiterals(json: JsonTheme) {
    let resolved: JsonTheme;
    try {
        resolved = normalizeThemePayload(json);
    } catch (error) {
        // Drafts with unresolved references must remain editable and exportable.
        if (error instanceof SubmissionValidationError) {
            return;
        }
        throw error;
    }

    for (const [key, entry] of Object.entries(json)) {
        const current = resolved[key];
        if (!isThemizedValueWithReference(entry) || !isThemizedValueWithReference(current)) {
            continue;
        }
        for (const mode of ['light', 'dark'] as const) {
            const leaf = entry[mode];
            const target = current[mode];
            // Keep conflicting references stored in the value visible to submission validation.
            if (
                leaf.ref &&
                target.ref &&
                chroma.valid(leaf.value) &&
                (leaf.value !== target.value || leaf.ref !== target.ref)
            ) {
                entry[mode] = {...leaf, value: target.value, ref: target.ref};
            }
        }
    }
}

export function exportTheme({
    themeState,
    format = 'css',
    ignoreDefaultValues = true,
    forPreview = true,
    customRootClassName,
}: ExportThemeParams) {
    if (format === 'json') {
        const json = generateJSON({
            theme: themeState.gravityTheme,
            ignoreDefaultValues,
            forPreview,
            libraries: ['illustrations'],
        });
        refreshReferencedColorLiterals(json);
        return JSON.stringify(json, null, 2);
    }

    let css = generateCSS({
        theme: themeState.gravityTheme,
        ignoreDefaultValues,
        forPreview,
        libraries: ['illustrations'],
    });

    if (customRootClassName) {
        css = replaceRootToCustomClassName(css, customRootClassName);
    }

    const fontImports = createFontImportsForExport(themeState.typography.fontFamilies);

    return `${fontImports}\n\n${css}`;
}

type ExportThemeForDialogParams = Pick<ExportThemeParams, 'themeState' | 'format'>;

export function exportThemeForDialog({themeState, format = 'css'}: ExportThemeForDialogParams) {
    return exportTheme({
        themeState,
        format,
        forPreview: false,
    });
}

export function createStorybookThemeLink(themeState: ThemeCreatorState) {
    const theme = generateJSON({theme: themeState.gravityTheme, libraries: ['illustrations']});
    const defaultTheme = generateJSON({theme: DEFAULT_THEME, libraries: ['illustrations']});
    const themeDiff = Object.fromEntries(
        Object.entries(theme).filter(
            ([variable, value]) => JSON.stringify(value) !== JSON.stringify(defaultTheme[variable]),
        ),
    ) as JsonTheme;
    const url = new URL(UIKIT_STORYBOOK_LINK);

    const hashParams = new URLSearchParams();

    hashParams.set(
        STORYBOOK_THEME_HASH_PARAM,
        compressToEncodedURIComponent(JSON.stringify(themeDiff)),
    );
    url.hash = hashParams.toString();

    return url.toString();
}

export function replaceRootToCustomClassName(fullStyles: string, customRootClassName: string) {
    return fullStyles
        .replace('.g-root {', `.g-root.${customRootClassName}, .${customRootClassName} .g-root {`)
        .replace(
            '.g-root_theme_dark {',
            `.g-root_theme_dark.${customRootClassName}_theme_dark, .${customRootClassName}_theme_dark .g-root_theme_dark {`,
        )
        .replace(
            '.g-root_theme_light {',
            `.g-root_theme_light.${customRootClassName}_theme_light, .${customRootClassName}_theme_light .g-root_theme_light {`,
        );
}
