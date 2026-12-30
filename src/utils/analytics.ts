import {IS_PRODUCTION} from '../constants';

declare global {
    interface Window {
        dataLayer?: any[];
    }
}

export type AnalyticsAction =
    | 'install_copy'
    | 'theme_export'
    | 'icon_download'
    | 'github_click'
    | 'figma_open'
    | 'start_creating_view'
    | 'playground_generate_example_prompt'
    | 'playground_generate_custom_prompt'
    | 'playground_generation_completed'
    | 'playground_edit_prompt'
    | 'playground_reopen'
    | 'component_playground_generate'
    | 'component_playground_generation_completed'
    | 'component_playground_reopen'
    | 'prompt_copy'
    | 'howto_start_click'
    | 'tab_switch'
    | 'gallery_open'
    | 'gallery_all_open'
    | 'theme_apply'
    | 'theme_preset_select'
    | 'theme_import'
    | 'icon_category_select'
    | 'theme_start_scratch';

// Single analytics channel: a `cta` event goes to the dataLayer, where GTM
// routes it to GA4 (event = cta_action) and Metrika (reachGoal(cta_action)).
export const sendAnalyticsEvent = (action: AnalyticsAction, label?: string) => {
    if (typeof window === 'undefined') {
        return;
    }

    if (!IS_PRODUCTION) {
        console.info(`[Analytics] ${action}`, label ?? '');
        return;
    }

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
        event: 'cta',
        cta_action: action,
        cta_label: label ?? '',
    });
};
