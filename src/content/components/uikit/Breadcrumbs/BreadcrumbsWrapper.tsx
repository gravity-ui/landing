import {House, Star, StarFill} from '@gravity-ui/icons';
import {
    Breadcrumbs,
    BreadcrumbsProps,
    Button,
    Flex,
    Icon,
    Label,
    Select,
    Text,
} from '@gravity-ui/uikit-v8';
import React from 'react';

type Props = Pick<BreadcrumbsProps, 'showRoot' | 'maxItems' | 'separator'> & {
    startIcon: boolean;
    endArea: 'none' | 'action' | 'label' | 'select' | 'text';
};

export function BreadcrumbsWrapper({startIcon, endArea, maxItems, ...props}: Props) {
    const [favorite, setFavorite] = React.useState(false);
    const [selection, setSelection] = React.useState(['my']);
    const endContent = {
        none: undefined,
        action: (
            <Button
                size="s"
                view="flat"
                aria-label="Favorite"
                selected={favorite}
                onClick={() => setFavorite(!favorite)}
            >
                <Icon data={favorite ? StarFill : Star} size={16} />
            </Button>
        ),
        label: (
            <Label size="s" theme="success">
                Active
            </Label>
        ),
        select: (
            <Select
                size="s"
                aria-label="Tickets"
                value={selection}
                onUpdate={setSelection}
                options={[
                    {value: 'my', content: 'My tickets'},
                    {value: 'all', content: 'All tickets'},
                ]}
            />
        ),
        text: <Text color="secondary">ID: 1234</Text>,
    };
    return (
        <div style={{width: '100%'}}>
            {/* Breadcrumbs starts observing the end area only when it mounts. */}
            <Breadcrumbs
                key={endArea}
                {...props}
                endContent={
                    endArea !== 'none' && (
                        <span
                            style={{
                                display: 'inline-flex',
                                minWidth: 'max-content',
                                paddingInlineStart: 'var(--g-spacing-2)',
                            }}
                        >
                            {endContent[endArea]}
                        </span>
                    )
                }
                maxItems={maxItems ? Number(maxItems) : undefined}
            >
                {['Region', 'Country', 'City', 'District', 'Street'].map((item, index) => (
                    <Breadcrumbs.Item key={item}>
                        {index === 0 && startIcon ? (
                            <Flex as="span" inline alignItems="center" gap="spacing-1">
                                <Icon data={House} size={14} />
                                {item}
                            </Flex>
                        ) : (
                            item
                        )}
                    </Breadcrumbs.Item>
                ))}
            </Breadcrumbs>
        </div>
    );
}
