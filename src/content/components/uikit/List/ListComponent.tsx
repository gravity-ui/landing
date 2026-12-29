import {Avatar, Button, Flex, List, Popup, Text, TextInput} from '@gravity-ui/uikit-v8';
import {ListHelloPangeaDnd} from '@gravity-ui/uikit-v8/hello-pangea-dnd';
import React from 'react';

import {type ExampleItem, type ListType, getExampleGroups} from './examples';

type ListComponentProps = {
    type?: ListType;
    filterable?: boolean;
    sortable?: boolean;
    filterPlaceholder?: string;
    emptyPlaceholder?: string;
};

const getItemId = (item: ExampleItem) => item.name;
const rowStyle = {boxShadow: 'inset 0 0 0 1px var(--g-color-line-generic)'};

function ListExample({
    type = 'Basic',
    filterable,
    sortable,
    filterPlaceholder,
    emptyPlaceholder,
}: ListComponentProps) {
    const [groups, setGroups] = React.useState(() => getExampleGroups(type));
    const [filter, setFilter] = React.useState('');
    const [selected, setSelected] = React.useState<string[]>([]);
    const [open, setOpen] = React.useState(false);
    const anchor = React.useRef<HTMLButtonElement>(null);
    const query = filterable ? filter.trim().toLowerCase() : '';
    const draggable = (sortable || type === 'Sortable') && !query;
    const isPeople = type === 'Multi Users' || type === 'Single User';
    const multiple = type === 'Multi Users' || type === 'Multiselect';
    const visibleGroups = groups
        .map((group) => ({
            ...group,
            items: group.items.filter((item) => item.name.toLowerCase().includes(query)),
        }))
        .filter((group) => group.items.length > 0);

    const content = (
        <Flex direction="column" gap="2" style={{width: 240, maxWidth: '100%'}}>
            {filterable && (
                <TextInput
                    controlProps={{'aria-label': 'Filter items'}}
                    placeholder={filterPlaceholder}
                    value={filter}
                    onUpdate={setFilter}
                />
            )}
            <div style={{maxHeight: 160, overflowY: 'auto'}}>
                {visibleGroups.length === 0 && <Text color="secondary">{emptyPlaceholder}</Text>}
                {visibleGroups.map(({name, items}) => {
                    const list = (
                        <List
                            aria-label={name}
                            items={items}
                            getItemId={getItemId}
                            getItemContent={getItemId}
                            defaultActiveItemId={items[0].name}
                            role={draggable ? 'grid' : 'listbox'}
                            selectionMode={multiple ? 'multiple' : 'single'}
                            selectedIds={selected}
                            onSelectedUpdate={setSelected}
                            onItemAction={type === 'Dropdown' ? () => setOpen(false) : undefined}
                            renderItem={(ctx, helpers) => {
                                const slots = {
                                    style: rowStyle,
                                    description: type === 'Multiline' ? ctx.item.detail : undefined,
                                    startContent: isPeople && (
                                        <Avatar size="xs" text={ctx.item.name} />
                                    ),
                                };
                                return draggable ? (
                                    <ListHelloPangeaDnd.Row
                                        ctx={ctx}
                                        helpers={helpers}
                                        {...slots}
                                    />
                                ) : (
                                    <List.ItemView
                                        {...helpers.getItemProps()}
                                        {...helpers.getItemViewProps()}
                                        {...slots}
                                    >
                                        {ctx.content}
                                    </List.ItemView>
                                );
                            }}
                        />
                    );
                    return (
                        <React.Fragment key={name}>
                            {type === 'Grouped' && <List.SectionHeader>{name}</List.SectionHeader>}
                            {draggable ? (
                                <ListHelloPangeaDnd
                                    items={items}
                                    getItemId={getItemId}
                                    onItemsUpdate={(next) =>
                                        setGroups((previous) =>
                                            previous.map((group) =>
                                                group.name === name
                                                    ? {...group, items: next}
                                                    : group,
                                            ),
                                        )
                                    }
                                >
                                    {list}
                                </ListHelloPangeaDnd>
                            ) : (
                                list
                            )}
                        </React.Fragment>
                    );
                })}
            </div>
        </Flex>
    );

    if (type !== 'Dropdown') return content;
    return (
        <>
            <Button
                ref={anchor}
                aria-haspopup="listbox"
                aria-expanded={open}
                onClick={() => setOpen(!open)}
            >
                {selected[0] ?? 'Choose language'}
            </Button>
            <Popup
                anchorElement={anchor.current}
                open={open}
                onOpenChange={setOpen}
                placement={['bottom', 'top']}
            >
                <div style={{padding: 8}}>{content}</div>
            </Popup>
        </>
    );
}

export const ListComponent = (props: ListComponentProps) => (
    <ListExample key={props.type} {...props} />
);
