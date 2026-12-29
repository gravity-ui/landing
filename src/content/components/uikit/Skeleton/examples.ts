const examples = {
    animation: ['gradient', 'pulse', 'none'],
    variant: ['rect', 'circle', 'square', 'text'],
    size: ['xs', 's', 'm', 'l', 'xl'],
};

export function skeletonExample(property: keyof typeof examples) {
    const rows = examples[property].map((value) => {
        const size = property === 'size' || value === 'text' ? '' : ' size="l"';
        return `            <code>${value}</code>
            <Skeleton ${property}="${value}"${size} style={{justifySelf: 'start'}} />`;
    });

    return `<!--SANDBOX
import {Skeleton} from '@gravity-ui/uikit';

export default function Example() {
    return (
        <div style={{
            display: 'grid', gridTemplateColumns: '80px 1fr', gap: 12,
            alignItems: 'center', width: 340, maxWidth: '100%',
        }}>
${rows.join('\n')}
        </div>
    );
}
SANDBOX-->`;
}
