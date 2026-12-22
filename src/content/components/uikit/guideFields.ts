import {tabsDescriptions, tabsExamples, tabsText} from './Tabs/readmeRu';
import {fieldExamples, fieldProperties, fieldText} from './TextInput/readmeRu';

function translateTableRow(line: string, tabs: boolean) {
    const cells = line.split('|');
    if (cells.length < 3) return line;
    const name = cells[1].trim();
    if (name === 'Name') {
        return cells.length >= 5
            ? '| Название | Описание | Тип | По умолчанию |'
            : '| Название | Описание |';
    }
    const key = name.replace(/^`--g-text-(?:input|area)-(.+)`$/, '$1');
    const description = tabs ? tabsDescriptions[cells[2].trim()] : fieldProperties[key];
    if (!description) return line;
    cells[2] = ' ' + description + ' ';
    return cells.join('|');
}

// The published Russian READMEs fall back to English. Keep the upstream demos,
// prop names, types and defaults, and pass through new entries as they arrive.
function translateReadme(readme: string, tabs: boolean) {
    const text = tabs ? tabsText : fieldText;
    const examples = tabs ? tabsExamples : fieldExamples;
    const markdown = readme
        .split('\n')
        .map((line) => {
            if (line.startsWith('|')) return translateTableRow(line, tabs);
            if (line === '## Properties') return '## Свойства';
            if (line === '### Properties') return '### Свойства';
            return text[line] ?? line;
        })
        .join('\n')
        .replace(
            /Migrating from the legacy `Tabs`\? See the \[migration guide\]/,
            'Переходите с прежнего компонента `Tabs`? См. [руководство по миграции]',
        );
    return markdown.replace(/<!--(?:SANDBOX|LANDING_BLOCK)\b[\s\S]*?-->/g, (block) => {
        let localized = block;
        for (const [original, translated] of Object.entries(examples)) {
            localized = localized.replaceAll(original, translated);
        }
        return localized;
    });
}

function endContentGuide(guide: string) {
    const parts = guide.split(/\n(?=\*\*\d+\. |## )/);
    return parts
        .filter((part) =>
            /^\*\*\d+\. (Inline buttons|Встроенные кнопки|Additional content|Произвольный контент|Units of measurement|Единицы измерения)/.test(
                part,
            ),
        )
        .map((part) => part.trim().replace(/^\*\*\d+\. /, '**'))
        .join('\n\n');
}

export function mergeFieldGuide(
    id: string,
    readme: string,
    guide: string,
    locale: string,
): string | undefined {
    if (!['tabs', 'text-area', 'text-input'].includes(id)) return undefined;
    if (locale !== 'ru' && locale !== 'en') return readme;

    const ru = locale === 'ru';
    const tabs = id === 'tabs';
    const hasRussianReadme = ru && /^## Свойства$/m.test(readme);
    const source = ru && !hasRussianReadme ? translateReadme(readme, tabs) : readme;
    const sections = guide.split(/\n(?=## )/);
    const states = sections
        .find((part) => part.startsWith(ru ? '## Состояния' : '## States'))
        ?.trim();
    if (tabs) {
        const description = sections[0].split('\n\n').slice(0, 2).join('\n\n');
        const withGuide = source
            .replace(/^(?:Tabs components |Вкладки позволяют ).*$/m, description)
            .replace(
                /^### (?:States|Состояния)\n\n(?:Tab item has disabled flag\.|Чтобы запретить выбор вкладки, .*)$/m,
                (original) => (states ? states.replace(/^## /, '### ') : original),
            );
        if (withGuide.includes('<Tab value="inactive">')) return withGuide;
        return withGuide.replace(
            /^( +)<Tab value="second" disabled>/m,
            '$1<Tab value="inactive">' + (ru ? 'Другая вкладка' : 'Another tab') + '</Tab>\n$&',
        );
    }

    let result = source
        .replace(
            /^`?Text(?:Area|Input)`? (?:allow users |— поле для ввода ).*$/m,
            sections[0].trim(),
        )
        .replace(/^## (?:States|Состояния)$/m, states || (ru ? '## Состояния' : '## States'));
    if (id === 'text-input') {
        const usage = (
            sections.find((section) => /^## \*\*(Application|Применение)\*\*/.test(section)) ?? ''
        )
            .split('✅')[0]
            .trim()
            .replace(/^## .+/, ru ? '## Применение' : '## Usage')
            .replace('/design/guides/text-area', '/components/uikit/text-area');
        result = result
            .replace(/^## (?:Appearance|Внешний вид)$/m, usage + '\n\n$&')
            .replace(/^## (?:Properties|Свойства)$/m, endContentGuide(guide) + '\n\n$&');
    }
    return result;
}
