export function mergeChoiceGuide(
    id: string,
    readme: string,
    guide: string,
    locale: string,
): string | undefined {
    if (!['radio', 'radio-group', 'segmented-radio-group', 'select'].includes(id)) return undefined;
    if (locale !== 'ru' && locale !== 'en') return readme;

    const t = (en: string, ru: string) => (locale === 'ru' ? ru : en);
    const split = (text: string) => text.split(/\n(?=#{2,4} )/);
    const heading = (section: string) => section.split('\n', 1)[0].replace(/^#+ /, '').trim();
    const sections = split(readme);
    const design = split(guide);
    const find = (title: string) => sections.findIndex((section) => heading(section) === title);
    const pick = (en: string, ru: string, level = '##') =>
        design
            .find((section) => heading(section) === t(en, ru))
            ?.trim()
            .replace(/^#+ /, level + ' ') ?? '';
    const usage = pick('Usage', 'Применение');
    const states = pick('States', 'Состояния');

    switch (id) {
        case 'radio': {
            const index = find(t('States', 'Состояния'));
            if (index >= 0 && states) {
                // Keep the published interactive demo below the illustrated states, after Size.
                const [original] = sections.splice(index, 1);
                const demoStart = original.indexOf('<!--SANDBOX');
                const size = find(t('Size', 'Размер'));
                sections.splice(
                    size >= 0 ? size + 1 : index,
                    0,
                    states,
                    demoStart >= 0 ? original.slice(demoStart) : '',
                );
            }
            sections.splice(1, 0, usage);
            break;
        }
        case 'radio-group':
            sections.splice(1, 0, usage);
            break;
        case 'segmented-radio-group': {
            const disabled = find(t('Disabled state', 'Отключенное состояние'));
            if (disabled >= 0 && states) sections.splice(disabled, 1);
            sections.splice(
                1,
                0,
                usage,
                pick('When not to use', 'Когда применять не стоит'),
                states,
            );
            const properties = find(t('Properties', 'Свойства'));
            if (properties >= 0) {
                // Only the option's properties belong under a subheading.
                sections[properties] = sections[properties].replace(/^### /, '## ');
            }
            sections.splice(
                properties < 0 ? sections.length : properties,
                0,
                pick('Modifications', 'Модификации'),
            );
            break;
        }
        case 'select': {
            const replace = (en: string, ru: string, level: string) => {
                const index = find(t(en, ru));
                const content = pick(en, ru, level);
                if (index >= 0 && content) sections[index] = content;
            };
            replace('The text of an option', 'Текст опции', '####');
            replace('Non-string values', 'Нестроковые значения', '###');
            const size = find(t('Size', 'Размер'));
            sections.splice(
                size >= 0 ? size + 1 : sections.length,
                0,
                states,
                pick('Types', 'Типы'),
                pick('Modifications', 'Модификации'),
                pick('Inline label', 'Внутренний лейбл (Inline label)', '###'),
                pick('Value', 'Значение', '###'),
                pick('Clear icon', 'Иконка очистки (Clear icon)', '###'),
            );
            break;
        }
    }

    return sections
        .map((section) => section.trim())
        .filter(Boolean)
        .join('\n\n');
}
