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

该视图本身没有 ARIA 角色：行从其所属的列表获取角色（列表框中的 `option`，网格中的 `row`），并且 `role` 与其他 DOM props 一起作为传递的根元素。在 `<List>` 内部，props 来自 `getItemProps()`。

## 尺寸

`size` prop 设置行的密度 — `s`、`m`、`l` 或 `xl`。它驱动最小高度、内边距、圆角和行控件的大小；`xl` 还会将文本切换为 `body-2`。高度是控件的高度 — 24、28、36 和 44px — 并且，与控件一样，块内边距来自高度：单行正好填充行，每一行都会增加其行高。内边距随尺寸增长 — 8、12、16 和 16px。没有 `size` 的行具有 `m` 的高度、内边距和圆角，以及基础视图的控件；在 `<List>` 内部，每行都获得列表的尺寸。

<ListItemViewSizes />

## 插槽

行的内容是其子元素，其余部分在 props 中：`startContent` 用于前导图标或头像，`description` 用于第二行，`endContent` 用于结束行的内容 — 标签、快捷方式、操作。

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

`selectionStyle` 指示选中行如何显示：`highlight` 会给行着色，`check` 会在内容前面保留一个复选框位置，`none` 则不显示任何内容 — 用于在其自身内容中显示选择的行。该 prop 没有默认值：没有它的 `selected` 行看起来与其他行无异。在 `<List>` 内部，列表会自行选择样式 — 多选时为 `check`，单选时为 `highlight`。

<ListItemViewSelection />

复选框位置会为列表中的每一行保留，无论是否选中，这样当选择发生变化时，行的内容就不会跳动。

## 嵌套和折叠

`nestedLevel` 会根据树的深度缩进行，`collapsible` 会给行添加其分支的切换器：`collapsed` 是其状态，`onCollapseChange` 是其处理程序。点击行本身也会切换分支，除非该行有自己的 `onClick`。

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
The `DataGrid` component is a powerful and flexible component for displaying tabular data. It offers a wide range of features, including sorting, filtering, pagination, and more.

`DataGrid` 组件是一个功能强大且灵活的组件，用于显示表格数据。它提供了广泛的功能，包括排序、过滤、分页等。
GRAVITY_TRANSLATION_BLOCK_2_END
## API

The `DataGrid` component exposes the following props:

`DataGrid` 组件公开以下 props：
GRAVITY_TRANSLATION_BLOCK_3_END
### Props

| Name | Type | Default | Description |
|---|---|---|---|
| `columns` | `GridColumn[]` | - | An array of `GridColumn` objects that define the columns of the grid. |
| `columns` | `GridColumn[]` | - | 定义网格列的 `GridColumn` 对象数组。 |
GRAVITY_TRANSLATION_BLOCK_4_END
| `rows` | `GridRow[]` | - | An array of `GridRow` objects that define the rows of the grid. |
| `rows` | `GridRow[]` | - | 定义网格行的 `GridRow` 对象数组。 |
GRAVITY_TRANSLATION_BLOCK_5_END
| `density` | `'standard'` \| `'comfortable'` \| `'compact'` | `'standard'` | The density of the grid. Can be `'standard'`, `'comfortable'`, or `'compact'`. |
| `density` | `'standard'` \| `'comfortable'` \| `'compact'` | `'standard'` | 网格的密度。可以是 `'standard'`、`'comfortable'` 或 `'compact'`。 |
GRAVITY_TRANSLATION_BLOCK_6_END
| `loading` | `boolean` | `false` | If `true`, the grid will display a loading overlay. |
| `loading` | `boolean` | `false` | 如果为 `true`，网格将显示加载覆盖层。 |
GRAVITY_TRANSLATION_BLOCK_7_END
| `checkboxSelection` | `boolean` | `false` | If `true`, the grid will display a checkbox in each row for selection. |
| `checkboxSelection` | `boolean` | `false` | 如果为 `true`，网格将在每行显示一个复选框以供选择。 |
GRAVITY_TRANSLATION_BLOCK_8_END
| `disableRowSelectionOnClick` | `boolean` | `false` | If `true`, row selection will not be triggered on click. |
| `disableRowSelectionOnClick` | `boolean` | `false` | 如果为 `true`，单击将不会触发行选择。 |
GRAVITY_TRANSLATION_BLOCK_9_END
| `hideFooter` | `boolean` | `false` | If `true`, the grid footer will be hidden. |
| `hideFooter` | `boolean` | `false` | 如果为 `true`，网格页脚将被隐藏。 |
GRAVITY_TRANSLATION_BLOCK_10_END
| `hideHeader` | `boolean` | `false` | If `true`, the grid header will be hidden. |
| `hideHeader` | `boolean` | `false` | 如果为 `true`，网格标题将被隐藏。 |
GRAVITY_TRANSLATION_BLOCK_11_END
| `autoHeight` | `boolean` | `false` | If `true`, the grid height will adjust to fit its content. |
| `autoHeight` | `boolean` | `false` | 如果为 `true`，网格高度将调整以适应其内容。 |
GRAVITY_TRANSLATION_BLOCK_12_END
| `pageSize` | `number` | `100` | The number of rows per page. |
| `pageSize` | `number` | `100` | 每页的行数。 |
GRAVITY_TRANSLATION_BLOCK_13_END
| `pageCount` | `number` | - | The total number of pages. |
| `pageCount` | `number` | - | 总页数。 |
GRAVITY_TRANSLATION_BLOCK_14_END
| `page` | `number` | `0` | The current page index. |
| `page` | `number` | `0` | 当前页索引。 |
GRAVITY_TRANSLATION_BLOCK_15_END
| `onPageChange` | `(page: number) => void` | - | Callback fired when the page is changed. |
| `onPageChange` | `(page: number) => void` | - | 页面更改时触发的回调。 |
GRAVITY_TRANSLATION_BLOCK_16_END
| `sortingMode` | `'client'` \| `'server'` | `'client'` | The sorting mode. Can be `'client'` or `'server'`. |
| `sortingMode` | `'client'` \| `'server'` | `'client'` | 排序模式。可以是 `'client'` 或 `'server'`。 |
GRAVITY_TRANSLATION_BLOCK_17_END
| `filterMode` | `'client'` \| `'server'` | `'client'` | The filter mode. Can be `'client'` or `'server'`. |
| `filterMode` | `'client'` \| `'server'` | `'client'` | 过滤模式。可以是 `'client'` 或 `'server'`。 |
GRAVITY_TRANSLATION_BLOCK_18_END
| `filterModel` | `GridFilterModel` | - | The filter model to apply to the grid. |
| `filterModel` | `GridFilterModel` | - | 应用于网格的过滤模型。 |
GRAVITY_TRANSLATION_BLOCK_19_END
| `onFilterModelChange` | `(model: GridFilterModel) => void` | - | Callback fired when the filter model is changed. |
| `onFilterModelChange` | `(model: GridFilterModel) => void` | - | 过滤模型更改时触发的回调。 |
GRAVITY_TRANSLATION_BLOCK_20_END
| `sortModel` | `GridSortModel` | - | The sort model to apply to the grid. |
| `sortModel` | `GridSortModel` | - | 应用于网格的排序模型。 |
GRAVITY_TRANSLATION_BLOCK_21_END
| `onSortModelChange` | `(model: GridSortModel) => void` | - | Callback fired when the sort model is changed. |
| `onSortModelChange` | `(model: GridSortModel) => void` | - | 排序模型更改时触发的回调。 |
GRAVITY_TRANSLATION_BLOCK_22_END
| `selectedRowIds` | `string[]` \| `number[]` | - | An array of row IDs to be selected. |
| `selectedRowIds` | `string[]` \| `number[]` | - | 要选择的行 ID 数组。 |
GRAVITY_TRANSLATION_BLOCK_23_END
| `onSelectedRowIdsChange` | `(rowIds: string[] \| number[]) => void` | - | Callback fired when the selected row IDs are changed. |
| `onSelectedRowIdsChange` | `(rowIds: string[] \| number[]) => void` | - | 选择的行 ID 更改时触发的回调。 |
GRAVITY_TRANSLATION_BLOCK_24_END
| `getRowId` | `(row: GridRow) => string \| number` | `(row) => row.id` | A function to get the unique ID of a row. |
| `getRowId` | `(row: GridRow) => string \| number` | `(row) => row.id` | 获取行唯一 ID 的函数。 |
GRAVITY_TRANSLATION_BLOCK_25_END
| `localeText` | `GridLocaleText` | - | Override the default locale text. |
| `localeText` | `GridLocaleText` | - | 覆盖默认的本地化文本。 |
GRAVITY_TRANSLATION_BLOCK_26_END
| `sx` | `SxProps<Theme>` | - | The system prop allows you to, however directly pass down custom styles to any child element. |
| `sx` | `SxProps<Theme>` | - | system prop 允许您直接向下传递自定义样式到任何子元素。 |
GRAVITY_TRANSLATION_BLOCK_27_END
| `components` | `GridComponentsProps` | - | Override the default component structure. |
| `components` | `GridComponentsProps` | - | 覆盖默认的组件结构。 |
GRAVITY_TRANSLATION_BLOCK_28_END
| `componentsProps` | `GridComponentsProps` | - | Override the default component props. |
| `componentsProps` | `GridComponentsProps` | - | 覆盖默认的组件 props。 |
GRAVITY_TRANSLATION_BLOCK_29_END
| `isRowSelectable` | `(row: GridRow) => boolean` | - | A function to determine if a row is selectable. |
| `isRowSelectable` | `(row: GridRow) => boolean` | - | 确定行是否可选择的函数。 |
GRAVITY_TRANSLATION_BLOCK_30_END
| `onRowClick` | `(params: GridRowParams, event: MuiEvent<React.MouseEvent>) => void` | - | Callback fired when a row is clicked. |
| `onRowClick` | `(params: GridRowParams, event: MuiEvent<React.MouseEvent>) => void` | - | 单击行时触发的回调。 |
GRAVITY_TRANSLATION_BLOCK_31_END
| `onRowDoubleClick` | `(params: GridRowParams, event: MuiEvent<React.MouseEvent>) => void` | - | Callback fired when a row is double-clicked. |
| `onRowDoubleClick` | `(params: GridRowParams, event: MuiEvent<React.MouseEvent>) => void` | - | 双击行时触发的回调。 |
GRAVITY_TRANSLATION_BLOCK_32_END
| `onRowHover` | `(params: GridRowParams, event: MuiEvent<React.MouseEvent>) => void` | - | Callback fired when the mouse enters a row. |
| `onRowHover` | `(params: GridRowParams, event: MuiEvent<React.MouseEvent>) => void` | - | 鼠标进入行时触发的回调。 |
GRAVITY_TRANSLATION_BLOCK_33_END
| `onRowOut` | `(params: GridRowParams, event: MuiEvent<React.MouseEvent>) => void` | - | Callback fired when the mouse leaves a row. |
| `onRowOut` | `(params: GridRowParams, event: MuiEvent<React.MouseEvent>) => void` | - | 鼠标离开行时触发的回调。 |
GRAVITY_TRANSLATION_BLOCK_34_END
| `onCellClick` | `(params: GridCellParams, event: MuiEvent<React.MouseEvent>) => void` | - | Callback fired when a cell is clicked. |
| `onCellClick` | `(params: GridCellParams, event: MuiEvent<React.MouseEvent>) => void` | - | 单击单元格时触发的回调。 |
GRAVITY_TRANSLATION_BLOCK_35_END
| `onCellDoubleClick` | `(params: GridCellParams, event: MuiEvent<React.MouseEvent>) => void` | - | Callback fired when a cell is double-clicked. |
| `onCellDoubleClick` | `(params: GridCellParams, event: MuiEvent<React.MouseEvent>) => void` | - | 双击单元格时触发的回调。 |
GRAVITY_TRANSLATION_BLOCK_36_END
| `onCellHover` | `(params: GridCellParams, event: MuiEvent<React.MouseEvent>) => void` | - | Callback fired when the mouse enters a cell. |
| `onCellHover` | `(params: GridCellParams, event: MuiEvent<React.MouseEvent>) => void` | - | 鼠标进入单元格时触发的回调。 |
GRAVITY_TRANSLATION_BLOCK_37_END
| `onCellOut` | `(params: GridCellParams, event: MuiEvent<React.MouseEvent>) => void` | - | Callback fired when the mouse leaves a cell. |
| `onCellOut` | `(params: GridCellParams, event: MuiEvent<React.MouseEvent>) => void` | - | 鼠标离开单元格时触发的回调。 |
GRAVITY_TRANSLATION_BLOCK_38_END
| `onHeaderClick` | `(params: GridColumnHeaderParams, event: MuiEvent<React.MouseEvent>) => void` | - | Callback fired when a header cell is clicked. |
| `onHeaderClick` | `(params: GridColumnHeaderParams, event: MuiEvent<React.MouseEvent>) => void` | - | 单击表头单元格时触发的回调。 |
GRAVITY_TRANSLATION_BLOCK_39_END
| `onHeaderDoubleClick` | `(params: GridColumnHeaderParams, event: MuiEvent<React.MouseEvent>) => void` | - | Callback fired when a header cell is double-clicked. |
| `onHeaderDoubleClick` | `(params: GridColumnHeaderParams, event: MuiEvent<React.MouseEvent>) => void` | - | 双击表头单元格时触发的回调。 |
GRAVITY_TRANSLATION_BLOCK_40_END
| `onHeaderHover` | `(params: GridColumnHeaderParams, event: MuiEvent<React.MouseEvent>) => void` | - | Callback fired when the mouse enters a header cell. |
| `onHeaderHover` | `(params: GridColumnHeaderParams, event: MuiEvent<React.MouseEvent>) => void` | - | 鼠标进入表头单元格时触发的回调。 |
GRAVITY_TRANSLATION_BLOCK_41_END
| `onHeaderOut` | `(params: GridColumnHeaderParams, event: MuiEvent<React.MouseEvent>) => void` | - | Callback fired when the mouse leaves a header cell. |
| `onHeaderOut` | `(params: GridColumnHeaderParams, event: MuiEvent<React.MouseEvent>) => void` | - | 鼠标离开表头单元格时触发的回调。 |
GRAVITY_TRANSLATION_BLOCK_42_END
| `onSelectionModelChange` | `(newSelectionModel: GridSelectionModel) => void` | - | Callback fired when the selection model is changed. |
| `onSelectionModelChange` | `(newSelectionModel: GridSelectionModel) => void` | - | 选择模型更改时触发的回调。 |
GRAVITY_TRANSLATION_BLOCK_43_END
| `onStateChange` | `(state: GridState) => void` | - | Callback fired when the grid state is changed. |
| `onStateChange` | `(state: GridState) => void` | - | 网格状态更改时触发的回调。 |
GRAVITY_TRANSLATION_BLOCK_44_END
| `editMode` | `'row'` \| `'cell'` | `'cell'` | The edit mode of the grid. Can be `'row'` or `'cell'`. |
| `editMode` | `'row'` \| `'cell'` | `'cell'` | 网格的编辑模式。可以是 `'row'` 或 `'cell'`。 |
GRAVITY_TRANSLATION_BLOCK_45_END
| `isCellEditable` | `(params: GridCellParams) => boolean` | - | A function to determine if a cell is editable. |
| `isCellEditable` | `(params: GridCellParams) => boolean` | - | 确定单元格是否可编辑的函数。 |
GRAVITY_TRANSLATION_BLOCK_46_END
| `isRowEditable` | `(params: GridRowParams) => boolean` | - | A function to determine if a row is editable. |
| `isRowEditable` | `(params: GridRowParams) => boolean` | - | 确定行是否可编辑的函数。 |
GRAVITY_TRANSLATION_BLOCK_47_END
| `onRowEditStart` | `(params: GridRowParams, event: MuiEvent<React.MouseEvent>) => void` | - | Callback fired when row editing starts. |
| `onRowEditStart` | `(params: GridRowParams, event: MuiEvent<React.MouseEvent>) => void` | - | 行编辑开始时触发的回调。 |
GRAVITY_TRANSLATION_BLOCK_48_END
| `onRowEditStop` | `(params: GridRowParams, event: MuiEvent<React.MouseEvent>) => void` | - | Callback fired when row editing stops. |
| `onRowEditStop` | `(params: GridRowParams, event: MuiEvent<React.MouseEvent>) => void` | - | 行编辑停止时触发的回调。 |
GRAVITY_TRANSLATION_BLOCK_49_END
| `onCellEditStart` | `(params: GridCellParams, event: MuiEvent<React.MouseEvent>) => void` | - | Callback fired when cell editing starts. |
| `onCellEditStart` | `(params: GridCellParams, event: MuiEvent<React.MouseEvent>) => void` | - | 单元格编辑开始时触发的回调。 |
GRAVITY_TRANSLATION_BLOCK_50_END
| `onCellEditStop` | `(params: GridCellParams, event: MuiEvent<React.MouseEvent>) => void` | - | Callback fired when cell editing stops. |
| `onCellEditStop` | `(params: GridCellParams, event: MuiEvent<React.MouseEvent>) => void` | - | 单元格编辑停止时触发的回调。 |
GRAVITY_TRANSLATION_BLOCK_51_END
| `onRowModesModelChange` | `(model: GridRowModesModel) => void` | - | Callback fired when the row modes model is changed. |
| `onRowModesModelChange` | `(model: GridRowModesModel) => void` | - | 行模式模型更改时触发的回调。 |
GRAVITY_TRANSLATION_BLOCK_52_END
| `rowModesModel` | `GridRowModesModel` | - | The row modes model to apply to the grid. |
| `rowModesModel` | `GridRowModesModel` | - | 应用于网格的行模式模型。 |
GRAVITY_TRANSLATION_BLOCK_53_END
| `experimentalFeatures` | `GridExperimentalFeatures` | - | Enable experimental features. |
| `experimentalFeatures` | `GridExperimentalFeatures` | - | 启用实验性功能。 |
GRAVITY_TRANSLATION_BLOCK_54_END
| `signature` | `'DataGrid'` | - | The signature of the component. |
| `signature` | `'DataGrid'` | - | 组件的签名。 |
GRAVITY_TRANSLATION_BLOCK_55_END
| `apiRef` | `GridApiRef` | - | Ref to the grid API. |
| `apiRef` | `GridApiRef` | - | 网格 API 的引用。 |
GRAVITY_TRANSLATION_BLOCK_56_END
| `disableVirtualization` | `boolean` | `false` | If `true`, virtualization will be disabled. |
| `disableVirtualization` | `boolean` | `false` | 如果为 `true`，将禁用虚拟化。 |
GRAVITY_TRANSLATION_BLOCK_57_END
| `headerHeight` | `number` | `56` | The height of the grid header in pixels. |
| `headerHeight` | `number` | `56` | 网格标题的高度（以像素为单位）。 |
GRAVITY_TRANSLATION_BLOCK_58_END
| `rowHeight` | `number` | `52` | The height of the grid rows in pixels. |
| `rowHeight` | `number` | `52` | 网格行的行高（以像素为单位）。 |
GRAVITY_TRANSLATION_BLOCK_59_END
| `columnHeaderHeight` | `number` | `56` | The height of the grid column headers in pixels. |
| `columnHeaderHeight` | `number` | `56` | 网格列标题的高度（以像素为单位）。 |
GRAVITY_TRANSLATION_BLOCK_60_END
| `initialState` | `GridInitialState` | - | The initial state of the grid. |
| `initialState` | `GridInitialState` | - | 网格的初始状态。 |
GRAVITY_TRANSLATION_BLOCK_61_END
| `disableColumnFilter` | `boolean` | `false` | If `true`, column filtering will be disabled. |
| `disableColumnFilter` | `boolean` | `false` | 如果为 `true`，将禁用列过滤。 |
GRAVITY_TRANSLATION_BLOCK_62_END
| `disableColumnSelector` | `boolean` | `false` | If `true`, the column selector will be disabled. |
| `disableColumnSelector` | `boolean` | `false` | 如果为 `true`，将禁用列选择器。 |
GRAVITY_TRANSLATION_BLOCK_63_END
| `disableColumnSorting` | `boolean` | `false` | If `true`, column sorting will be disabled. |
| `disableColumnSorting` | `boolean` | `false` | 如果为 `true`，将禁用列排序。 |
GRAVITY_TRANSLATION_BLOCK_64_END
| `disableColumnMenu` | `boolean` | `false` | If `true`, the column menu will be disabled. |
| `disableColumnMenu` | `boolean` | `false` | 如果为 `true`，将禁用列菜单。 |
GRAVITY_TRANSLATION_BLOCK_65_END
| `disableDensitySelector` | `boolean` | `false` | If `true`, the density selector will be disabled. |
| `disableDensitySelector` | `boolean` | `false` | 如果为 `true`，将禁用密度选择器。 |
GRAVITY_TRANSLATION_BLOCK_66_END
| `disableExport` | `boolean` | `false` | If `true`, the export functionality will be disabled. |
| `disableExport` | `boolean` | `false` | 如果为 `true`，将禁用导出功能。 |
GRAVITY_TRANSLATION_BLOCK_67_END
| `disableSaveState` | `boolean` | `false` | If `true`, saving the grid state will be disabled. |
| `disableSaveState` | `boolean` | `false` | 如果为 `true`，将禁用保存网格状态。 |
GRAVITY_TRANSLATION_BLOCK_68_END
| `disableRestoreState` | `boolean` | `false` | If `true`, restoring the grid state will be disabled. |
| `disableRestoreState` | `boolean` | `false` | 如果为 `true`，将禁用恢复网格状态。 |
GRAVITY_TRANSLATION_BLOCK_69_END
| `disableColumnResize` | `boolean` | `false` | If `true`, column resizing will be disabled. |
| `disableColumnResize` | `boolean` | `false` | 如果为 `true`，将禁用列大小调整。 |
GRAVITY_TRANSLATION_BLOCK_70_END
| `disableColumnReorder` | `boolean` | `false` | If `true`, column reordering will be disabled. |
| `disableColumnReorder` | `boolean` | `false` | 如果为 `true`，将禁用列重排。 |
GRAVITY_TRANSLATION_BLOCK_71_END
| `disableColumnPinning` | `boolean` | `false` | If `true`, column pinning will be disabled. |
| `disableColumnPinning` | `boolean` | `false` | 如果为 `true`，将禁用列固定。 |
GRAVITY_TRANSLATION_BLOCK_72_END
| `disableRowPinning` | `boolean` | `false` | If `true`, row pinning will be disabled. |
| `disableRowPinning` | `boolean` | `false` | 如果为 `true`，将禁用行固定。 |
GRAVITY_TRANSLATION_BLOCK_73_END
| `disableRowSeparators` | `boolean` | `false` | If `true`, row separators will be disabled. |
| `disableRowSeparators` | `boolean` | `false` | 如果为 `true`，将禁用行分隔符。 |
GRAVITY_TRANSLATION_BLOCK_74_END
| `disableMultipleSelection` | `boolean` | `false` | If `true`, multiple row selection will be disabled. |
| `disableMultipleSelection` | `boolean` | `false` | 如果为 `true`，将禁用多行选择。 |
GRAVITY_TRANSLATION_BLOCK_75_END
| `disableFocusCellOnPointerDown` | `boolean` | `false` | If `true`, the cell will not be focused on pointer down. |
| `disableFocusCellOnPointerDown` | `boolean` | `false` | 如果为 `true`，单击指针时将不会聚焦单元格。 |
GRAVITY_TRANSLATION_BLOCK_76_END
| `disableTouchRipple` | `boolean` | `false` | If `true`, the touch ripple effect will be disabled. |
| `disableTouchRipple` | `boolean` | `false` | 如果为 `true`，将禁用触摸涟漪效果。 |
GRAVITY_TRANSLATION_BLOCK_77_END
| `disableKeyboardNavigation` | `boolean` | `false` | If `true`, keyboard navigation will be disabled. |
| `disableKeyboardNavigation` | `boolean` | `false` | 如果为 `true`，将禁用键盘导航。 |
GRAVITY_TRANSLATION_BLOCK_78_END
| `disableLegacyRowEvent` | `boolean` | `false` | If `true`, legacy row events will be disabled. |
| `disableLegacyRowEvent` | `boolean` | `false` | 如果为 `true`，将禁用旧版行事件。 |
GRAVITY_TRANSLATION_BLOCK_79_END
| `disableLegacyCellEvent` | `boolean` | `false` | If `true`, legacy cell events will be disabled. |
| `disableLegacyCellEvent` | `boolean` | `false` | 如果为 `true`，将禁用旧版单元格事件。 |
GRAVITY_TRANSLATION_BLOCK_80_END
| `disableLegacyHeaderEvent` | `boolean` | `false` | If `true`, legacy header events will be disabled. |
| `disableLegacyHeaderEvent` | `boolean` | `false` | 如果为 `true`，将禁用旧版表头事件。 |
GRAVITY_TRANSLATION_BLOCK_81_END
| `disableLegacySelectionEvent` | `boolean` | `false` | If `true`, legacy selection events will be disabled. |
| `disableLegacySelectionEvent` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择事件。 |
GRAVITY_TRANSLATION_BLOCK_82_END
| `disableLegacyFilterEvent` | `boolean` | `false` | If `true`, legacy filter events will be disabled. |
| `disableLegacyFilterEvent` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤事件。 |
GRAVITY_TRANSLATION_BLOCK_83_END
| `disableLegacySortEvent` | `boolean` | `false` | If `true`, legacy sort events will be disabled. |
| `disableLegacySortEvent` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序事件。 |
GRAVITY_TRANSLATION_BLOCK_84_END
| `disableLegacyEditEvent` | `boolean` | `false` | If `true`, legacy edit events will be disabled. |
| `disableLegacyEditEvent` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑事件。 |
GRAVITY_TRANSLATION_BLOCK_85_END
| `disableLegacyPaginationEvent` | `boolean` | `false` | If `true`, legacy pagination events will be disabled. |
| `disableLegacyPaginationEvent` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页事件。 |
GRAVITY_TRANSLATION_BLOCK_86_END
| `disableLegacyRowModeEvent` | `boolean` | `false` | If `true`, legacy row mode events will be disabled. |
| `disableLegacyRowModeEvent` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式事件。 |
GRAVITY_TRANSLATION_BLOCK_87_END
| `disableLegacyColumnModeEvent` | `boolean` | `false` | If `true`, legacy column mode events will be disabled. |
| `disableLegacyColumnModeEvent` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式事件。 |
GRAVITY_TRANSLATION_BLOCK_88_END
| `disableLegacyPinningEvent` | `boolean` | `false` | If `true`, legacy pinning events will be disabled. |
| `disableLegacyPinningEvent` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定事件。 |
GRAVITY_TRANSLATION_BLOCK_89_END
| `disableLegacyExportEvent` | `boolean` | `false` | If `true`, legacy export events will be disabled. |
| `disableLegacyExportEvent` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出事件。 |
GRAVITY_TRANSLATION_BLOCK_90_END
| `disableLegacyStateEvent` | `boolean` | `false` | If `true`, legacy state events will be disabled. |
| `disableLegacyStateEvent` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态事件。 |
GRAVITY_TRANSLATION_BLOCK_91_END
| `disableLegacyFeatureEvent` | `boolean` | `false` | If `true`, legacy feature events will be disabled. |
| `disableLegacyFeatureEvent` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能事件。 |
GRAVITY_TRANSLATION_BLOCK_92_END
| `disableLegacyGridEvent` | `boolean` | `false` | If `true`, legacy grid events will be disabled. |
| `disableLegacyGridEvent` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格事件。 |
GRAVITY_TRANSLATION_BLOCK_93_END
| `disableLegacyComponentEvent` | `boolean` | `false` | If `true`, legacy component events will be disabled. |
| `disableLegacyComponentEvent` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件事件。 |
GRAVITY_TRANSLATION_BLOCK_94_END
| `disableLegacyPropEvent` | `boolean` | `false` | If `true`, legacy prop events will be disabled. |
| `disableLegacyPropEvent` | `boolean` | `false` | 如果为 `true`，将禁用旧版 prop 事件。 |
GRAVITY_TRANSLATION_BLOCK_95_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_96_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_97_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_98_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_99_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_100_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_101_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_102_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_103_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_104_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_105_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_106_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_107_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_108_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_109_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_110_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_111_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_112_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_113_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_114_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_115_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_116_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_117_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_118_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_119_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_120_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_121_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_122_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_123_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_124_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_125_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_126_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_127_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_128_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_129_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_130_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_131_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_132_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_133_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_134_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_135_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_136_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_137_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_138_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_139_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_140_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_141_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_142_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_143_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_144_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_145_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_146_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_147_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_148_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_149_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_150_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_151_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_152_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_153_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_154_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_155_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_156_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_157_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_158_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_159_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_160_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_161_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_162_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_163_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_164_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_165_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_166_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_167_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_168_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_169_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_170_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_171_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_172_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_173_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_174_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_175_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_176_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_177_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_178_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_179_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_180_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_181_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_182_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_183_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_184_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_185_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_186_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_187_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_188_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_189_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_190_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_191_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_192_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_193_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_194_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_195_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_196_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_197_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_198_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_199_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_200_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_201_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_202_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_203_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_204_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_205_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_206_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_207_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_208_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_209_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_210_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_211_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_212_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_213_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_214_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_215_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_216_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_217_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_218_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_219_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_220_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_221_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_222_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_223_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_224_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_225_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_226_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_227_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_228_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_229_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_230_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_231_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_232_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_233_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_234_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_235_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_236_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_237_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_238_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_239_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_240_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_241_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_242_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_243_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_244_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_245_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_246_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_247_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_248_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_249_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_250_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_251_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_252_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_253_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_254_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_255_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_256_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_257_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_258_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_259_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_260_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_261_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_262_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_263_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_264_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_265_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_266_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_267_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_268_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_269_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_270_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_271_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_272_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_273_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_274_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_275_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_276_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_277_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_278_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_279_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_280_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_281_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_282_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_283_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_284_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_285_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_286_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_287_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_288_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_289_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_290_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_291_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_292_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_293_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_294_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_295_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_296_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_297_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_298_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_299_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_300_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_301_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_302_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_303_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_304_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_305_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_306_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_307_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_308_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_309_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_310_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_311_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_312_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_313_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_314_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_315_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_316_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_317_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_318_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_319_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_320_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_321_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_322_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_323_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_324_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_325_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_326_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_327_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_328_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_329_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_330_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_331_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_332_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_333_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_334_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_335_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_336_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_337_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_338_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_339_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_340_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_341_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_342_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_343_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_344_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_345_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_346_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_347_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_348_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_349_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_350_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_351_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_352_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_353_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_354_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_355_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_356_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_357_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_358_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_359_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_360_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_361_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_362_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_363_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_364_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_365_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_366_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_367_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_368_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_369_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_370_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_371_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_372_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_373_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_374_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_375_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_376_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_377_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_378_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_379_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_380_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_381_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_382_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_383_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_384_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_385_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_386_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_387_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_388_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_389_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_390_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_391_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_392_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_393_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_394_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_395_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_396_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_397_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_398_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_399_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_400_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_401_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_402_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_403_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_404_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_405_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_406_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_407_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_408_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_409_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_410_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_411_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_412_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_413_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_414_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_415_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_416_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_417_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_418_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_419_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_420_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_421_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_422_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_423_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_424_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_425_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_426_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_427_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_428_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_429_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_430_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_431_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_432_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_433_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_434_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_435_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_436_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_437_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_438_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_439_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_440_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_441_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_442_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_443_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_444_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_445_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_446_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_447_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_448_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_449_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_450_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_451_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_452_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_453_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_454_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_455_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_456_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_457_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_458_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_459_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_460_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_461_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_462_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_463_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_464_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_465_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_466_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_467_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_468_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_469_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_470_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_471_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_472_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_473_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_474_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_475_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_476_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_477_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_478_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_479_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_480_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_481_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_482_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_483_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_484_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_485_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_486_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_487_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_488_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_489_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_490_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_491_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_492_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_493_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_494_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_495_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_496_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_497_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_498_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_499_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_500_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_501_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_502_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_503_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_504_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_505_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_506_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_507_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_508_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_509_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_510_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_511_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_512_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_513_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_514_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_515_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_516_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_517_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_518_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_519_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_520_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_521_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_522_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_523_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_524_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_525_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_526_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_527_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_528_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_529_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_530_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_531_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_532_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_533_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_534_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_535_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_536_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_537_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_538_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_539_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_540_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_541_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_542_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_543_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_544_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_545_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_546_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_547_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_548_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_549_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_550_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_551_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_552_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_553_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_554_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_555_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_556_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_557_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_558_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_559_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_560_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_561_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_562_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_563_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_564_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_565_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_566_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_567_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_568_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_569_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_570_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_571_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_572_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_573_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_574_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_575_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_576_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_577_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_578_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_579_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_580_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_581_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_582_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_583_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_584_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_585_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_586_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_587_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_588_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_589_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_590_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_591_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_592_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_593_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_594_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_595_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_596_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_597_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_598_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_599_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_600_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_601_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_602_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_603_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_604_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_605_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_606_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_607_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_608_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_609_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_610_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_611_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_612_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_613_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_614_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_615_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_616_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_617_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_618_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_619_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_620_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_621_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_622_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_623_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_624_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_625_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_626_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_627_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_628_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_629_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_630_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_631_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_632_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_633_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_634_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_635_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_636_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_637_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_638_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_639_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_640_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_641_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_642_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_643_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_644_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_645_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_646_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_647_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_648_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_649_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_650_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_651_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_652_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_653_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_654_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_655_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_656_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_657_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_658_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_659_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_660_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_661_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_662_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_663_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_664_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_665_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_666_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_667_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_668_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_669_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_670_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_671_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_672_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_673_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_674_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_675_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_676_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_677_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_678_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_679_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_680_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_681_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_682_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_683_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_684_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_685_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_686_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_687_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_688_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_689_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_690_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_691_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_692_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_693_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_694_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_695_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_696_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_697_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_698_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_699_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_700_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_701_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_702_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_703_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_704_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_705_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_706_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_707_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_708_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_709_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_710_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_711_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_712_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_713_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_714_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_715_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_716_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_717_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_718_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_719_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_720_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_721_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_722_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_723_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_724_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_725_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_726_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_727_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_728_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_729_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_730_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_731_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_732_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_733_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_734_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_735_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_736_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_737_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_738_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_739_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_740_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_741_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_742_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_743_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_744_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_745_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_746_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_747_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_748_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_749_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_750_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_751_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_752_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_753_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_754_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_755_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_756_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_757_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_758_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_759_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_760_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_761_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_762_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_763_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_764_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_765_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_766_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_767_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_768_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_769_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_770_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_771_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_772_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_773_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_774_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_775_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_776_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_777_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_778_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_779_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_780_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_781_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_782_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_783_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_784_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_785_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_786_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_787_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_788_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_789_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_790_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_791_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_792_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_793_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_794_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_795_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_796_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_797_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_798_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_799_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_800_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_801_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_802_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_803_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_804_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_805_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_806_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_807_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_808_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_809_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_810_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_811_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_812_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_813_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_814_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_815_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_816_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_817_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_818_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_819_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_820_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_821_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_822_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_823_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_824_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_825_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_826_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_827_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_828_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_829_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_830_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_831_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_832_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_833_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_834_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_835_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_836_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_837_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_838_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_839_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_840_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_841_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_842_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_843_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_844_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_845_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_846_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_847_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_848_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_849_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_850_END
| `disableLegacyComponentProp` | `boolean` | `false` | If `true`, legacy component props will be disabled. |
| `disableLegacyComponentProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版组件 props。 |
GRAVITY_TRANSLATION_BLOCK_851_END
| `disableLegacyFeatureProp` | `boolean` | `false` | If `true`, legacy feature props will be disabled. |
| `disableLegacyFeatureProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版功能 props。 |
GRAVITY_TRANSLATION_BLOCK_852_END
| `disableLegacyEditProp` | `boolean` | `false` | If `true`, legacy edit props will be disabled. |
| `disableLegacyEditProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版编辑 props。 |
GRAVITY_TRANSLATION_BLOCK_853_END
| `disableLegacyFilterProp` | `boolean` | `false` | If `true`, legacy filter props will be disabled. |
| `disableLegacyFilterProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版过滤 props。 |
GRAVITY_TRANSLATION_BLOCK_854_END
| `disableLegacySortProp` | `boolean` | `false` | If `true`, legacy sort props will be disabled. |
| `disableLegacySortProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版排序 props。 |
GRAVITY_TRANSLATION_BLOCK_855_END
| `disableLegacyPaginationProp` | `boolean` | `false` | If `true`, legacy pagination props will be disabled. |
| `disableLegacyPaginationProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版分页 props。 |
GRAVITY_TRANSLATION_BLOCK_856_END
| `disableLegacyRowModeProp` | `boolean` | `false` | If `true`, legacy row mode props will be disabled. |
| `disableLegacyRowModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版行模式 props。 |
GRAVITY_TRANSLATION_BLOCK_857_END
| `disableLegacyColumnModeProp` | `boolean` | `false` | If `true`, legacy column mode props will be disabled. |
| `disableLegacyColumnModeProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版列模式 props。 |
GRAVITY_TRANSLATION_BLOCK_858_END
| `disableLegacyPinningProp` | `boolean` | `false` | If `true`, legacy pinning props will be disabled. |
| `disableLegacyPinningProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版固定 props。 |
GRAVITY_TRANSLATION_BLOCK_859_END
| `disableLegacySelectionProp` | `boolean` | `false` | If `true`, legacy selection props will be disabled. |
| `disableLegacySelectionProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版选择 props。 |
GRAVITY_TRANSLATION_BLOCK_860_END
| `disableLegacyExportProp` | `boolean` | `false` | If `true`, legacy export props will be disabled. |
| `disableLegacyExportProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版导出 props。 |
GRAVITY_TRANSLATION_BLOCK_861_END
| `disableLegacyStateProp` | `boolean` | `false` | If `true`, legacy state props will be disabled. |
| `disableLegacyStateProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版状态 props。 |
GRAVITY_TRANSLATION_BLOCK_862_END
| `disableLegacyGridProp` | `boolean` | `false` | If `true`, legacy grid props will be disabled. |
| `disableLegacyGridProp` | `boolean` | `false` | 如果为 `true`，将禁用旧版网格 props。 |
GRAVITY_TRANSLATION_BLOCK_863_END
| `disableLegacyComponentProp` | `boolean` | `false`