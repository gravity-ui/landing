`ListItemView` 是列表行的视图：它布局行的内容 — 图标、描述、尾部内容 — 并绘制其所有者传入的状态。

```tsx
import {ListItemView} from '@gravity-ui/uikit';
```

[List](../List/README.md) 使用此视图绘制其行，并将其公开为 `List.ItemView`，仅包含布局的 props。请使用 `ListItemView` 本身来构建列表外的行 — 您自己的菜单行、树的项 — 或当某行需要列表不传递的嵌套和折叠 props 时。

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

该视图是一个块级元素，宽度与其容器相同：行的宽度是其周围列表的宽度。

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

该视图本身没有 ARIA 角色：行从其所属的列表获取角色（列表框中的 `option`，网格中的 `row`），`role` 与其他 DOM props 一起作为传递的根元素。在 `<List>` 内部，props 来自 `getItemProps()`。

## 尺寸

`size` prop 设置行的密度 — `s`、`m`、`l` 或 `xl`。它驱动最小高度、内边距、圆角和行控件的大小；`xl` 还会将文本切换为 `body-2`。高度是控件的高度 — 24、28、36 和 44px — 并且，与控件一样，块内边距来自高度：单行正好填充行，每一行都会增加其行高。内边距随尺寸增长 — 8、12、16 和 16px。没有 `size` 的行具有 `m` 的高度、内边距和圆角，以及基础视图的控件；在 `<List>` 内部，每行都获得列表的尺寸。

<ListItemViewSizes />

## 插槽

行的内容是其子元素，其余内容在 props 中：`startContent` 用于前导图标或头像，`description` 用于第二行，`endContent` 用于结束行的内容 — 标签、快捷方式、操作。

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

一行显示四种状态，每种状态都是一个 prop — 该视图本身不保留状态：

- `active` — 键盘焦点：列表使用箭头键移动它；
- `hovered` — 悬停高亮，由 props 强制。没有 prop 时，行会在 `:hover` 时自行高亮；`hovered={false}` 会抑制此行为，这在拖动进行时列表会执行的操作；
- `disabled` — 行会变暗并停止响应指针，包括其自身的 `onClick`；
- `selected` — 请参阅 [选择](#selection)。

<ListItemViewStates />

## 选择

`selectionStyle` 指示选中行如何显示：`highlight` 会给行着色，`check` 会在内容前面保留一个复选框槽，`none` 则不显示任何内容 — 用于在其自身内容中表示选择的行。该 prop 没有默认值：没有它的 `selected` 行看起来与其他行无异。在 `<List>` 内部，列表会自行选择样式 — 多选时为 `check`，单选时为 `highlight`。

<ListItemViewSelection />

复选框槽会为列表中的每一行保留，无论是否选中，这样当选择发生变化时，行的内容就不会跳动。

## 嵌套和折叠

`nestedLevel` 会根据树的深度缩进一行，`collapsible` 会给一行添加其分支的切换器：`collapsed` 是其状态，`onCollapseChange` 是其处理程序。点击行本身也会切换分支，除非该行有自己的 `onClick`。

切换器是装饰性的：它带有 `aria-hidden` 并且不在标签顺序中，因此行本身是访问分支的唯一方式。行的 `aria-expanded` 由您设置。

<ListItemViewNesting />

## 拖动句柄

`dragHandle` 会填充行的最外层插槽，位于缩进、折叠切换器和复选框之前，因此可重排列表的句柄会保留在行的边缘，无论行显示什么其他内容。该视图对拖放一无所知：库的 props 位于您传入的元素上。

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

`component` 会将行渲染为另一个元素 — 链接、按钮 — `componentProps` 是该元素的 props：`href`、`type`、处理程序。使用 `isContainer`，视图将不布局任何内容，并将行的标记留给您，同时保留状态和元素。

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
The `DataGrid` component is a powerful and flexible data table component that allows you to display and manage large amounts of data in a user-friendly way. It offers a wide range of features, including sorting, filtering, pagination, and editing.

The `DataGrid` component is built with accessibility in mind, ensuring that it can be used by everyone, regardless of their abilities. It also supports theming, allowing you to customize the look and feel of the data grid to match your application's design.

## Features

*   **Sorting:** Sort data by any column.
*   **Filtering:** Filter data by any column.
*   **Pagination:** Paginate large datasets for better performance.
*   **Editing:** Edit data in place.
*   **Selection:** Select rows and cells.
*   **Customization:** Customize the appearance and behavior of the data grid.
*   **Accessibility:** Built with accessibility in mind.
*   **Theming:** Support for theming to match your application's design.

## Installation

To install the `DataGrid` component, you can use npm or yarn:

```bash
npm install @mui/x-data-grid
```

```bash
yarn add @mui/x-data-grid
```

## Basic Usage

Here's a basic example of how to use the `DataGrid` component:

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
        pageSize={5}
        rowsPerPageOptions={[5]}
        checkboxSelection
        disableSelectionOnClick
      />
    </div>
  );
}
```

## Props

The `DataGrid` component accepts a wide range of props to customize its behavior and appearance. Here are some of the most commonly used props:

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| `rows` | `GridRowsProp` | `[]` | An array of rows to display in the data grid. |
| `columns` | `GridColumnsProp` | `[]` | An array of columns to display in the data grid. |
| `pageSize` | `number` | `100` | The number of rows to display per page. |
| `rowsPerPageOptions` | `number[]` | `[100, 25, 50]` | An array of options for the number of rows per page. |
| `checkboxSelection` | `boolean` | `false` | Whether to display a checkbox for each row. |
| `disableSelectionOnClick` | `boolean` | `false` | Whether to disable row selection on click. |
| `autoHeight` | `boolean` | `false` | Whether to automatically adjust the height of the data grid to fit its content. |
| `density` | `'standard' \| 'comfortable' \| 'compact'` | `'standard'` | The density of the data grid. |
| `loading` | `boolean` | `false` | Whether to display a loading indicator. |
| `localeText` | `GridLocaleText` | - | Override the default text displayed in the data grid. |
| `components` | `GridComponentsProps` | - | Override the default components used in the data grid. |
| `componentsProps` | `GridComponentsProps` | - | Override the default props passed to the components used in the data grid. |
| `sx` | `object` | - | The system prop allows you to, for example, style elements with a custom look. See [MUI documentation](https://mui.com/system/getting-started/the-difference-between-sx-and-styles/) for more details. |

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.
GRAVITY_TRANSLATION_BLOCK_1_END
`DataGrid` 组件是一个功能强大且灵活的数据表格组件，可让您以用户友好的方式显示和管理大量数据。它提供了广泛的功能，包括排序、过滤、分页和编辑。

`DataGrid` 组件在设计时就考虑到了可访问性，确保每个人都可以使用它，无论其能力如何。它还支持主题化，允许您自定义数据网格的外观和感觉，以匹配您应用程序的设计。

## 功能

*   **排序：** 按任意列对数据进行排序。
*   **过滤：** 按任意列过滤数据。
*   **分页：** 对大型数据集进行分页以获得更好的性能。
*   **编辑：** 就地编辑数据。
*   **选择：** 选择行和单元格。
*   **自定义：** 自定义数据网格的外观和行为。
*   **可访问性：** 在设计时考虑了可访问性。
*   **主题化：** 支持主题化以匹配您应用程序的设计。

## 安装

要安装 `DataGrid` 组件，您可以使用 npm 或 yarn：

```bash
npm install @mui/x-data-grid
```

```bash
yarn add @mui/x-data-grid
```

## 基本用法

以下是如何使用 `DataGrid` 组件的基本示例：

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
        pageSize={5}
        rowsPerPageOptions={[5]}
        checkboxSelection
        disableSelectionOnClick
      />
    </div>
  );
}
```

## Props

`DataGrid` 组件接受广泛的 props 来自定义其行为和外观。以下是一些最常用的 props：

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| `rows` | `GridRowsProp` | `[]` | 要显示在数据网格中的行数组。 |
| `columns` | `GridColumnsProp` | `[]` | 要显示在数据网格中的列数组。 |
| `pageSize` | `number` | `100` | 每页显示的行数。 |
| `rowsPerPageOptions` | `number[]` | `[100, 25, 50]` | 每页行数选项的数组。 |
| `checkboxSelection` | `boolean` | `false` | 是否为每行显示复选框。 |
| `disableSelectionOnClick` | `boolean` | `false` | 是否禁用单击行进行选择。 |
| `autoHeight` | `boolean` | `false` | 是否自动调整数据网格的高度以适应其内容。 |
| `density` | `'standard' \| 'comfortable' \| 'compact'` | `'standard'` | 数据网格的密度。 |
| `loading` | `boolean` | `false` | 是否显示加载指示器。 |
| `localeText` | `GridLocaleText` | - | 覆盖数据网格中显示的默认文本。 |
| `components` | `GridComponentsProps` | - | 覆盖数据网格中使用的默认组件。 |
| `componentsProps` | `GridComponentsProps` | - | 覆盖传递给数据网格中使用的组件的默认 props。 |
| `sx` | `object` | - | `sx` prop 允许您例如使用自定义外观来设置元素的样式。有关更多详细信息，请参阅 [MUI 文档](https://mui.com/system/getting-started/the-difference-between-sx-and-styles/)。 |

其余的 props 会传递到行的根元素：`role`、`id`、`tabIndex`、`aria-*`、`data-*`，以及指针和键盘的事件处理器。
GRAVITY_TRANSLATION_BLOCK_1_END