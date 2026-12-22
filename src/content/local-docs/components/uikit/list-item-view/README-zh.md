`ListItemView` 是列表行的视图：它布局行的内容 — 图标、描述、尾部内容 — 并绘制其所有者传入的状态。

```tsx
import {ListItemView} from '@gravity-ui/uikit';
```

[List](../List/README.md) 使用此视图绘制其行，并将其公开为 `List.ItemView`，仅包含布局的 props。如果您需要在列表外部构建行 — 您自己的菜单行、树的项 — 或者当行需要列表不传递的嵌套和折叠 props 时，请使用 `ListItemView` 本身。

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

该视图是一个块级元素，宽度与其容器一样宽：行的宽度是其周围列表的宽度。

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

该视图本身没有 ARIA 角色：行从其所属的列表获取角色（列表框中的 `option`，网格中的 `row`），并且 `role` 与其余 DOM props 一起作为传递的根元素。在 `<List>` 内部，props 从 `getItemProps()` 准备就绪。

## 尺寸

`size` prop 设置行的密度 — `s`、`m`、`l` 或 `xl`。它驱动最小高度、内边距、圆角和行控件的大小；`xl` 还会将文本切换为 `body-2`。高度是控件的高度 — 24、28、36 和 44px — 并且，与控件一样，块内边距来自高度：单行正好填充行，每一行都会增加其行高。内边距随尺寸增长 — 8、12、16 和 16px。没有 `size` 的行具有 `m` 的高度、内边距和圆角，以及基础视图的控件；在 `<List>` 内部，每行都获得列表的尺寸。

<ListItemViewSizes />

## 插槽

行的内容是其子项，其余内容在 props 中：`startContent` 用于前导图标或头像，`description` 用于第二行，`endContent` 用于结束行的内容 — 标签、快捷方式、操作。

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

`selectionStyle` 指示选中行如何显示：`highlight` 会给行着色，`check` 会在内容前面保留一个用于复选标记的插槽，`none` 则不显示任何内容 — 用于在其自身内容中表示选择的行。该 prop 没有默认值：没有它的 `selected` 行看起来与其他行无异。在 `<List>` 内部，列表会自行选择样式 — 多选时为 `check`，单选时为 `highlight`。

<ListItemViewSelection />

复选标记插槽为列表中的每一行保留，无论是否选中，这样当选择更改时，行的内容不会跳动。

## 嵌套和折叠

`nestedLevel` 会根据树的深度缩进行，`collapsible` 会给行提供其分支的切换器：`collapsed` 是其状态，`onCollapseChange` 是其处理程序。点击行本身也会切换分支，除非该行有自己的 `onClick`。

切换器是装饰性的：它带有 `aria-hidden` 并且不在标签顺序中，因此行本身是访问分支的唯一方式。行的 `aria-expanded` 由您设置。

<ListItemViewNesting />

## 拖动句柄

`dragHandle` 会填充行的最外层插槽，位于缩进、折叠切换器和复选标记之前，因此可重排列表的句柄会保持在行的边缘，无论行显示什么其他内容。该视图对拖放一无所知：库的 props 位于您传入的元素上。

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

`component` 会将行渲染为另一个元素 — 链接、按钮 — `componentProps` 是该元素的 props：`href`、`type`、处理程序。使用 `isContainer`，视图不布局任何内容，并将行的标记留给您，同时保留状态和元素。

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

这些变量适用于任何大小的行：`size` 仅提供默认几何形状 — 最小高度、半径、内边距和控件 — 对于未设置的变量。默认的块内边距遵循最小高度和行高；`--g-list-item-view-padding-block` 固定了它。列表的节标题 (`List.SectionHeader`) 遵循相同的最小高度和内联内边距，包括变量，因此列表的行和标题保持一个边缘。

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
| component        | 行渲染的元素                                                          |          `React.ElementType`           | `'div'` |
| componentProps   | 该元素的 props                                                                   |   `React.ComponentProps<component>`    |         |
| isContainer      | 将子项按原样渲染，不进行插槽布局                                                          |               `boolean`                | `false` |
| className        | 行的 CSS 类                                                                    |                `string`                |         |
| style            | 行的内联样式                                                                 |         `React.CSSProperties`          |         |

其余的 props 会传递到行的根元素：`role`、`id`、`tabIndex`、`aria-*`、`data-*`，以及指针和键盘的事件处理器。
GRAVITY_TRANSLATION_BLOCK_1_END
The `DataGrid` component is a powerful and flexible data grid.
`DataGrid` 组件是一个强大且灵活的数据网格。
GRAVITY_TRANSLATION_BLOCK_2_END
It allows you to display and interact with large amounts of data in a tabular format.
它允许您以表格格式显示大量数据并与之交互。
GRAVITY_TRANSLATION_BLOCK_3_END
The `DataGrid` component is built on top of the [MUI X DataGrid](https://mui.com/x/react-data-grid/) component.
`DataGrid` 组件构建在 [MUI X DataGrid](https://mui.com/x/react-data-grid/) 组件之上。
GRAVITY_TRANSLATION_BLOCK_4_END
This means that it inherits all of its features and props.
这意味着它继承了其所有的特性和 props。
GRAVITY_TRANSLATION_BLOCK_5_END
In addition to the MUI X DataGrid props, the `DataGrid` component also accepts the following props:
除了 MUI X DataGrid 的 props 外，`DataGrid` 组件还接受以下 props：
GRAVITY_TRANSLATION_BLOCK_6_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `actions` | `React.ReactNode` | `null` | A slot for custom actions to be rendered in the toolbar. |
| `actions` | `React.ReactNode` | `null` | 用于在工具栏中渲染自定义操作的插槽。 |
GRAVITY_TRANSLATION_BLOCK_7_END
| `columns` | `GridColDef[]` | `[]` | An array of column definitions. |
| `columns` | `GridColDef[]` | `[]` | 列定义的数组。 |
GRAVITY_TRANSLATION_BLOCK_8_END
| `components` | `GridComponents` | `{}` | An object of custom components to override the default ones. |
| `components` | `GridComponents` | `{}` | 用于覆盖默认组件的自定义组件对象。 |
GRAVITY_TRANSLATION_BLOCK_9_END
| `density` | `'standard' | 'compact' | 'comfortable'` | `'standard'` | The density of the rows. |
| `density` | `'standard' | 'compact' | 'comfortable'` | `'standard'` | 行的密度。 |
GRAVITY_TRANSLATION_BLOCK_10_END
| `editMode` | `'cell' | 'row'` | `'cell'` | The mode in which the grid is edited. |
| `editMode` | `'cell' | 'row'` | `'cell'` | 网格编辑的模式。 |
GRAVITY_TRANSLATION_BLOCK_11_END
| `filterModel` | `GridFilterModel` | `{}` | The filter model to apply to the grid. |
| `filterModel` | `GridFilterModel` | `{}` | 应用于网格的过滤器模型。 |
GRAVITY_TRANSLATION_BLOCK_12_END
| `hideFooter` | `boolean` | `false` | Whether to hide the footer. |
| `hideFooter` | `boolean` | `false` | 是否隐藏页脚。 |
GRAVITY_TRANSLATION_BLOCK_13_END
| `hideToolbar` | `boolean` | `false` | Whether to hide the toolbar. |
| `hideToolbar` | `boolean` | `false` | 是否隐藏工具栏。 |
GRAVITY_TRANSLATION_BLOCK_14_END
| `isRowSelectable` | `(params: GridRowParams) => boolean` | `() => true` | A function that determines if a row is selectable. |
| `isRowSelectable` | `(params: GridRowParams) => boolean` | `() => true` | 一个函数，用于确定行是否可选择。 |
GRAVITY_TRANSLATION_BLOCK_15_END
| `loading` | `boolean` | `false` | Whether the grid is in a loading state. |
| `loading` | `boolean` | `false` | 网格是否处于加载状态。 |
GRAVITY_TRANSLATION_BLOCK_16_END
| `onRowClick` | `GridEventListener<`rowClick`>` | `undefined` | Callback fired when a row is clicked. |
| `onRowClick` | `GridEventListener<`rowClick`>` | `undefined` | 点击行时触发的回调。 |
GRAVITY_TRANSLATION_BLOCK_17_END
| `onRowSelectionModelChange` | `GridEventListener<`rowSelectionModelChange`>` | `undefined` | Callback fired when the row selection model changes. |
| `onRowSelectionModelChange` | `GridEventListener<`rowSelectionModelChange`>` | `undefined` | 行选择模型更改时触发的回调。 |
GRAVITY_TRANSLATION_BLOCK_18_END
| `pageSize` | `number` | `100` | The number of rows per page. |
| `pageSize` | `number` | `100` | 每页的行数。 |
GRAVITY_TRANSLATION_BLOCK_19_END
| `rows` | `GridRowsProp` | `[]` | An array of row data. |
| `rows` | `GridRowsProp` | `[]` | 行数据的数组。 |
GRAVITY_TRANSLATION_BLOCK_20_END
| `rowSelectionModel` | `GridRowSelectionModel` | `undefined` | The row selection model. |
| `rowSelectionModel` | `GridRowSelectionModel` | `undefined` | 行选择模型。 |
GRAVITY_TRANSLATION_BLOCK_21_END
| `sortingMode` | `'client' | 'server'` | `'client'` | The mode in which the grid is sorted. |
| `sortingMode` | `'client' | 'server'` | `'client'` | 网格排序的模式。 |
GRAVITY_TRANSLATION_BLOCK_22_END
| `toolbar` | `React.ReactNode` | `null` | A slot for a custom toolbar. |
| `toolbar` | `React.ReactNode` | `null` | 自定义工具栏的插槽。 |
GRAVITY_TRANSLATION_BLOCK_23_END
The `DataGrid` component also accepts all of the props from the MUI X DataGrid component.
`DataGrid` 组件还接受 MUI X DataGrid 组件的所有 props。
GRAVITY_TRANSLATION_BLOCK_24_END
For a full list of available props, please refer to the [MUI X DataGrid documentation](https://mui.com/x/react-data-grid/props/).
有关可用 props 的完整列表，请参阅 [MUI X DataGrid 文档](https://mui.com/x/react-data-grid/props/)。
GRAVITY_TRANSLATION_BLOCK_25_END
## Examples
## 示例
GRAVITY_TRANSLATION_BLOCK_26_END
### Basic usage
### 基本用法
GRAVITY_TRANSLATION_BLOCK_27_END
```jsx
import { DataGrid } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'firstName', headerName: 'First name', width: 150 },
  { field: 'lastName', headerName: 'Last name', width: 150 },
  { field: 'age', headerName: 'Age', type: 'number', width: 110 },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
  { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: 20 },
];

function BasicDataGrid() {
  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSize={5}
        rowsPerPageOptions={[5]}
        checkboxSelection
      />
    </div>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_28_END
### Custom toolbar
### 自定义工具栏
GRAVITY_TRANSLATION_BLOCK_29_END
```jsx
import { DataGrid, GridToolbar } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'firstName', headerName: 'First name', width: 150 },
  { field: 'lastName', headerName: 'Last name', width: 150 },
  { field: 'age', headerName: 'Age', type: 'number', width: 110 },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
  { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: 20 },
];

function CustomToolbarDataGrid() {
  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSize={5}
        rowsPerPageOptions={[5]}
        checkboxSelection
        components={{
          Toolbar: GridToolbar,
        }}
      />
    </div>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_30_END
### Custom row rendering
### 自定义行渲染
GRAVITY_TRANSLATION_BLOCK_31_END
```jsx
import { DataGrid } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'firstName', headerName: 'First name', width: 150 },
  { field: 'lastName', headerName: 'Last name', width: 150 },
  { field: 'age', headerName: 'Age', type: 'number', width: 110 },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
  { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: 20 },
];

function CustomRowRenderingDataGrid() {
  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSize={5}
        rowsPerPageOptions={[5]}
        checkboxSelection
        getRowClassName={(params) => {
          if (params.row.age >= 18) {
            return 'super-age-row';
          }
          return '';
        }}
      />
    </div>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_32_END
The `DataGrid` component is a powerful and flexible data grid that can be used to display and interact with large amounts of data.
`DataGrid` 组件是一个强大且灵活的数据网格，可用于显示大量数据并与之交互。
GRAVITY_TRANSLATION_BLOCK_33_END
It is built on top of the MUI X DataGrid component and inherits all of its features and props.
它构建在 MUI X DataGrid 组件之上，并继承了其所有的特性和 props。
GRAVITY_TRANSLATION_BLOCK_34_END
The `DataGrid` component also accepts a number of additional props that allow you to customize its behavior and appearance.
`DataGrid` 组件还接受许多其他 props，允许您自定义其行为和外观。
GRAVITY_TRANSLATION_BLOCK_35_END
The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.
其余的 props 会传递到行的根元素：`role`、`id`、`tabIndex`、`aria-*`、`data-*`，以及指针和键盘的事件处理器。
GRAVITY_TRANSLATION_BLOCK_36_END