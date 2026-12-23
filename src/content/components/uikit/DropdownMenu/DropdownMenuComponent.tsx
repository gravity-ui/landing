import {Copy, Ellipsis, Pencil, TrashBin} from '@gravity-ui/icons';
import {Icon} from '@gravity-ui/uikit-v8';
import {DropdownMenu, DropdownMenuProps} from '@gravity-ui/uikit-v8/legacy';
import {useTranslation} from 'next-i18next';
import React from 'react';

export const dropdownMenuItems = [
    {
        action: () => {},
        text: 'Rename',
    },
    {
        action: () => {},
        text: 'Delete',
        theme: 'danger',
    },
    {
        text: 'More',
        items: [
            {
                action: () => {},
                text: 'Mark as',
            },
            {
                action: () => {},
                text: 'Copy',
            },
            {
                action: () => {},
                text: 'Move to',
            },
        ],
    },
] satisfies DropdownMenuProps<unknown>['items'];

const [renameItem, deleteItem, moreItem] = dropdownMenuItems;

const itemsByType = {
    'With icons': [
        {...renameItem, iconStart: <Icon data={Pencil} size={16} />},
        {text: 'Copy', action: () => {}, iconStart: <Icon data={Copy} size={16} />},
        {...moreItem, iconStart: <Icon data={Ellipsis} size={16} />},
        {...deleteItem, iconStart: <Icon data={TrashBin} size={16} />},
    ],
    Basic: dropdownMenuItems,
    Grouped: [[renameItem, moreItem], [deleteItem]],
};

type DropdownMenuMenuComponentProps = {
    size?: DropdownMenuProps<unknown>['size'];
    disabled?: DropdownMenuProps<unknown>['disabled'];
    type: keyof typeof itemsByType;
};

export const DropdownMenuComponent = ({size, disabled, type}: DropdownMenuMenuComponentProps) => {
    const {t} = useTranslation('component');
    const [open, setOpen] = React.useState(true);
    return (
        <DropdownMenu
            defaultSwitcherProps={{'aria-label': t('sandboxMoreActions')}}
            open={open}
            onOpenToggle={setOpen}
            size={size}
            disabled={disabled}
            items={itemsByType[type]}
        />
    );
};
