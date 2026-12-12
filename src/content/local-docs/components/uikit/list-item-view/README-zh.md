`ListItemView` 是列表行的视图：它布局行的内容 — 图标、描述、尾部内容 — 并绘制其所有者传入的状态。

```tsx
import {ListItemView} from '@gravity-ui/uikit';
```

[List](../List/README.md) 使用此视图绘制其行，并将其公开为 `List.ItemView`，仅包含布局的 props。请使用 `ListItemView` 本身来构建列表外的行 — 您自己的菜单行、树的项 — 或当行需要列表不传递的嵌套和折叠 props 时。

- [基本用法](#basic-usage)
- [尺寸](#sizes)
- [插槽](#slots)
- [状态](#states)
- [选择](#selection)
- [嵌套和折叠](#nesting-and-collapsing)
- [拖动句柄](#drag-handle)
- [另一个元素](#another-element)
- [CSS API](#css-api)
- [属性](#properties)

## 基本用法

该视图是一个块级元素，宽度与其容器相同：行的宽度就是其周围列表的宽度。

```tsx
import {Envelope} from '@gravity-ui/icons';
import {Icon, ListItemView} from '@gravity-ui/uikit';

function Mailbox() {
  return (
    <ListItemView startContent={<Icon data={Envelope} size={16} />} onClick={openMailbox}>
      Inbox
    </ListItemView>
  );
}
```

<ListItemViewExample />

该视图本身没有 ARIA 角色：行从其所属的列表获取角色（列表框中的 `option`，网格中的 `row`），并且 `role` 与其余 DOM props 一起作为传入的元素到达根元素。在 `<List>` 内部，props 从 `getItemProps()` 准备就绪。

## 尺寸

`size` prop 设置行的密度 — `s`、`m`、`l` 或 `xl`。它驱动最小高度、内边距、圆角和行控件的大小；`xl` 还会将文本切换为 `body-2`。高度是控件的高度 — 24、28、36 和 44px — 并且，与控件一样，块内边距来自高度：单行正好填充行，每一行都会增加其行高。内边距随尺寸增长 — 8、12、16 和 16px。没有 `size` 的行具有 `m` 的高度、内边距和圆角，以及基础视图的控件；在 `<List>` 内部，每行都获得列表的尺寸。

<ListItemViewSizes />

## 插槽

行的内容是其子元素，其余内容在 props 中：`startContent` 用于前导图标或头像，`description` 用于第二行，`endContent` 用于行末的内容 — 标签、快捷方式、操作。

<ListItemViewSlots />

```tsx
<ListItemView
  startContent={<Icon data={Star} size={16} />}
  description="Flagged by you"
  endContent={<Label>3</Label>}
>
  Starred
</ListItemView>
```

## 状态

一行显示四种状态，每种状态都是一个 prop — 视图本身不保留状态：

- `active` — 键盘焦点：列表使用箭头键移动它；
- `hovered` — 悬停高亮，由 props 强制。没有 prop 时，行会在 `:hover` 时自行高亮；`hovered={false}` 会抑制此行为，这在拖动进行时列表会执行的操作；
- `disabled` — 行会变暗并停止响应指针，包括其自身的 `onClick`；
- `selected` — 请参阅 [选择](#selection)。

<ListItemViewStates />

## 选择

`selectionStyle` 指示选中行如何显示：`highlight` 会给行着色，`check` 会在内容前面保留一个用于复选标记的槽，`none` 则不显示任何内容 — 用于在其自身内容中表示选择的行。该 prop 没有默认值：没有它的 `selected` 行看起来与其他行无异。在 `<List>` 内部，列表会自行选择样式 — 多选时为 `check`，单选时为 `highlight`。

<ListItemViewSelection />

列表的每一行都会保留一个复选槽，无论是否选中，这样当选择发生变化时，行的内容就不会跳动。

## 嵌套和折叠

`nestedLevel` 会根据树的深度缩进一行，`collapsible` 会给行添加其分支的切换器：`collapsed` 是其状态，`onCollapseChange` 是其处理程序。点击行本身也会切换分支，除非该行有自己的 `onClick`。

切换器是装饰性的：它带有 `aria-hidden` 并且不在标签顺序中，因此行本身是访问分支的唯一方式。行的 `aria-expanded` 由您设置。

<ListItemViewNesting />

## 拖动句柄

`dragHandle` 会填充行的最外层槽，位于缩进、折叠切换器和复选标记之前，因此可重排列表的句柄会保留在行的边缘，无论行显示什么其他内容。该视图对拖放一无所知：库的 props 位于您传入的元素上。

<ListItemViewDragHandle />

```tsx
<ListItemView
  dragHandle={
    <span {...dragHandleProps} aria-label="Drag to reorder">
      <Icon data={Grip} size={12} />
    </span>
  }
>
  {track.title}
</ListItemView>
```

## 另一个元素

`component` 会将行渲染为另一个元素 — 链接、按钮 — `componentProps` 是该元素的 props：`href`、`type`、处理程序。使用 `isContainer`，视图将不进行布局，并将行的标记留给您，同时保留状态和元素。

<ListItemViewCustomElement />

## CSS API

| 名称                                        | 描述                          |
| :------------------------------------------ | :----------------------------------- |
| `--g-list-item-view-min-height`             | 行的最小高度          |
| `--g-list-item-view-border-radius`          | 圆角半径                    |
| `--g-list-item-view-padding-inline`         | 内联内边距                   |
| `--g-list-item-view-padding-block`          | 块内边距                    |
| `--g-list-item-view-line-height`            | 内容的行高       |
| `--g-list-item-view-controls-gap`           | 插槽之间的间隙            |
| `--g-list-item-view-controls-size`          | 行控件的大小    |
| `--g-list-item-view-controls-border-radius` | 控件的圆角半径    |
| `--g-list-item-view-controls-icon-size`     | 控件图标的大小 |
| `--g-list-item-view-spacer-size`            | 一个嵌套级别的缩进      |
| `--g-list-item-view-background-color`       | 行的背景              |
| `--g-list-item-view-background-color-hover` | 悬停行的背景      |
| `--g-list-item-view-text-color`             | 内容的颜色            |
| `--g-list-item-view-description-color`      | 描述的颜色        |

这些变量适用于任何大小的行：`size` 仅提供默认几何形状 — 最小高度、半径、内边距和控件 — 对于未设置的变量。默认的块内边距遵循最小高度和行高；`--g-list-item-view-padding-block` 固定了它。列表的章节标题 (`List.SectionHeader`) 遵循相同的最小高度和内联内边距，包括变量，因此列表的行和标题保持一个边缘。

## 属性

| 名称             | 描述                                                                                 |                  类型                  | 默认值 |
| :--------------- | :------------------------------------------------------------------------------------------ | :------------------------------------: | :-----: |
| children         | 行的内容                                                                      |           `React.ReactNode`            |         |
| size             | 行的密度                                                                      |        `'s'` `'m'` `'l'` `'xl'`        |         |
| startContent     | 前导内容：图标、头像                                                     |           `React.ReactNode`            |         |
| description      | 行的第二行                                                                  |           `React.ReactNode`            |         |
| endContent       | 尾随内容：标签、快捷方式、操作                                        |           `React.ReactNode`            |         |
| dragHandle       | 最外层插槽的内容：可重排行的拖动句柄                     |           `React.ReactNode`            |         |
| active           | 行上的键盘光标                                                       |               `boolean`                |         |
| hovered          | 悬停高亮，由 props 强制（`false` 会抑制行的 `:hover`）       |               `boolean`                |         |
| disabled         | 行是否被禁用                                                                 |               `boolean`                |         |
| selected         | 行是否被选中                                                                 |               `boolean`                |         |
| selectionStyle   | 选中行的显示方式                                                                 |    `'highlight'` `'check'` `'none'`    |         |
| collapsible      | 行是否有其分支的切换器                                                |               `boolean`                |         |
| collapsed        | 行的分支是否折叠                                                  |               `boolean`                |         |
| onCollapseChange | 切换器的处理程序（没有 `onClick` 的行点击也会切换分支） |     `(collapsed: boolean) => void`     |         |
| nestedLevel      | 树中行的深度：其前面的缩进                                   |                `number`                |   `0`   |
| onClick          | 行点击的处理程序（可聚焦的后代点击不算）            | `React.MouseEventHandler<HTMLElement>` |         |
| component        | 行渲染成的元素                                                          |          `React.ElementType`           | `'div'` |
| componentProps   | 该元素的 props                                                                   |   `React.ComponentProps<component>`    |         |
| isContainer      | 将子项按原样渲染，不进行插槽布局                                                          |               `boolean`                | `false` |
| className        | 行的 CSS 类                                                                    |                `string`                |         |
| style            | 行的内联样式                                                                 |         `React.CSSProperties`          |         |

其余的 props 会传递到行的根元素：`role`、`id`、`tabIndex`、`aria-*`、`data-*`，以及指针和键盘的事件处理器。
GRAVITY_TRANSLATION_BLOCK_1_END
## `DataGrid`

`DataGrid` 组件提供了一个可配置的、可访问的、高性能的数据网格。

GRAVITY_TRANSLATION_BLOCK_2_END
### 属性

| 名称 | 类型 | 默认值 | 描述 |
|---|---|---|---|
| `autoFocus` | `boolean` | `false` | 当网格挂载时，自动将焦点设置到第一个可聚焦的单元格。 |
| `cellFocusMode` | `'keyboard' | 'mouse' | 'legacy'` | `'keyboard'` | 确定单元格的焦点行为。 |
| `children` | `ReactNode` | `null` |  |
| `className` | `string` | `''` |  |
| `columnVirtualizationThreshold` | `number` | `10` |  |
| `columns` | `Array<GridColumn>` | `[]` |  |
| `components` | `GridComponents` | `{}` |  |
| `componentsProps` | `GridComponentsProps` | `{}` |  |
| `contentHeight` | `number` | `undefined` |  |
| `density` | `'standard' | 'compact' | 'comfortable'` | `'standard'` |  |
| `disableVirtualization` | `boolean` | `false` |  |
| `editMode` | `'cell' | 'row'` | `'cell'` |  |
| `error` | `boolean` | `false` |  |
| `experimentalFeatures` | `GridExperimentalFeatures` | `{}` |  |
| `filterModel` | `GridFilterModel` | `{}` |  |
| `getDetailPanelContent` | `(rowId: GridRowId) => ReactNode` | `undefined` |  |
| `getDetailPanelHeight` | `(rowId: GridRowId) => number` | `undefined` |  |
| `hideFooter` | `boolean` | `false` |  |
| `hideHeader` | `boolean` | `false` |  |
| `id` | `string` | `undefined` |  |
| `initialState` | `GridInitialState` | `{}` |  |
| `isRowSelectable` | `(rowData: GridRowData) => boolean` | `undefined` |  |
| `localeText` | `GridLocaleText` | `{}` |  |
| `onCellClick` | `GridCallback<GridCellParams>` | `undefined` |  |
| `onCellDoubleClick` | `GridCallback<GridCellParams>` | `undefined` |  |
| `onCellModesModelChange` | `GridCallback<GridCellModesModel>` | `undefined` |  |
| `onColumnsPortalMessage` | `GridCallback<GridColumnHeaderParams>` | `undefined` |  |
| `onColumnsScrollEnd` | `GridCallback<GridScrollEvent>` | `undefined` |  |
| `onColumnVisibilityChange` | `GridCallback<GridColumnVisibilityChangeParams>` | `undefined` |  |
| `onEditCellChange` | `GridCallback<GridEditCellChangeParams>` | `undefined` |  |
| `onEditCellMetaChange` | `GridCallback<GridEditCellMetaChangeParams>` | `undefined` |  |
| `onFilterModelChange` | `GridCallback<GridFilterModel>` | `undefined` |  |
| `onRowClick` | `GridCallback<GridRowParams>` | `undefined` |  |
| `onRowDoubleClick` | `GridCallback<GridRowParams>` | `undefined` |  |
| `onRowModesModelChange` | `GridCallback<GridRowModesModel>` | `undefined` |  |
| `onRowOrderChange` | `GridCallback<GridRowOrderChangeParams>` | `undefined` |  |
| `onRowSelectionModelChange` | `GridCallback<GridRowSelectionModel>` | `undefined` |  |
| `onRowsMetaChange` | `GridCallback<GridRowsMeta>` | `undefined` |  |
| `onSelectionChange` | `GridCallback<GridRowSelectionModel>` | `undefined` |  |
| `onSortModelChange` | `GridCallback<GridSortModel>` | `undefined` |  |
| `pageSize` | `number` | `100` |  |
| `rows` | `GridRowsProp` | `[]` |  |
| `rowHeight` | `number \| 'auto'` | `52` |  |
| `rowsLoading` | `boolean` | `false` |  |
| `rowSelectionHandler` | `boolean` | `false` |  |
| `rowVirtualizationThreshold` | `number` | `10` |  |
| `selectionModel` | `GridRowSelectionModel` | `undefined` |  |
| `sortingMode` | `'client' | 'server'` | `'client'` |  |
| `slots` | `GridSlots` | `{}` |  |
| `slotsProps` | `GridSlotsProps` | `{}` |  |
| `state` | `GridState` | `{}` |  |
| `sx` | `SxProps<Theme>` | `undefined` |  |
| `unstable_cellSelection` | `boolean` | `false` |  |
| `unstable_headerFilters` | `boolean` | `false` |  |
| `unstable_onCellKeyDown` | `GridCallback<GridCellParams>` | `undefined` |  |
| `unstable_onRowKeyDown` | `GridCallback<GridRowParams>` | `undefined` |  |
| `unstable_virtualizationStyle` | `object` | `undefined` |  |
| `value` | `any` | `undefined` |  |
| `virtualizationStyle` | `object` | `undefined` |  |
| `width` | `number` | `undefined` |  |

GRAVITY_TRANSLATION_BLOCK_3_END
### 示例

#### 基本用法

```jsx
import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  {
    field: 'firstName',
    headerName: 'First name',
    width: 150,
    editable: true,
  },
  {
    field: 'lastName',
    headerName: 'Last name',
    width: 150,
    editable: true,
  },
  {
    field: 'age',
    headerName: 'Age',
    type: 'number',
    width: 110,
    editable: true,
  },
  {
    field: 'fullName',
    headerName: 'Full name',
    description: 'This column has a value getter and is not sortable.',
    sortable: false,
    width: 160,
    valueGetter: (params) =>
      `${params.row.firstName || ''} ${params.row.lastName || ''}`,
  },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
  { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: null },
  { id: 6, lastName: 'Melisandre', firstName: null, age: 150 },
  { id: 7, lastName: 'Clifford', firstName: 'Ferrara', age: 44 },
  { id: 8, lastName: 'Frances', firstName: 'Rossini', age: 36 },
  { id: 9, lastName: 'Roxie', firstName: 'Harvey', age: 65 },
];

export default function DataGridDemo() {
  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSizeOptions={[5]}
        checkboxSelection
        disableRowSelectionOnClick
      />
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_4_END
#### 虚拟化

当有大量行时，`DataGrid` 会自动启用虚拟化。这意味着只有当前在视口中可见的行才会被渲染。

```jsx
import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  {
    field: 'firstName',
    headerName: 'First name',
    width: 150,
    editable: true,
  },
  {
    field: 'lastName',
    headerName: 'Last name',
    width: 150,
    editable: true,
  },
  {
    field: 'age',
    headerName: 'Age',
    type: 'number',
    width: 110,
    editable: true,
  },
];

const rows = Array.from(new Array(1000)).map(
  (_, index) => ({
    id: index,
    firstName: `First ${index}`,
    lastName: `Last ${index}`,
    age: Math.floor(Math.random() * 100),
  }),
);

export default function DataGridVirtualizationDemo() {
  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSizeOptions={[5, 10, 25]}
        initialState={{
          pagination: {
            paginationModel: { pageSize: 5 },
          },
        }}
        checkboxSelection
      />
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_5_END
#### 可编辑单元格

将 `editable` 属性设置为 `true` 以使单元格可编辑。

```jsx
import * as React { useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  {
    field: 'firstName',
    headerName: 'First name',
    width: 150,
    editable: true,
  },
  {
    field: 'lastName',
    headerName: 'Last name',
    width: 150,
    editable: true,
  },
  {
    field: 'age',
    headerName: 'Age',
    type: 'number',
    width: 110,
    editable: true,
  },
];

const initialRows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
];

export default function DataGridEditableDemo() {
  const [rows, setRows] = useState(initialRows);

  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        editMode="cell"
        onCellEditStop={(params) => {
          // Update the row data when the cell editing stops
          setRows((prevRows) =>
            prevRows.map((row) =>
              row.id === params.id ? { ...row, [params.field]: params.value } : row,
            ),
          );
        }}
      />
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_6_END
#### 行选择

要启用行选择，请将 `checkboxSelection` 属性设置为 `true`。

```jsx
import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  {
    field: 'firstName',
    headerName: 'First name',
    width: 150,
  },
  {
    field: 'lastName',
    headerName: 'Last name',
    width: 150,
  },
  {
    field: 'age',
    headerName: 'Age',
    type: 'number',
    width: 110,
  },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
];

export default function DataGridRowSelectionDemo() {
  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: {
            paginationModel: { pageSize: 5 },
          },
        }}
        pageSizeOptions={[5]}
        checkboxSelection
      />
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_7_END
#### 排序

要启用排序，请将 `sortable` 属性设置为 `true`。

```jsx
import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  {
    field: 'firstName',
    headerName: 'First name',
    width: 150,
    sortable: true,
  },
  {
    field: 'lastName',
    headerName: 'Last name',
    width: 150,
    sortable: true,
  },
  {
    field: 'age',
    headerName: 'Age',
    type: 'number',
    width: 110,
    sortable: true,
  },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
];

export default function DataGridSortingDemo() {
  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          sorting: {
            sortModel: [{ field: 'age', sort: 'asc' }],
          },
        }}
      />
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_8_END
#### 过滤

要启用过滤，请将 `filterOperators` 属性添加到列定义中。

```jsx
import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { GridFilterOperator } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  {
    field: 'firstName',
    headerName: 'First name',
    width: 150,
    filterOperators: [
      {
        label: 'contains',
        getApplyFilterFn: (filterItem) => {
          if (!filterItem.value) return null;
          return (params) => {
            return params.value.includes(filterItem.value);
          };
        },
      },
    ],
  },
  {
    field: 'lastName',
    headerName: 'Last name',
    width: 150,
    filterOperators: [
      {
        label: 'equals',
        getApplyFilterFn: (filterItem) => {
          if (!filterItem.value) return null;
          return (params) => {
            return params.value === filterItem.value;
          };
        },
      },
    ],
  },
  {
    field: 'age',
    headerName: 'Age',
    type: 'number',
    width: 110,
    filterOperators: [
      {
        label: 'equals',
        getApplyFilterFn: (filterItem) => {
          if (!filterItem.value) return null;
          return (params) => {
            return params.value === filterItem.value;
          };
        },
      },
      {
        label: 'greater than',
        getApplyFilterFn: (filterItem) => {
          if (!filterItem.value) return null;
          return (params) => {
            return params.value > filterItem.value;
          };
        },
      },
    ],
  },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
];

export default function DataGridFilteringDemo() {
  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        filterModel={{
          items: [
            { id: 1, field: 'age', operator: 'greater than', value: 30 },
          ],
        }}
      />
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_9_END
#### 自定义单元格渲染

使用 `renderCell` 属性来自定义单元格的渲染方式。

```jsx
import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import Button from '@mui/material/Button';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  {
    field: 'firstName',
    headerName: 'First name',
    width: 150,
  },
  {
    field: 'lastName',
    headerName: 'Last name',
    width: 150,
  },
  {
    field: 'age',
    headerName: 'Age',
    type: 'number',
    width: 110,
  },
  {
    field: 'action',
    headerName: 'Action',
    width: 150,
    renderCell: (params) => {
      const onClick = (e) => {
        e.stopPropagation(); // 阻止事件冒泡到行
      };

      return (
        <Button variant="contained" color="primary" onClick={onClick}>
          View
        </Button>
      );
    },
  },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
];

export default function DataGridCustomCellDemo() {
  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSizeOptions={[5]}
        checkboxSelection
      />
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_10_END
#### 自定义行渲染

使用 `renderRow` 属性来自定义行的渲染方式。

```jsx
import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  {
    field: 'firstName',
    headerName: 'First name',
    width: 150,
  },
  {
    field: 'lastName',
    headerName: 'Last name',
    width: 150,
  },
  {
    field: 'age',
    headerName: 'Age',
    type: 'number',
    width: 110,
  },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
];

export default function DataGridCustomRowDemo() {
  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSizeOptions={[5]}
        checkboxSelection
        renderRow={(params) => {
          // Custom row rendering logic
          return (
            <div style={{ backgroundColor: 'lightblue', padding: '10px' }}>
              {params.content}
            </div>
          );
        }}
      />
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_11_END
#### 国际化

使用 `localeText` 属性来本地化 `DataGrid` 的文本。

```jsx
import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  {
    field: 'firstName',
    headerName: 'First name',
    width: 150,
  },
  {
    field: 'lastName',
    headerName: 'Last name',
    width: 150,
  },
  {
    field: 'age',
    headerName: 'Age',
    type: 'number',
    width: 110,
  },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
];

export default function DataGridLocalizationDemo() {
  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSizeOptions={[5]}
        checkboxSelection
        localeText={{
          noRowsLabel: '没有行',
          noResultsOverlayLabel: '未找到结果',
          filterOperatorIs: '等于',
          filterOperatorContains: '包含',
          filterOperatorStartsWith: '开头是',
          filterOperatorEndsWith: '结尾是',
          filterOperatorIsAnyOf: '是其中之一',
          filterOperatorIsEmpty: '为空',
          filterOperatorIsNotEmpty: '不为空',
          filterOperatorIsAdvanced: '高级过滤',
          filterPanelAddFilter: '添加过滤器',
          filterPanelDeleteIcon: '删除过滤器',
          filterPanelOperators: '运算符',
          filterPanelColumns: '列',
          filterPanelInputLabel: '过滤值',
          filterPanelInputPlaceholder: '过滤值',
          filterButtonActiveMessage: (count) => `${count} 个过滤器已激活`,
          toolbarDensity: '密度',
          toolbarDensityLabel: '密度',
          toolbarDensityCompact: '紧凑',
          toolbarDensityStandard: '标准',
          toolbarDensityComfortable: '舒适',
          toolbarExport: '导出',
          toolbarExportCSV: '导出为 CSV',
          toolbarExportPrint: '打印',
          toolbarColumns: '列',
          toolbarColumnsLabel: '选择列',
          toolbarFilters: '过滤器',
          toolbarFiltersLabel: '显示过滤器',
          toolbarQuickFilterPlaceholder: '搜索...',
          toolbarQuickFilterLabel: '搜索',
          toolbarColumnsBorder: '列边框',
          // ... other translations
        }}
      />
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_12_END
### 单元格参数

`GridCellParams` 接口定义了传递给单元格相关事件处理程序的参数。

```typescript
interface GridCellParams<
  TValue = any,
  TDataRow = GridRowData,
  TField extends GridColDef['field'] = GridColDef['field'],
> {
  /**
   * The column identifier.
   */
  colDef: GridColDef<TValue, TDataRow, TField>;
  /**
   * The field of the column.
   */
  field: TField;
  /**
   * The id of the row.
   */
  id: GridRowId;
  /**
   * The value of the cell.
   */
  value: TValue;
  /**
   * The row data.
   */
  row: TDataRow;
  /**
   * The DOM element of the cell.
   */
  cellElement: HTMLDivElement;
  /**
   * The DOM element of the row.
   */
  rowElement: HTMLDivElement;
  /**
   * The api instance.
   */
  api: GridApi;
  /**
   * The public API instance.
   */
  publicAPI: GridPublicAPI;
}
```

GRAVITY_TRANSLATION_BLOCK_13_END
### 行参数

`GridRowParams` 接口定义了传递给行相关事件处理程序的参数。

```typescript
interface GridRowParams<TDataRow = GridRowData> {
  /**
   * The row data.
   */
  row: TDataRow;
  /**
   * The id of the row.
   */
  id: GridRowId;
  /**
   * The DOM element of the row.
   */
  rowElement: HTMLDivElement;
  /**
   * The api instance.
   */
  api: GridApi;
  /**
   * The public API instance.
   */
  publicAPI: GridPublicAPI;
}
```

GRAVITY_TRANSLATION_BLOCK_14_END
### 列定义

`GridColDef` 接口定义了 `DataGrid` 中列的结构。

```typescript
interface GridColDef<
  TValue = any,
  TDataRow = GridRowData,
  TField extends GridColDef['field'] = GridColDef['field'],
> {
  /**
   * The unique identifier of the column.
   */
  field: TField;
  /**
   * The header name of the column.
   */
  headerName: string;
  /**
   * The width of the column.
   */
  width?: number;
  /**
   * Whether the column is sortable.
   */
  sortable?: boolean;
  /**
   * Whether the column is editable.
   */
  editable?: boolean;
  /**
   * The type of the column.
   */
  type?: GridColTypeDef;
  /**
   * The value getter of the column.
   */
  valueGetter?: GridValueGetter<TValue, TDataRow>;
  /**
   * The value formatter of the column.
   */
  valueFormatter?: GridValueFormatter<TValue>;
  /**
   * The value setter of the column.
   */
  valueSetter?: GridValueSetter<TValue, TDataRow>;
  /**
   * The render cell of the column.
   */
  renderCell?: GridRenderCell<TValue, TDataRow, TField>;
  /**
   * The render header cell of the column.
   */
  renderHeaderCell?: GridRenderHeaderCell;
  /**
   * The filter operators of the column.
   */
  filterOperators?: GridFilterOperator<TValue, TDataRow>[];
  /**
   * The description of the column.
   */
  description?: string;
  /**
   * Whether the column is hideable.
   */
  hideable?: boolean;
  /**
   * Whether the column is visible.
   */
  hide?: boolean;
  /**
   * The alignment of the column.
   */
  align?: 'left' | 'center' | 'right';
  /**
   * The header alignment of the column.
   */
  headerAlign?: 'left' | 'center' | 'right';
  /**
   * The minimum width of the column.
   */
  minWidth?: number;
  /**
   * The maximum width of the column.
   */
  maxWidth?: number;
  /**
   * Whether the column is resizable.
   */
  resizable?: boolean;
  /**
   * Whether the column is sortable.
   */
  sortable?: boolean;
  /**
   * Whether the column is filterable.
   */
  filterable?: boolean;
  /**
   * Whether the column is selectable.
   */
  selectable?: boolean;
  /**
   * Whether the column is focusable.
   */
  focusable?: boolean;
  /**
   * Whether the column is editable.
   */
  editable?: boolean;
  /**
   * The type of the column.
   */
  type?: GridColTypeDef;
  /**
   * The header tooltip of the column.
   */
  headerTooltip?: string;
  /**
   * The render edit cell of the column.
   */
  renderEditCell?: GridRenderEditCell<TValue, TDataRow, TField>;
  /**
   * The pre-processing function for the column value.
   */
  preProcessEditInput?: (value: TValue) => TValue;
  /**
   * The post-processing function for the column value.
   */
  postProcessEditInput?: (value: TValue) => TValue;
  /**
   * The validation function for the column value.
   */
  isValidating?: (value: TValue) => boolean;
  /**
   * The validation error message for the column value.
   */
  validationMessage?: string;
  /**
   * The group of the column.
   */
  group?: string;
  /**
   * The render group header of the column.
   */
  renderGroupHeader?: GridRenderGroupHeader;
  /**
   * The render group footer of the column.
   */
  renderGroupFooter?: GridRenderGroupFooter;
  /**
   * The render group summary of the column.
   */
  renderGroupSummary?: GridRenderGroupSummary;
  /**
   * The render group summary footer of the column.
   */
  renderGroupSummaryFooter?: GridRenderGroupSummaryFooter;
  /**
   * The render group summary header of the column.
   */
  renderGroupSummaryHeader?: GridRenderGroupSummaryHeader;
  /**
   * The render group summary header footer of the column.
   */
  renderGroupSummaryHeaderFooter?: GridRenderGroupSummaryHeaderFooter;
  /**
   * The render group summary header footer cell of the column.
   */
  renderGroupSummaryHeaderFooterCell?: GridRenderGroupSummaryHeaderFooterCell;
  /**
   * The render group summary header footer cell header of the column.
   */
  renderGroupSummaryHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooter;
  /**
   * The render group summary header footer cell header footer cell of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCell?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCell;
  /**
   * The render group summary header footer cell header footer cell header of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCell?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCell;
  /**
   * The render group summary header footer cell header footer cell header footer cell header of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCell?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCell;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCell?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCell;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCell?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCell;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellFooter;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader?: GridRenderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeader;
  /**
   * The render group summary header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell header footer cell footer of the column.
   */
  renderGroupSummaryHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCellHeaderFooterCell