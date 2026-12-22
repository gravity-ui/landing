import {Select, SelectProps} from '@gravity-ui/uikit-v8';
import {useRouter} from 'next/router';
import React from 'react';

type SelectComponentProps = SelectProps & {
    state:
        | 'Suggest'
        | 'Default'
        | 'Hover'
        | 'Disabled'
        | 'Active'
        | 'Error inline'
        | 'Error outline';
    showLabel: boolean;
};

export const SelectComponent = ({state, showLabel, label, ...props}: SelectComponentProps) => {
    const ru = useRouter().query.lang === 'ru';
    const invalid = state === 'Error inline' || state === 'Error outline';
    const [selection, setSelection] = React.useState<string[]>();
    const values = selection ?? (state === 'Suggest' ? [] : ['val_1', 'val_2']);
    const error = ru ? 'Выберите другое значение' : 'Select a different value';
    const valueLabel = ru ? 'Значение' : 'Value';
    const inlineLabel = showLabel ? label?.trim().replace(/:+$/, '').trimEnd() : undefined;

    return (
        <>
            <style>{`
            .select-preview-hover::before {
                background-color: var(--g-color-base-simple-hover);
            }
            .select-preview-hover.g-select-control__button_view_normal::before {
                border-color: var(--g-color-line-generic-hover);
            }
        `}</style>
            <Select
                {...props}
                key={state === 'Active' ? 'open' : 'closed'}
                label={inlineLabel ? `${inlineLabel}:` : undefined}
                aria-label={inlineLabel ? undefined : valueLabel}
                value={props.multiple ? values : values.slice(0, 1)}
                onUpdate={setSelection}
                defaultOpen={state === 'Active'}
                disabled={state === 'Disabled'}
                controlClassName={state === 'Hover' ? 'select-preview-hover' : undefined}
                validationState={invalid ? 'invalid' : undefined}
                errorPlacement={state === 'Error inline' ? 'inside' : 'outside'}
                errorMessage={invalid ? error : undefined}
            >
                {[1, 2, 3, 4].map((number) => (
                    <Select.Option key={number} value={`val_${number}`}>
                        {`${valueLabel} ${number}`}
                    </Select.Option>
                ))}
            </Select>
        </>
    );
};
