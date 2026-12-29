import avatar from '../../../assets/avatar-1.png';

export function mergeNotificationGuide(
    id: string,
    readme: string,
    guide: string,
    locale: string,
): string | undefined {
    if (!['toaster', 'tooltip', 'user', 'user-label'].includes(id)) return undefined;
    if (locale !== 'ru' && locale !== 'en') return readme;

    const design = guide.split(/\n(?=#{1,3} )/);
    const section = (en: string, ru: string) => {
        const title = locale === 'ru' ? ru : en;
        const part = design.find((item) => item.split('\n', 1)[0].replace(/^#+ /, '') === title);
        return part?.trim().replace(/^#+ /, '## ') ?? '';
    };
    const sections = readme.split(/\n(?=#{2,3} )/);
    const beforeProperties = (...content: string[]) => {
        const index = sections.findIndex((part) =>
            /^#{2,3} (Properties|Свойства|CSS API|API CSS)\s*$/m.test(part),
        );
        sections.splice(index < 0 ? sections.length : index, 0, ...content);
    };

    switch (id) {
        case 'toaster': {
            sections[0] = design[0];
            const usage = sections.findIndex((part) =>
                /^## (Using|Использование) Toaster$/m.test(part),
            );
            sections.splice(
                usage < 0 ? sections.length : usage + 1,
                0,
                section('Main types', 'Основные типы'),
                section('Modifications', 'Модификации'),
            );
            break;
        }
        case 'tooltip':
            sections[0] = design[0];
            beforeProperties(
                section('Content inside', 'Контент внутри'),
                section('Timing', 'Тайминг'),
            );
            break;
        case 'user':
            beforeProperties(section('Modifications', 'Модификации'));
            break;
        case 'user-label':
            beforeProperties(section('Types', 'Типы'));
            break;
    }

    const merged = sections
        .map((part) => part.trim())
        .filter(Boolean)
        .join('\n\n');

    if (id !== 'user-label') return merged;

    // The Russian README still passes children, while UIKit 8 renders the text prop.
    return merged
        .replace(/^# UserLabel\s+/, '')
        .replace(
            /<UserLabel\b([^<]*?)>\s*([^<>\n]+?)\s*<\/UserLabel>/g,
            '<UserLabel$1 text="$2" />',
        )
        .replace(/^\| children\s+\|/m, '| text |')
        .replace(/avatar="https:\/\/upload\.wikimedia\.org\/[^"]+"/g, `avatar="${avatar.src}"`);
}
