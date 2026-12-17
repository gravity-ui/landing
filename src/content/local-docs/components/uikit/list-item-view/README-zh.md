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

该视图本身没有 ARIA 角色：行从其所属的列表获取角色（列表框中的 `option`，网格中的 `row`），并且 `role` 与其余 DOM props 一起作为传递的根元素。在 `<List>` 内部，props 来自 `getItemProps()`。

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

一行显示四种状态，每种状态都是一个 prop — 视图本身不保留任何状态：

- `active` — 键盘焦点：列表使用箭头键移动它；
- `hovered` — 悬停高亮，由 props 强制。没有 prop 时，行会在 `:hover` 时自行高亮；`hovered={false}` 会抑制此行为，这在拖动进行时列表会执行的操作；
- `disabled` — 行会变暗并停止响应指针，包括其自身的 `onClick`；
- `selected` — 请参阅 [选择](#selection)。

<ListItemViewStates />

## 选择

`selectionStyle` 指示选中行如何显示：`highlight` 会给行着色，`check` 会在内容前面保留一个用于复选框的槽，`none` 则不显示任何内容 — 用于在其自身内容中表示选择的行。该 prop 没有默认值：没有它的 `selected` 行看起来与其他行无异。在 `<List>` 内部，列表会自行选择样式 — 多选时为 `check`，单选时为 `highlight`。

<ListItemViewSelection />

列表的每一行都会保留一个复选框槽，无论是否选中，这样当选择发生变化时，行的内容就不会跳动。

## 嵌套和折叠

`nestedLevel` 会根据树的深度缩进一行，`collapsible` 会给一行添加其分支的切换器：`collapsed` 是其状态，`onCollapseChange` 是其处理程序。点击行本身也会切换分支，除非该行有自己的 `onClick`。

切换器是装饰性的：它带有 `aria-hidden` 并且不在 tab 顺序中，因此行本身是访问分支的唯一方式。行的 `aria-expanded` 由您设置。

<ListItemViewNesting />

## 拖动句柄

`dragHandle` 会填充行的最外层槽，位于缩进、折叠切换器和复选框之前，因此可重排列表的句柄会保持在行的边缘，无论行显示什么其他内容。该视图对拖放一无所知：库的 props 位于您传入的元素上。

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
| component        | 行渲染的元素                                                          |          `React.ElementType`           | `'div'` |
| componentProps   | 该元素的 props                                                                   |   `React.ComponentProps<component>`    |         |
| isContainer      | 将子项按原样渲染，不应用插槽布局                           |               `boolean`                | `false` |
| className        | 行的 CSS 类                                                                    |                `string`                |         |
| style            | 行的内联样式                                                                 |         `React.CSSProperties`          |         |

其余的 props 会传递到行的根元素：`role`、`id`、`tabIndex`、`aria-*`、`data-*`，以及指针和键盘的事件处理器。
GRAVITY_TRANSLATION_BLOCK_1_END
## `DataGrid`

`DataGrid` 组件是一个功能强大且高度可定制的表格，用于显示和交互大量数据。

GRAVITY_TRANSLATION_BLOCK_2_END
### 属性

| 属性 | 类型 | 默认值 | 描述 |
|---|---|---|---|
| `columns` | `GridColumn[]` | `[]` | 定义表格列的数组。每个列对象应包含 `field`、`headerName`、`width` 等属性。 |
| `rows` | `GridRowsProp` | `[]` | 要显示在表格中的行数据。可以是数组或函数。 |
| `apiRef` | `React.MutableRefObject<GridApi>` | `null` | 用于访问 `DataGrid` API 的 ref 对象。 |
| `pageSize` | `number` | `100` | 每页显示的行数。 |
| `rowsPerPageOptions` | `number[]` | `[100, 200, 500]` | 每页行数选择器中可用的选项。 |
| `checkboxSelection` | `boolean` | `false` | 是否启用行选择复选框。 |
| `disableSelectionOnClick` | `boolean` | `false` | 点击行时是否禁用行选择。 |
| `hideFooter` | `boolean` | `false` | 是否隐藏表格的页脚（包含分页和行数信息）。 |
| `autoHeight` | `boolean` | `false` | 是否根据内容自动调整表格高度。 |
| `density` | `'standard' \| 'compact' \| 'comfortable'` | `'standard'` | 表格的密度，影响行高和间距。 |
| `loading` | `boolean` | `false` | 是否显示加载状态。 |
| `localeText` | `GridLocaleText` | 默认中文 | 用于自定义表格的文本内容，例如分页标签、空数据提示等。 |
| `components` | `GridComponents` | `undefined` | 用于覆盖表格的默认组件，例如自定义分页器、工具栏等。 |
| `componentsProps` | `GridComponentsProps` | `undefined` | 用于向表格的内部组件传递 props。 |
| `filterModel` | `GridFilterModel` | `undefined` | 用于控制表格的过滤状态。 |
| `sortingModel` | `GridSortingModel` | `undefined` | 用于控制表格的排序状态。 |
| `paginationModel` | `GridPaginationModel` | `undefined` | 用于控制表格的分页状态。 |
| `onFilterModelChange` | `(model: GridFilterModel) => void` | `undefined` | 当过滤模型发生变化时触发的回调函数。 |
| `onSortingModelChange` | `(model: GridSortingModel) => void` | `undefined` | 当排序模型发生变化时触发的回调函数。 |
| `onPaginationModelChange` | `(model: GridPaginationModel) => void` | `undefined` | 当分页模型发生变化时触发的回调函数。 |
| `onRowClick` | `(params: GridRowParams, event: MuiEvent<React.MouseEvent>) => void` | `undefined` | 当行被点击时触发的回调函数。 |
| `onCellClick` | `(params: GridCellParams, event: MuiEvent<React.MouseEvent>) => void` | `undefined` | 当单元格被点击时触发的回调函数。 |
| `onSelectionModelChange` | `(model: GridSelectionModel) => void` | `undefined` | 当行选择模型发生变化时触发的回调函数。 |
| `onStateChange` | `(state: GridState) => void` | `undefined` | 当表格状态发生变化时触发的回调函数。 |
| `editMode` | `'row' \| 'cell'` | `'cell'` | 表格的编辑模式。 |
| `isRowSelectable` | `(row: GridRowModel) => boolean` | `undefined` | 一个函数，用于判断某一行是否可选。 |
| `keepNonExistentRowsAction` | `'keep' \| 'remove'` | `'remove'` | 当行数据不存在时，是保留还是移除。 |
| `signature` | `string` | `undefined` | 用于唯一标识表格实例的签名。 |
| `sx` | `SxProps<Theme>` | `undefined` | 用于自定义表格的样式。 |

其余的 props 会传递到行的根元素：`role`、`id`、`tabIndex`、`aria-*`、`data-*`，以及指针和键盘的事件处理器。

GRAVITY_TRANSLATION_BLOCK_3_END
### 列定义

`columns` 属性是一个数组，其中每个对象代表一个表格列。以下是列对象的常用属性：

| 属性 | 类型 | 默认值 | 描述 |
|---|---|---|---|
| `field` | `string` | `required` | 列的唯一标识符。 |
| `headerName` | `string` | `required` | 列的表头文本。 |
| `width` | `number` | `100` | 列的宽度（像素）。 |
| `minWidth` | `number` | `50` | 列的最小宽度（像素）。 |
| `maxWidth` | `number` | `Infinity` | 列的最大宽度（像素）。 |
| `flex` | `number` | `undefined` | 列的弹性因子，用于自动调整列宽。 |
| `sortable` | `boolean` | `true` | 是否允许对该列进行排序。 |
| `filterable` | `boolean` | `true` | 是否允许对该列进行过滤。 |
| `hideable` | `boolean` | `true` | 是否允许隐藏该列。 |
| `resizable` | `boolean` | `true` | 是否允许调整该列的宽度。 |
| `renderCell` | `(params: GridCellParams) => React.ReactNode` | `undefined` | 自定义渲染单元格内容的函数。 |
| `renderHeader` | `(params: GridColumnHeaderParams) => React.ReactNode` | `undefined` | 自定义渲染表头内容的函数。 |
| `renderEditCell` | `(params: GridEditCellParams) => React.ReactNode` | `undefined` | 自定义渲染编辑状态下单元格内容的函数。 |
| `editable` | `boolean` | `false` | 该列是否可编辑。 |
| `type` | `'string' \| 'number' \| 'date' \| 'boolean' \| 'singleSelect'` | `'string'` | 列的数据类型，影响过滤和排序的行为。 |
| `valueGetter` | `(params: GridValueGetterParams) => any` | `undefined` | 用于从行数据中获取单元格值的函数。 |
| `valueFormatter` | `(value: any) => string` | `undefined` | 用于格式化单元格显示值的函数。 |
| `valueParser` | `(value: any) => any` | `undefined` | 用于解析用户输入值的函数（在编辑时）。 |
| `description` | `string` | `undefined` | 列的描述信息，通常在 tooltip 中显示。 |
| `align` | `'left' \| 'center' \| 'right'` | `'left'` | 单元格内容的对齐方式。 |
| `headerAlign` | `'left' \| 'center' \| 'right'` | `undefined` | 表头内容的对齐方式。 |
| `headerClassName` | `string` | `undefined` | 自定义表头的 CSS 类名。 |
| `cellClassName` | `string \| ((params: GridCellParams) => string)` | `undefined` | 自定义单元格的 CSS 类名。 |

GRAVITY_TRANSLATION_BLOCK_4_END
### 示例

```jsx
import * as React from 'react';
import { DataGrid, GridColDef, GridValueGetterParams } from '@mui/x-data-grid';

const columns: GridColDef[] = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'firstName', headerName: 'First name', width: 150, editable: true },
  { field: 'lastName', headerName: 'Last name', width: 150, editable: true },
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
    valueGetter: (params: GridValueGetterParams) =>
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

GRAVITY_TRANSLATION_BLOCK_5_END
### API

`DataGrid` 组件提供了一个 `apiRef` 属性，允许您通过编程方式与表格进行交互。以下是一些常用的 API 方法：

*   `setRowMode(rowId: GridRowId, mode: GridRowMode)`: 设置指定行的编辑模式。
*   `setCellMode(rowId: GridRowId, field: string, mode: GridCellMode)`: 设置指定单元格的编辑模式。
*   `getRow(rowId: GridRowId)`: 获取指定行的所有数据。
*   `getCellState(rowId: GridRowId, field: string)`: 获取指定单元格的状态。
*   `setFilterModel(model: GridFilterModel)`: 设置表格的过滤模型。
*   `setSortingModel(model: GridSortingModel)`: 设置表格的排序模型。
*   `setPaginationModel(model: GridPaginationModel)`: 设置表格的分页模型。
*   `selectRow(rowId: GridRowId, selection: boolean)`: 选择或取消选择指定行。
*   `selectAllRows()`: 选择所有行。
*   `deselectAllRows()`: 取消选择所有行。
*   `updateRows(rows: GridRowModel[])`: 更新表格中的行数据。
*   `deleteRows(rowIds: GridRowId[])`: 删除表格中的行。
*   `addRow(row: GridRowModel)`: 添加新行到表格。
*   `getColumn(field: string)`: 获取指定列的定义。
*   `setColumnVisibilityModel(model: GridColumnVisibilityModel)`: 设置列的可见性模型。
*   `exportDataAsCsv()`: 将表格数据导出为 CSV 文件。
*   `exportDataAsPrint()`: 将表格数据导出为可打印格式。

您可以通过 `React.useRef` 来获取 `apiRef`：

```jsx
const apiRef = React.useRef(null);

// ...

<DataGrid apiRef={apiRef} />

// ...

// 在其他地方访问 API
if (apiRef.current) {
  apiRef.current.setRowMode('row-1', 'edit');
}
```

GRAVITY_TRANSLATION_BLOCK_6_END
### 自定义组件

您可以使用 `components` 属性来替换 `DataGrid` 的默认组件，以实现更高级的自定义。例如，您可以提供自定义的分页器、工具栏、空数据提示等。

```jsx
import { DataGrid } from '@mui/x-data-grid';
import CustomPagination from './CustomPagination'; // 假设您有一个自定义分页器组件

const MyDataGrid = (props) => {
  return (
    <DataGrid
      {...props}
      components={{
        Pagination: CustomPagination,
      }}
    />
  );
};
```

您还可以使用 `componentsProps` 属性向自定义组件传递 props。

GRAVITY_TRANSLATION_BLOCK_7_END
### 本地化

`localeText` 属性允许您自定义表格中显示的文本。这对于支持多语言非常有用。

```jsx
import { DataGrid } from '@mui/x-data-grid';

const MyDataGridWithChinese = () => {
  const localeText = {
    // ... 您可以在这里覆盖默认的中文文本
    noRowsLabel: '没有找到数据',
    MuiTablePagination: {
      labelRowsPerPage: '每页行数：',
      labelDisplayedRows: ({ from, to, count }) =>
        `${from}-${to} 共 ${count} 行`,
    },
  };

  return (
    <DataGrid
      localeText={localeText}
      // ... 其他 props
    />
  );
};
```

您可以在 [官方文档](https://mui.com/x/api/data-grid/#gridlocaletext) 中找到所有可用的本地化文本选项。

GRAVITY_TRANSLATION_BLOCK_8_END
### 性能优化

对于大型数据集，性能至关重要。以下是一些优化 `DataGrid` 性能的建议：

*   **虚拟化**: `DataGrid` 默认启用了行虚拟化，这意味着只有当前可见的行才会被渲染。
*   **列宽度**: 避免使用过多的固定宽度列，而是利用 `flex` 属性让列能够自适应。
*   **`valueGetter` 和 `valueFormatter`**: 谨慎使用这些函数，尤其是在大型数据集上，因为它们会在每次渲染时被调用。考虑在数据加载时预先计算好这些值。
*   **`shouldComponentUpdate` / `React.memo`**: 如果您正在自定义 `DataGrid` 的子组件，请确保正确使用这些 React 钩子来避免不必要的重渲染。
*   **`apiRef`**: 避免在每次渲染时都通过 `apiRef` 调用方法，而是将其用于需要响应用户交互或特定事件的场景。
*   **分页**: 对于非常大的数据集，使用分页是必不可少的。

GRAVITY_TRANSLATION_BLOCK_9_END
### 状态管理

`DataGrid` 的状态（如过滤、排序、分页、选择）可以通过以下方式进行管理：

*   **受控组件**: 通过 `filterModel`、`sortingModel`、`paginationModel` 和 `on...Change` 回调函数来控制表格的状态。这是推荐的方式，因为它允许您在父组件中管理和同步表格状态。
*   **非受控组件**: 如果不提供这些 props，`DataGrid` 将会管理自己的内部状态。

**示例 (受控组件)**:

```jsx
import * as React from 'react';
import { DataGrid, GridFilterModel, GridSortingModel, GridPaginationModel } from '@mui/x-data-grid';

function ControlledDataGrid() {
  const [filterModel, setFilterModel] = React.useState<GridFilterModel>({});
  const [sortingModel, setSortingModel] = React.useState<GridSortingModel>([
    { field: 'age', sort: 'asc' },
  ]);
  const [paginationModel, setPaginationModel] = React.useState<GridPaginationModel>({
    pageSize: 10,
    page: 0,
  });

  const columns = [
    { field: 'id', headerName: 'ID', width: 90 },
    { field: 'name', headerName: 'Name', width: 150 },
    { field: 'age', headerName: 'Age', type: 'number', width: 110 },
  ];

  const rows = [
    { id: 1, name: 'Alice', age: 30 },
    { id: 2, name: 'Bob', age: 25 },
    { id: 3, name: 'Charlie', age: 35 },
  ];

  return (
    <div style={{ height: 300, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        filterModel={filterModel}
        onFilterModelChange={(newFilterModel) => setFilterModel(newFilterModel)}
        sortingModel={sortingModel}
        onSortingModelChange={(newSortingModel) => setSortingModel(newSortingModel)}
        paginationModel={paginationModel}
        onPaginationModelChange={(newPaginationModel) => setPaginationModel(newPaginationModel)}
        pageSizeOptions={[10, 20, 50]}
      />
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_10_END
### 键盘导航

`DataGrid` 支持丰富的键盘导航，使用户无需鼠标即可高效地操作表格。以下是一些常用的键盘快捷键：

*   **Tab / Shift + Tab**: 在表格元素之间移动焦点。
*   **方向键 (↑ ↓ ← →)**: 在单元格之间移动焦点。
*   **Home / End**: 移动到当前行的第一个/最后一个单元格。
*   **Ctrl + Home / Ctrl + End**: 移动到表格的第一个/最后一个单元格。
*   **Page Up / Page Down**: 向上/向下滚动一页。
*   **Enter**: 进入单元格编辑模式（如果该单元格可编辑）。
*   **Escape**: 退出单元格编辑模式，并撤销更改。
*   **Ctrl + A**: 选择所有行（如果启用了 `checkboxSelection`）。
*   **Spacebar**: 选择/取消选择当前行（如果启用了 `checkboxSelection`）。
*   **F2**: 进入单元格编辑模式（与 Enter 相同）。

GRAVITY_TRANSLATION_BLOCK_11_END
### 事件

`DataGrid` 提供了多种事件，允许您响应用户的交互和表格状态的变化。

*   `onRowClick`: 当用户点击行时触发。
*   `onCellClick`: 当用户点击单元格时触发。
*   `onSelectionModelChange`: 当行选择发生变化时触发。
*   `onFilterModelChange`: 当过滤条件发生变化时触发。
*   `onSortingModelChange`: 当排序条件发生变化时触发。
*   `onPaginationModelChange`: 当分页条件发生变化时触发。
*   `onStateChange`: 当表格的整体状态发生变化时触发。
*   `onRowEditStart`: 当行编辑开始时触发。
*   `onRowEditStop`: 当行编辑结束时触发。
*   `onCellEditStart`: 当单元格编辑开始时触发。
*   `onCellEditStop`: 当单元格编辑结束时触发。
*   `onRowSave`: 当行数据被保存时触发。
*   `onRowCancel`: 当行编辑被取消时触发。
*   `onCellSave`: 当单元格数据被保存时触发。
*   `onCellCancel`: 当单元格编辑被取消时触发。

您可以像这样处理事件：

```jsx
<DataGrid
  rows={rows}
  columns={columns}
  onRowClick={(params) => {
    console.log(`Row clicked: ${params.row.id}`);
  }}
  onSelectionModelChange={(newSelectionModel) => {
    console.log('Selected rows:', newSelectionModel);
  }}
/>
```

GRAVITY_TRANSLATION_BLOCK_12_END
### 样式

您可以使用 `sx` 属性来应用自定义样式到 `DataGrid` 组件的根元素。此外，您还可以通过 `cellClassName` 和 `headerClassName` 属性为特定的单元格和表头应用自定义 CSS 类。

```jsx
<DataGrid
  rows={rows}
  columns={columns}
  sx={{
    boxShadow: 2,
    border: 2,
    borderColor: 'primary.light',
    '& .MuiDataGrid-cell:hover': {
      color: 'primary.main',
    },
  }}
  cellClassName={(params) => {
    if (params.value == null) {
      return '';
    }
    return params.value.toString().includes(' ') ? 'super-app-theme--cell' : '';
  }}
/>
```

您还可以通过 `componentsProps` 来为内部组件（如分页器、工具栏）传递样式相关的 props。

GRAVITY_TRANSLATION_BLOCK_13_END
### 国际化

`DataGrid` 支持国际化，可以通过 `localeText` 属性来配置各种文本标签。

```jsx
import { DataGrid } from '@mui/x-data-grid';

const rows = [
  { id: 1, col1: 'Hello', col2: 'World' },
  { id: 2, col1: 'Data', col2: 'Grid' },
];

const columns = [
  { field: 'col1', headerName: 'Column 1', width: 150 },
  { field: 'col2', headerName: 'Column 2', width: 150 },
];

export default function LocalizedDataGrid() {
  const localeText = {
    // 覆盖默认的英文文本
    toolbarDensity: 'Density',
    toolbarDensityLabel: 'Density',
    toolbarColumns: 'Columns',
    toolbarColumnsLabel: 'Select column',
    toolbarFilters: 'Filters',
    toolbarFiltersLabel: 'Apply filters',
    filterOperatorIs: 'is',
    filterOperatorContains: 'contains',
    filterOperatorStartsWith: 'starts with',
    filterOperatorEndsWith: 'ends with',
    filterOperatorIsAnyOf: 'is any of',
    filterOperatorIsEmpty: 'is empty',
    filterOperatorIsNotEmpty: 'is not empty',
    filterOperatorIsEqual: 'is equal',
    filterOperatorIsNotEqual: 'is not equal',
    filterOperatorIsSuperset: 'is superset of',
    filterOperatorIsSubset: 'is subset of',
    filterOperatorIsAnyIn: 'is any in',
    filterPanelAddFilter: 'Add filter',
    filterPanelDeleteIcon: 'Delete filter',
    filterPanelOperator: 'Operator',
    filterPanelColumns: 'Columns',
    filterPanelInputLabel: 'Input value',
    filterPanelInputPlaceholder: 'Filter value',
    filterPanelTexts: {
       aryl: 'or',
      and: 'and',
    },
    columnMenuUnsort: 'Unsort',
    columnMenuSortAscending: 'Sort ascending',
    columnMenuSortDescending: 'Sort descending',
    columnMenuFilter: 'Filter',
    columnMenuHideColumn: 'Hide column',
    columnMenuShowColumn: 'Show column',
    columnMenuLockColumn: 'Lock column',
    columnMenuUnlockColumn: 'Unlock column',
    toolbarExport: 'Export',
    toolbarExportCSV: 'Export as CSV',
    toolbarExportPrint: 'Export as Print',
    noRowsLabel: 'No rows',
    noResultsOverlayLabel: 'No results found',
    errorOverlayDefaultLabel: 'Something went wrong',
    footerRowCounterText: ({ from, to, count }) =>
      `${from}-${to} of ${count}`,
    footerTotalRowCountText: ({ count }) => `Total: ${count}`,
    footerTotalVisibleRowCountText: ({ count }) => `Visible: ${count}`,
    footerPaginationRowSelected: ({ selectedCount, totalCount }) =>
      `${selectedCount} of ${totalCount} rows selected`,
    // ... 其他本地化文本
  };

  return (
    <div style={{ height: 300, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        localeText={localeText}
      />
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_14_END
### 常见问题解答

**Q: 如何处理大量数据？**
A: 对于大量数据，建议使用分页、列虚拟化和服务器端过滤/排序。

**Q: 如何自定义单元格的渲染？**
A: 使用 `renderCell` 属性，它接受一个函数，该函数返回您想要渲染的 React 节点。

**Q: 如何实现行内编辑？**
A: 设置列的 `editable` 属性为 `true`，并使用 `editMode` 属性（`'row'` 或 `'cell'`）。

**Q: 如何导出表格数据？**
A: `DataGrid` 提供了 `exportDataAsCsv()` 和 `exportDataAsPrint()` 方法，可以通过 `apiRef` 调用。

**Q: 如何处理表格状态的持久化？**
A: 您可以将表格的状态（过滤、排序、分页）存储在浏览器的 `localStorage` 或后端数据库中，并在组件加载时恢复。

GRAVITY_TRANSLATION_BLOCK_15_END
### 总结

`DataGrid` 是一个功能丰富且高度可配置的组件，适用于各种数据展示场景。通过理解其属性、API、事件和自定义选项，您可以构建出满足您特定需求的强大表格。