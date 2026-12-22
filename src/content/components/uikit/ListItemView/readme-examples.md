Adapted from the UIKit v8.2.0 ListItemView Storybook examples (MIT).

## ListItemViewExample

```tsx
import * as React from 'react';
import {Envelope} from '@gravity-ui/icons';
import {Icon, Flex, ListItemView} from '@gravity-ui/uikit';
const Rows = ({children}: React.PropsWithChildren) => (
  <Flex direction="column" width="280px">
    {children}
  </Flex>
);

export default function App() {
  return (
    <Rows>
      <ListItemView startContent={<Icon data={Envelope} size={16} />}>Inbox</ListItemView>
    </Rows>
  );
}
```

## ListItemViewSizes

```tsx
import {Envelope} from '@gravity-ui/icons';
import {Icon, Flex, ListItemView, Text} from '@gravity-ui/uikit';

const sizes = [
  ['s', 24],
  ['m', 28],
  ['l', 36],
  ['xl', 44],
] as const;

export default function App() {
  return (
    <Flex direction="column" gap="spacing-3" style={{width: 320, maxWidth: '100%'}}>
      {sizes.map(([size, height]) => (
        <div
          key={size}
          style={{display: 'grid', gridTemplateColumns: '64px 1fr', alignItems: 'center'}}
        >
          <Text variant="caption-2" color="secondary">
            {size.toUpperCase()} · {height} px
          </Text>
          <ListItemView
            size={size}
            startContent={<Icon data={Envelope} size={16} />}
            style={{boxShadow: 'inset 0 0 0 1px var(--g-color-line-generic)'}}
          >
            Inbox
          </ListItemView>
        </div>
      ))}
    </Flex>
  );
}
```

## ListItemViewSlots

```tsx
import * as React from 'react';
import {Clock, Envelope, Star} from '@gravity-ui/icons';
import {Icon, Label, Flex, ListItemView} from '@gravity-ui/uikit';
const Rows = ({children}: React.PropsWithChildren) => (
  <Flex direction="column" width="280px">
    {children}
  </Flex>
);

function SlotsExample() {
  return (
    <Rows>
      <ListItemView startContent={<Icon data={Envelope} size={16} />}>Inbox</ListItemView>
      <ListItemView startContent={<Icon data={Star} size={16} />} description="Flagged by you">
        Starred
      </ListItemView>
      <ListItemView startContent={<Icon data={Clock} size={16} />} endContent={<Label>1</Label>}>
        Snoozed
      </ListItemView>
    </Rows>
  );
}

export default function App() {
  return <SlotsExample />;
}
```

## ListItemViewStates

```tsx
import * as React from 'react';
import {Flex, ListItemView} from '@gravity-ui/uikit';
const Rows = ({children}: React.PropsWithChildren) => (
  <Flex direction="column" width="280px">
    {children}
  </Flex>
);

function StatesExample() {
  return (
    <Rows>
      <ListItemView>Plain</ListItemView>
      <ListItemView active>Active: the keyboard cursor</ListItemView>
      <ListItemView hovered>Hovered</ListItemView>
      <ListItemView disabled>Disabled</ListItemView>
    </Rows>
  );
}

export default function App() {
  return <StatesExample />;
}
```

## ListItemViewSelection

```tsx
import * as React from 'react';
import {Flex, ListItemView} from '@gravity-ui/uikit';
const Rows = ({children}: React.PropsWithChildren) => (
  <Flex direction="column" width="280px">
    {children}
  </Flex>
);

function SelectionExample() {
  return (
    <Rows>
      <ListItemView selected selectionStyle="highlight">
        Selected: highlight
      </ListItemView>
      <ListItemView selected selectionStyle="check">
        Selected: check
      </ListItemView>
      <ListItemView selectionStyle="check">Not selected: the check is kept</ListItemView>
      <ListItemView selected selectionStyle="none">
        Selected: shown by nothing
      </ListItemView>
    </Rows>
  );
}

export default function App() {
  return <SelectionExample />;
}
```

## ListItemViewNesting

```tsx
import * as React from 'react';
import {Flex, ListItemView} from '@gravity-ui/uikit';
const Rows = ({children}: React.PropsWithChildren) => (
  <Flex direction="column" width="280px">
    {children}
  </Flex>
);

function NestingExample() {
  const [collapsed, setCollapsed] = React.useState(false);

  return (
    <Rows>
      <ListItemView collapsible collapsed={collapsed} onCollapseChange={setCollapsed}>
        Mailboxes
      </ListItemView>
      {collapsed ? null : (
        <React.Fragment>
          <ListItemView nestedLevel={1}>Inbox</ListItemView>
          <ListItemView nestedLevel={1}>Starred</ListItemView>
        </React.Fragment>
      )}
    </Rows>
  );
}

export default function App() {
  return <NestingExample />;
}
```

## ListItemViewDragHandle

```tsx
import * as React from 'react';
import {Draggable} from '@hello-pangea/dnd';
import {List, ListItemView} from '@gravity-ui/uikit';
import {
  getHelloPangeaRowProps,
  HelloPangeaDragHandle,
  ListHelloPangeaDnd,
} from '@gravity-ui/uikit/hello-pangea-dnd';

export default function App() {
  const [parts, setParts] = React.useState(['Intro', 'Verse', 'Chorus']);
  return (
    <ListHelloPangeaDnd items={parts} onItemsUpdate={setParts}>
      <List
        role="grid"
        aria-label="Song sections"
        items={parts}
        style={{width: 280, maxWidth: '100%'}}
        renderItem={(ctx, helpers) => (
          <Draggable draggableId={ctx.id} index={ctx.index}>
            {(provided, snapshot) => {
              const {rowProps, cellProps, handleProps} = getHelloPangeaRowProps({
                ctx,
                helpers,
                provided,
                snapshot,
                handleLabel: `Move ${ctx.item}`,
              });
              return (
                <ListItemView
                  {...rowProps}
                  {...helpers.getItemViewProps()}
                  style={{
                    ...rowProps.style,
                    boxShadow: 'inset 0 0 0 1px var(--g-color-line-generic)',
                  }}
                  dragHandle={
                    <span {...cellProps}>
                      <HelloPangeaDragHandle {...handleProps} />
                    </span>
                  }
                >
                  <span {...cellProps}>{ctx.content}</span>
                </ListItemView>
              );
            }}
          </Draggable>
        )}
      />
    </ListHelloPangeaDnd>
  );
}
```

## ListItemViewCustomElement

```tsx
import * as React from 'react';
import {Envelope, TrashBin} from '@gravity-ui/icons';
import {Button, Icon, Flex, ListItemView} from '@gravity-ui/uikit';
const Rows = ({children}: React.PropsWithChildren) => (
  <Flex direction="column" width="280px">
    {children}
  </Flex>
);

function CustomElementExample() {
  return (
    <Rows>
      <ListItemView
        component="a"
        componentProps={{
          href: 'https://gravity-ui.com',
          target: '_blank',
          rel: 'noreferrer',
        }}
        startContent={<Icon data={Envelope} size={16} />}
      >
        A row that is a link
      </ListItemView>
      <ListItemView
        component="button"
        componentProps={{type: 'button', onClick: () => console.log('onClick')}}
        startContent={<Icon data={TrashBin} size={16} />}
        endContent={
          <Button view="flat" size="s" onClick={() => console.log('onEndContentClick')}>
            Undo
          </Button>
        }
      >
        A row that is a button
      </ListItemView>
    </Rows>
  );
}

export default function App() {
  return <CustomElementExample />;
}
```
