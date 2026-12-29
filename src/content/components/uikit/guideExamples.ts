import {skeletonExample} from './Skeleton/examples';

export function addExampleGuideSections(
    id: string,
    sections: string[],
    guide: string,
    locale: string,
): void {
    const t = (en: string, ru: string) => (locale === 'ru' ? ru : en);
    const heading = (section: string) =>
        section.split('\n', 1)[0].replace(/^#+ /, '').replace(/\*\*/g, '').trim();
    const guideSections = guide.split(/\n(?=#{2,3} )/);
    const pick = (en: string, ru: string, title = t(en, ru)) =>
        guideSections
            .find((section) => heading(section) === t(en, ru))
            ?.trim()
            .replace(/^#{2,3} .+/, '## ' + title) ?? '';
    const before = (name: string, ...content: string[]) => {
        const index = sections.findIndex((section) => heading(section) === name);
        sections.splice(index === -1 ? sections.length : index, 0, ...content.filter(Boolean));
    };
    const examples = () => pick('Use cases', 'Примеры использования');
    const sizes = () => pick('Sizes', 'Размеры');
    const properties = t('Properties', 'Свойства');

    switch (id) {
        case 'card':
            before(
                t('Appearance', 'Внешний вид'),
                pick('Usage', 'Использование', t('Usage', 'Применение')),
                pick('Size', 'Размер'),
            );
            sections.push(examples());
            break;
        case 'clipboard-button':
            before(t('Tooltip', 'Тултип'), pick('States', 'Состояния'), sizes(), examples());
            break;
        case 'hotkey':
            sections.push(examples());
            break;
        case 'loader':
            before(t('Size', 'Размер'), pick('Application', 'Применение'));
            before(properties, pick('Examples of applications', 'Примеры применения'));
            break;
        case 'progress':
            sections.splice(1, 0, pick('When to use', 'Применение'));
            before(properties, pick('Display', 'Отображение'), examples());
            break;
        case 'skeleton': {
            const demos = [
                [t('Animation', 'Анимация'), 'animation'],
                [t('Variant', 'Вариант'), 'variant'],
                [t('Size', 'Размер'), 'size'],
            ] as const;
            for (const [name, property] of demos) {
                const index = sections.findIndex((section) => heading(section) === name);
                if (index < 0) continue;
                const section =
                    property === 'size'
                        ? sections[index].replace(/^\|.*\n(?:\|.*\n)*/m, '')
                        : sections[index];
                sections.splice(index, 1, section.trim(), skeletonExample(property));
            }
            before(properties, examples(), pick('Recommendations', 'Рекомендации'));
            break;
        }
        case 'spin':
            before(t('Size', 'Размер'), pick('Application', 'Применение'));
            break;
        case 'pagination':
            before(
                t('Custom component', 'Кастомный компонент'),
                pick('When to use', 'Применение'),
                sizes(),
                pick('States', 'Состояния'),
                pick('Modifications', 'Модификации'),
            );
            break;
    }
}
