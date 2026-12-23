// Merge design guidance with the examples and API tables from the published UIKit README.
export function mergeControlGuide(
    id: string,
    readme: string,
    guide: string,
    locale: string,
): string | undefined {
    if (!['dialog', 'dropdown-menu', 'label', 'link'].includes(id)) return undefined;
    if (locale !== 'ru' && locale !== 'en') return readme;

    const ru = locale === 'ru';
    const title = (en: string, russian: string) => (ru ? russian : en);
    const sections = readme.split(/\n(?=## )/);
    const design = guide.split(/\n(?=#{1,3} )/);
    const heading = (section: string) => section.split('\n', 1)[0].replace(/^#+ /, '').trim();
    const extract = (name: string) => {
        const section = design.find((part) => heading(part) === name);
        return section?.trim().replace(/^#{1,3} /, '## ') ?? '';
    };
    const insertBefore = (anchor: string, ...content: string[]) => {
        const index = sections.findIndex((section) => heading(section) === anchor);
        sections.splice(index === -1 ? sections.length : index, 0, ...content.filter(Boolean));
    };
    if (id === 'label' || (id === 'dialog' && ru)) {
        // English imports follow the description, while Russian imports precede it.
        const intro = sections[0].trim().split(/\n\s*\n/);
        let replaced = false;
        sections[0] = intro
            .flatMap((part) => {
                if (/^(<!--|#|```)/.test(part)) return [part];
                if (replaced) return [];
                replaced = true;
                return [design[0].trim()];
            })
            .join('\n\n');
    }

    switch (id) {
        case 'dialog':
            insertBefore(
                title('Properties', 'Свойства'),
                extract(title('Content area', 'Контентная область')),
                extract(title('Sizes', 'Размеры')),
                extract(title('Buttons', 'Кнопки')),
                extract(title('In-dialog Navigation', 'Навигация внутри диалога')),
            );
            break;
        case 'dropdown-menu':
            insertBefore(
                title('Grouped items', 'Сгруппированные элементы'),
                extract(title('Usage', 'Применение')),
                extract(title('States', 'Состояния')),
                extract(title('Custom trigger icon', 'Настраиваемая иконка вызова')),
            );
            break;
        case 'label':
            insertBefore(
                title('Appearance', 'Внешний вид'),
                extract(title('When to use', 'Применение')),
                extract(title('Best practices', 'Рекомендации')),
            );
            insertBefore(
                title('Properties', 'Свойства'),
                extract(title('Modifications', 'Модификации')),
            );
            break;
        case 'link':
            insertBefore(title('Appearance', 'Внешний вид'), extract(title('States', 'Состояния')));
            break;
    }
    return sections
        .map((section) => section.trim())
        .filter(Boolean)
        .join('\n\n');
}
