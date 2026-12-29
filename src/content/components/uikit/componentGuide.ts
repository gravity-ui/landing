import {mergeChoiceGuide} from './guideChoices';
import {mergeControlGuide} from './guideControls';
import {addExampleGuideSections} from './guideExamples';
import {mergeFieldGuide} from './guideFields';
import {mergeNotificationGuide} from './guideNotifications';

const guideFiles: Record<string, string> = {
    'action-tooltip': 'ActionTooltip',
    alert: 'Alert',
    breadcrumbs: 'Breadcrumbs',
    button: 'Button',
    card: 'Card',
    checkbox: 'Checkbox',
    'clipboard-button': 'ClipboardButton',
    dialog: 'Dialog',
    'dropdown-menu': 'DropdownMenu',
    hotkey: 'Hotkey',
    label: 'Label',
    link: 'Links',
    list: 'ListItem',
    loader: 'Loader',
    pagination: 'Pagination',
    progress: 'Progress',
    radio: 'Radio',
    'radio-group': 'RadioGroup',
    'segmented-radio-group': 'SegmentedRadioGroup',
    select: 'Select',
    skeleton: 'Skeleton',
    spin: 'Spin',
    tabs: 'Tabs',
    'text-area': 'TextArea',
    'text-input': 'TextInput',
    toaster: 'Toaster',
    tooltip: 'Tooltip',
    user: 'User',
    'user-label': 'UserLabel',
};

// Called from getServerSideProps so only the requested translation reaches the browser.
export async function getComponentGuide(
    componentId: string,
    locale: string,
): Promise<string | null> {
    const file = guideFiles[componentId];
    if (!file) return null;
    const guide = await import(`../../design/guides/content/${locale}/${file}.mdx`);
    return guide.default;
}

const actionTooltipHeadings: Record<string, {guidelines: string; properties: string}> = {
    en: {guidelines: 'Design guidelines', properties: 'Properties'},
    ru: {guidelines: 'Рекомендации по дизайну', properties: 'Свойства'},
    de: {guidelines: 'Designrichtlinien', properties: 'Eigenschaften'},
    es: {guidelines: 'Pautas de diseño', properties: 'Propiedades'},
    fr: {guidelines: 'Recommandations de conception', properties: 'Propriétés'},
    ja: {guidelines: 'デザインガイドライン', properties: 'プロパティ'},
    ko: {guidelines: '디자인 가이드라인', properties: '속성'},
    pt: {guidelines: 'Diretrizes de design', properties: 'Propriedades'},
    zh: {guidelines: '设计指南', properties: '属性'},
};

function normalizeReadme(id: string, readme: string) {
    if (id === 'toaster') {
        // ToastAction starts on line 12 in UIKit 8.2.
        return readme.replace('(./types.ts#L9)', '(./types.ts#L12)');
    }
    if (id !== 'checkbox') return readme;
    // UIKit 8.2 shows xl in the examples but omits it from the size row.
    return readme.replace(/^(\|\s*size\s*\|[^|\n]*\|\s*`m` `l`)(?=\s*\|)/m, '$1 `xl`');
}

// Readme examples and API tables come from the published UIKit version. Insert the
// editorial sections at their corresponding headings without copying those examples.
export function addGuideToReadme(id: string, source: string, guide: string, locale: string) {
    const readme = normalizeReadme(id, source);
    if (id !== 'action-tooltip' && !['ru', 'en'].includes(locale)) {
        return [readme, guide].join('\n\n');
    }
    const merged =
        mergeChoiceGuide(id, readme, guide, locale) ??
        mergeControlGuide(id, readme, guide, locale) ??
        mergeFieldGuide(id, readme, guide, locale) ??
        mergeNotificationGuide(id, readme, guide, locale);
    if (merged !== undefined) return merged;
    const localize = (en: string, ru: string) => (locale === 'ru' ? ru : en);
    const sections = readme.split(/\n(?=#{2,3} )/);
    const guideSections = guide.split(/\n(?=#{2,3} )/);
    const heading = (section: string) => section.split('\n', 1)[0].replace(/^#+ /, '').trim();
    const fromGuide = (name: string) =>
        guideSections.find((section) => heading(section) === name)?.trim() ?? '';
    const insertBefore = (name: string, content: string) => {
        const index = sections.findIndex((section) => heading(section) === name);
        if (content) sections.splice(index < 0 ? sections.length : index, 0, content);
    };
    const replaceSection = (name: string, content: string) => {
        const index = sections.findIndex((section) => heading(section) === name);
        if (index >= 0 && content) sections[index] = content;
    };
    const usageTitle = localize('Usage', 'Применение');
    const description = guideSections[0].trim().split('\n\n')[0];
    if (['action-tooltip', 'alert', 'button', 'card', 'checkbox'].includes(id)) {
        // Preserve the GitHub-only title and any fenced import example in the introduction.
        const intro = sections[0].split(/\n\s*\n/);
        const descriptionIndex = intro.findIndex(
            (block) =>
                block &&
                !block.startsWith('<!--') &&
                !block.startsWith('#') &&
                !block.startsWith('```'),
        );
        if (id === 'card' && locale === 'ru') {
            replaceSection('Описание', '## Описание\n\n' + description);
        } else if (descriptionIndex >= 0) {
            intro[descriptionIndex] = description;
        } else {
            intro.push(description);
        }
        sections[0] = intro.join('\n\n');
    }
    switch (id) {
        case 'action-tooltip': {
            const {guidelines, properties} = actionTooltipHeadings[locale];
            const title = `<h2 id="design-guidelines"><a className="anchor-link" aria-hidden="true" tabIndex={-1} href="#design-guidelines">§</a>${guidelines}</h2>`;
            const body = guideSections.slice(1).join('\n').replace(/^##/gm, '###');
            // A localized README can fall back to the published English version.
            const hasLocalProperties = sections.some((section) => heading(section) === properties);
            insertBefore(hasLocalProperties ? properties : 'Properties', title + '\n\n' + body);
            break;
        }
        case 'alert':
            sections.splice(
                1,
                0,
                fromGuide(localize('When to use', 'Когда использовать')).replace(
                    /^## .+/,
                    '## ' + usageTitle,
                ),
            );
            insertBefore(
                localize('Alert message', 'Сообщение алерта'),
                fromGuide(localize('Icon', 'Иконка')).replace(/^### /, '## '),
            );
            break;
        case 'breadcrumbs':
            insertBefore(
                localize('Example', 'Пример'),
                fromGuide(localize('When to use', 'Применение')),
            );
            replaceSection(
                localize('End content', 'Пользовательский контент после последней крошки'),
                fromGuide(localize('Modifications', 'Модификации')),
            );
            break;
        case 'button':
            replaceSection(
                localize('Icons', 'Иконки'),
                fromGuide(localize('Modifications', 'Модификации')),
            );
            break;
        case 'list': {
            const basicUsage = sections.find((section) =>
                /^(basic usage|базовое использование)$/i.test(heading(section)),
            );
            insertBefore(basicUsage ? heading(basicUsage) : '', fromGuide(usageTitle));
            break;
        }
        case 'checkbox': {
            const usage = fromGuide(localize('Use cases', 'Примеры использования'));
            sections.splice(1, 0, usage.replace(/^## .+/, '## ' + usageTitle));
            const recommendations = guideSections.findIndex(
                (section) => heading(section) === localize('Recommendations', 'Рекомендации'),
            );
            if (recommendations >= 0)
                insertBefore(
                    localize('Properties', 'Свойства'),
                    guideSections.slice(recommendations).join('\n'),
                );
            break;
        }
    }
    addExampleGuideSections(id, sections, guide, locale);
    return sections.map((section) => section.trim()).join('\n\n');
}
