import {Checkbox, CheckboxProps} from '@gravity-ui/uikit-v8';

export function CheckboxComponent({
    showContent,
    content,
    ...props
}: CheckboxProps & {showContent: boolean}) {
    return (
        <Checkbox
            {...props}
            aria-label={showContent && content ? undefined : 'Checkbox'}
            content={showContent ? content : undefined}
        />
    );
}
