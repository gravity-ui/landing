import {Progress, type ProgressProps, type Stack} from '@gravity-ui/uikit-v8';

type ProgressComponentProps = Pick<ProgressProps, 'theme' | 'size' | 'text' | 'loading'> & {
    value: number | string;
    stack?: boolean;
    firstSegment?: boolean;
    secondSegment?: boolean;
    thirdSegment?: boolean;
};

export function ProgressComponent({
    value,
    stack,
    firstSegment,
    secondSegment,
    thirdSegment,
    ...props
}: ProgressComponentProps) {
    const total = Math.min(100, Math.max(0, Number(value) || 0));
    const segments: Stack[] = [];
    if (firstSegment)
        segments.push({value: total * 0.5, theme: props.theme, loading: props.loading});
    if (secondSegment)
        segments.push({value: total * 0.3, theme: 'warning', loading: props.loading});
    if (thirdSegment) segments.push({value: total * 0.2, theme: 'misc', loading: props.loading});

    return (
        <div style={{width: '30%'}}>
            <Progress {...props} {...(stack ? {stack: segments} : {value: total})} />
        </div>
    );
}
