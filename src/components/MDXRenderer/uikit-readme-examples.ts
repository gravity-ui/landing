import listDemos from '../../content/components/uikit/List/readme-examples.md';
import listItemViewDemos from '../../content/components/uikit/ListItemView/readme-examples.md';

const listExamples = new Map(
    Array.from(
        (listDemos + '\n' + listItemViewDemos).matchAll(/^## (\w+)\s*\n```tsx\n([\s\S]*?)^```$/gm),
        ([, name, code]) => [name, code.trim()] as const,
    ),
);

export function prepareUIKitReadme(readme: string) {
    const markdown = readme.replace(/<br\s*>/gi, '<br />');
    const exampleTag = /^<(List\w+) *\/>$/gm;
    if (!Array.from(markdown.matchAll(exampleTag)).some(([, name]) => listExamples.has(name))) {
        return markdown;
    }

    const codeLabel = /^## .*[А-Яа-я]/m.test(markdown) ? 'Код' : 'Code';
    return markdown
        .split(/\n(?=#{1,3} )/)
        .map((section) => {
            const hasExample = Array.from(section.matchAll(exampleTag)).some(([, name]) =>
                listExamples.has(name),
            );
            // A live example already has an editable source panel. Keep snippets without a demo accessible.
            const content = section.replace(/^```(?:tsx|jsx)\n[\s\S]*?^```$/gm, (code) =>
                hasExample
                    ? ''
                    : `<details>\n<summary>${codeLabel}</summary>\n\n${code}\n\n</details>`,
            );
            return content.replace(exampleTag, (_tag, name: string) => {
                const code = listExamples.get(name);
                // New UIKit demos may ship before their playground is available here.
                return code ? `<Sandbox code={${JSON.stringify(code)}} />` : '';
            });
        })
        .join('\n');
}
