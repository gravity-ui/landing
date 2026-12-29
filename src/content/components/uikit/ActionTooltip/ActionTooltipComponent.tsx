import {ActionTooltip, Button} from '@gravity-ui/uikit-v8';
import type {ActionTooltipProps} from '@gravity-ui/uikit-v8';
import React from 'react';

type ActionTooltipComponentProps = Pick<
    ActionTooltipProps,
    'title' | 'description' | 'hotkey' | 'disabled' | 'placement'
> & {
    trigger: 'focus' | 'hover' | 'always';
    showTitle: boolean;
    showHotkey: boolean;
};

const triggerLabels = {always: 'Action', focus: 'Focus me', hover: 'Hover me'};

export const ActionTooltipComponent = ({
    title,
    showTitle,
    showHotkey,
    description,
    hotkey,
    disabled,
    trigger,
    placement,
}: ActionTooltipComponentProps) => {
    return (
        <ActionTooltip
            key={trigger}
            title={showTitle ? title : ''}
            description={description}
            hotkey={showHotkey ? hotkey : undefined}
            open={trigger === 'always' ? !disabled : undefined}
            trigger={trigger === 'focus' ? 'focus' : undefined}
            placement={placement}
            disabled={disabled}
        >
            <Button>{triggerLabels[trigger]}</Button>
        </ActionTooltip>
    );
};
