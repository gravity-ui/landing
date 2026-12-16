import React from 'react';
import {PreviewLayout, TablePreview} from 'src/components/UISamples';

import {block} from '../../../../utils/block';
import type {ThemePreviewMode} from '../../gallery';
import {useThemeCreator} from '../../hooks';
import {exportTheme, replaceRootToCustomClassName} from '../../lib/themeCreatorExport';

const b = block('theme-submit');
const PREVIEW_SCOPE = b('sample');

function makePreviewInert(element: HTMLDivElement | null) {
    // React 18 does not forward the boolean inert prop.
    element?.setAttribute('inert', '');
}
export const ThemeCardLivePreview = ({mode}: {mode: ThemePreviewMode}) => {
    const root = React.useRef<HTMLDivElement>(null);
    React.useLayoutEffect(() => {
        const sample = root.current;
        if (!sample?.parentElement) return undefined;
        // Match the 555px crop used by the catalog renderer.
        makePreviewInert(sample);
        const observer = new ResizeObserver(([entry]) => {
            sample.style.setProperty('--preview-scale', String(entry.contentRect.width / 555));
        });
        observer.observe(sample.parentElement);
        return () => observer.disconnect();
    }, []);
    const themeState = useThemeCreator();
    const styles = React.useMemo(
        () =>
            replaceRootToCustomClassName(
                exportTheme({themeState, ignoreDefaultValues: false}),
                PREVIEW_SCOPE,
            ),
        [themeState],
    );
    return (
        <div
            className={`${PREVIEW_SCOPE} ${PREVIEW_SCOPE}_theme_${mode}`}
            ref={root}
            aria-hidden="true"
        >
            <style>{styles}</style>
            <PreviewLayout
                key={mode}
                id="table"
                title="Table"
                breadCrumbsItems={['Table']}
                initialTheme={mode}
                galleryPreview
            >
                {(props) => <TablePreview {...props} />}
            </PreviewLayout>
        </div>
    );
};
