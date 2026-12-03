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

一行显示四种状态，每种状态都是一个 prop — 该视图本身不保留状态：

- `active` — 键盘焦点：列表使用箭头键移动它；
- `hovered` — 悬停高亮，由 props 强制。没有 prop 时，行会在 `:hover` 时自行高亮；`hovered={false}` 会抑制此行为，这在拖动进行时列表会执行的操作；
- `disabled` — 行会变暗并停止响应指针，包括其自身的 `onClick`；
- `selected` — 请参阅 [选择](#selection)。

<ListItemViewStates />

## 选择

`selectionStyle` 指示选中行如何显示：`highlight` 会给行着色，`check` 会在内容前面保留一个用于复选标记的插槽，`none` 则不显示任何内容 — 用于在其自身内容中表示选择的行。该 prop 没有默认值：没有它的 `selected` 行看起来与其他行无异。在 `<List>` 内部，列表会自行选择样式 — 多选时为 `check`，单选时为 `highlight`。

<ListItemViewSelection />

复选标记插槽为列表中的每一行保留，无论是否选中，这样当选择发生变化时，行的内容不会跳动。

## 嵌套和折叠

`nestedLevel` 会根据树的深度缩进一行，`collapsible` 会给行添加其分支的切换器：`collapsed` 是其状态，`onCollapseChange` 是其处理程序。点击行本身也会切换分支，除非该行有自己的 `onClick`。

切换器是装饰性的：它带有 `aria-hidden` 并且不在标签顺序中，因此行本身是访问分支的唯一方式。行的 `aria-expanded` 由您设置。

<ListItemViewNesting />

## 拖动句柄

`dragHandle` 会填充行的最外层插槽，位于缩进、折叠切换器和复选标记之前，因此可重排列表的句柄会保留在行的边缘，无论行显示什么其他内容。该视图对拖放一无所知：库的 props 位于您传入的元素上。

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
The `columns` prop is an array of column definitions. Each column definition is an object with the following properties:
`columns` prop 是一个列定义的数组。每个列定义都是一个具有以下属性的对象：
GRAVITY_TRANSLATION_BLOCK_2_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `field` | `string` |  | The unique identifier for the column. This value is used to access the data for the column. |
| `field` | `string` |  | 列的唯一标识符。此值用于访问该列的数据。 |
GRAVITY_TRANSLATION_BLOCK_3_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `headerName` | `string` |  | The label for the column header. |
| `headerName` | `string` |  | 列标题的标签。 |
GRAVITY_TRANSLATION_BLOCK_4_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `width` | `number` |  | The width of the column in pixels. |
| `width` | `number` |  | 列的宽度（以像素为单位）。 |
GRAVITY_TRANSLATION_BLOCK_5_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `flex` | `number` |  | The flex value for the column. If set, the column will grow and shrink to fit the available space. |
| `flex` | `number` |  | 列的 flex 值。如果设置，列将增长和收缩以适应可用空间。 |
GRAVITY_TRANSLATION_BLOCK_6_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `minWidth` | `number` |  | The minimum width of the column in pixels. |
| `minWidth` | `number` |  | 列的最小宽度（以像素为单位）。 |
GRAVITY_TRANSLATION_BLOCK_7_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `maxWidth` | `number` |  | The maximum width of the column in pixels. |
| `maxWidth` | `number` |  | 列的最大宽度（以像素为单位）。 |
GRAVITY_TRANSLATION_BLOCK_8_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `hide` | `boolean` | `false` | If `true`, the column will be hidden. |
| `hide` | `boolean` | `false` | 如果为 `true`，则该列将被隐藏。 |
GRAVITY_TRANSLATION_BLOCK_9_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `sortable` | `boolean` | `true` | If `true`, the column will be sortable. |
| `sortable` | `boolean` | `true` | 如果为 `true`，则该列将可排序。 |
GRAVITY_TRANSLATION_BLOCK_10_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `filterable` | `boolean` | `true` | If `true`, the column will be filterable. |
| `filterable` | `boolean` | `true` | 如果为 `true`，则该列将可过滤。 |
GRAVITY_TRANSLATION_BLOCK_11_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `editable` | `boolean` | `false` | If `true`, the column will be editable. |
| `editable` | `boolean` | `false` | 如果为 `true`，则该列将可编辑。 |
GRAVITY_TRANSLATION_BLOCK_12_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `renderCell` | `(params: GridRenderCellParams) => React.ReactNode` |  | A function that returns a React node to render in the cell. |
| `renderCell` | `(params: GridRenderCellParams) => React.ReactNode` |  | 一个返回要在单元格中渲染的 React 节点的函数。 |
GRAVITY_TRANSLATION_BLOCK_13_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `renderHeader` | `(params: GridHeaderParams) => React.ReactNode` |  | A function that returns a React node to render in the header. |
| `renderHeader` | `(params: GridHeaderParams) => React.ReactNode` |  | 一个返回要在标题中渲染的 React 节点的函数。 |
GRAVITY_TRANSLATION_BLOCK_14_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `renderEditCell` | `(params: GridEditCellParams) => React.ReactNode` |  | A function that returns a React node to render in the edit cell. |
| `renderEditCell` | `(params: GridEditCellParams) => React.ReactNode` |  | 一个返回要在编辑单元格中渲染的 React 节点的函数。 |
GRAVITY_TRANSLATION_BLOCK_15_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `valueGetter` | `(params: GridValueGetterParams) => any` |  | A function that returns the value to be used for the cell. This is useful for formatting the data before it is displayed. |
| `valueGetter` | `(params: GridValueGetterParams) => any` |  | 一个返回将用于单元格的值的函数。这对于在显示数据之前对其进行格式化很有用。 |
GRAVITY_TRANSLATION_BLOCK_16_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `valueFormatter` | `(value: any) => string` |  | A function that returns a formatted string representation of the cell value. |
| `valueFormatter` | `(value: any) => string` |  | 一个返回单元格值的格式化字符串表示形式的函数。 |
GRAVITY_TRANSLATION_BLOCK_17_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `valueParser` | `(value: any) => any` |  | A function that returns the parsed value of the cell. This is useful for converting the input value to the correct type. |
| `valueParser` | `(value: any) => any` |  | 一个返回单元格的解析值的函数。这对于将输入值转换为正确的类型很有用。 |
GRAVITY_TRANSLATION_BLOCK_18_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `align` | `'left' | 'center' | 'right'` | `'left'` | The alignment of the cell content. |
| `align` | `'left' | 'center' | 'right'` | `'left'` | 单元格内容的对齐方式。 |
GRAVITY_TRANSLATION_BLOCK_19_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `headerAlign` | `'left' | 'center' | 'right'` | `'left'` | The alignment of the header content. |
| `headerAlign` | `'left' | 'center' | 'right'` | `'left'` | 标题内容的对齐方式。 |
GRAVITY_TRANSLATION_BLOCK_20_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `description` | `string` |  | The description of the column. This is used for accessibility. |
| `description` | `string` |  | 列的描述。这用于可访问性。 |
GRAVITY_TRANSLATION_BLOCK_21_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `getActions` | `(params: GridRowParams) => GridActions[]` |  | A function that returns an array of actions to be displayed in the row. |
| `getActions` | `(params: GridRowParams) => GridActions[]` |  | 一个返回要在行中显示的动作数组的函数。 |
GRAVITY_TRANSLATION_BLOCK_22_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `getEstimatedRowHeight` | `(params: GridRowParams) => number` |  | A function that returns the estimated height of the row. This is useful for performance optimization when dealing with a large number of rows. |
| `getEstimatedRowHeight` | `(params: GridRowParams) => number` |  | 一个返回行估计高度的函数。当处理大量行时，这对于性能优化很有用。 |
GRAVITY_TRANSLATION_BLOCK_23_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `type` | `'string' | 'number' | 'date' | 'boolean' | 'singleSelect' | 'actions'` | `'string'` | The type of the column. This is used for sorting and filtering. |
| `type` | `'string' | 'number' | 'date' | 'boolean' | 'singleSelect' | 'actions'` | `'string'` | 列的类型。这用于排序和过滤。 |
GRAVITY_TRANSLATION_BLOCK_24_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `valueOptions` | `Array<{ value: any; label: string }>` |  | An array of options for the `singleSelect` column type. |
| `valueOptions` | `Array<{ value: any; label: string }>` |  | `singleSelect` 列类型的选项数组。 |
GRAVITY_TRANSLATION_BLOCK_25_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `editable` | `boolean` | `false` | If `true`, the column will be editable. |
| `editable` | `boolean` | `false` | 如果为 `true`，则该列将可编辑。 |
GRAVITY_TRANSLATION_BLOCK_26_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `is menerapkan` | `boolean` | `false` | If `true`, the column will be rendered in the edit mode. |
| `is menerapkan` | `boolean` | `false` | 如果为 `true`，则该列将在编辑模式下渲染。 |
GRAVITY_TRANSLATION_BLOCK_27_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `preProcessEditInput` | `(value: any) => any` |  | A function that preprocesses the input value before it is set to the cell. |
| `preProcessEditInput` | `(value: any) => any` |  | 一个在将输入值设置到单元格之前对其进行预处理的函数。 |
GRAVITY_TRANSLATION_BLOCK_28_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `postProcessEditInput` | `(value: any) => any` |  | A function that postprocesses the input value after it is set to the cell. |
| `postProcessEditInput` | `(value: any) => any` |  | 一个在将输入值设置到单元格之后对其进行后处理的函数。 |
GRAVITY_TRANSLATION_BLOCK_29_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `getApplyFilterFn` | `(filterItem: GridFilterItem) => GridFilterFn` |  | A function that returns a filter function for the column. |
| `getApplyFilterFn` | `(filterItem: GridFilterItem) => GridFilterFn` |  | 一个返回列的过滤函数的函数。 |
GRAVITY_TRANSLATION_BLOCK_30_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `filterOperators` | `GridFilterOperator[]` |  | An array of filter operators for the column. |
| `filterOperators` | `GridFilterOperator[]` |  | 列的过滤运算符数组。 |
GRAVITY_TRANSLATION_BLOCK_31_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `filterPanelOperators` | `GridFilterOperator[]` |  | An array of filter operators for the filter panel. |
| `filterPanelOperators` | `GridFilterOperator[]` |  | 过滤面板的过滤运算符数组。 |
GRAVITY_TRANSLATION_BLOCK_32_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `getApplyQuickFilterFn` | `(value: string) => GridFilterFn` |  | A function that returns a quick filter function for the column. |
| `getApplyQuickFilterFn` | `(value: string) => GridFilterFn` |  | 一个返回列的快速过滤函数的函数。 |
GRAVITY_TRANSLATION_BLOCK_33_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `headerClassName` | `string` |  | The CSS class name for the column header. |
| `headerClassName` | `string` |  | 列标题的 CSS 类名。 |
GRAVITY_TRANSLATION_BLOCK_34_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `cellClassName` | `string` |  | The CSS class name for the column cells. |
| `cellClassName` | `string` |  | 列单元格的 CSS 类名。 |
GRAVITY_TRANSLATION_BLOCK_35_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `headerTooltip` | `string` |  | The tooltip text for the column header. |
| `headerTooltip` | `string` |  | 列标题的工具提示文本。 |
GRAVITY_TRANSLATION_BLOCK_36_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableColumnMenu` | `boolean` | `false` | If `true`, the column menu will be disabled for this column. |
| `disableColumnMenu` | `boolean` | `false` | 如果为 `true`，则此列的列菜单将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_37_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableReorder` | `boolean` | `false` | If `true`, the column will not be reorderable. |
| `disableReorder` | `boolean` | `false` | 如果为 `true`，则该列将不可重新排序。 |
GRAVITY_TRANSLATION_BLOCK_38_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExport` | `boolean` | `false` | If `true`, the column will not be exported. |
| `disableExport` | `boolean` | `false` | 如果为 `true`，则该列将不会被导出。 |
GRAVITY_TRANSLATION_BLOCK_39_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableSort` | `boolean` | `false` | If `true`, the column will not be sortable. |
| `disableSort` | `boolean` | `false` | 如果为 `true`，则该列将不可排序。 |
GRAVITY_TRANSLATION_BLOCK_40_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableFilter` | `boolean` | `false` | If `true`, the column will not be filterable. |
| `disableFilter` | `boolean` | `false` | 如果为 `true`，则该列将不可过滤。 |
GRAVITY_TRANSLATION_BLOCK_41_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableColumnSelector` | `boolean` | `false` | If `true`, the column will not be available in the column selector. |
| `disableColumnSelector` | `boolean` | `false` | 如果为 `true`，则该列将不会在列选择器中可用。 |
GRAVITY_TRANSLATION_BLOCK_42_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableDensitySelector` | `boolean` | `false` | If `true`, the column will not be available in the density selector. |
| `disableDensitySelector` | `boolean` | `false` | 如果为 `true`，则该列将不会在密度选择器中可用。 |
GRAVITY_TRANSLATION_BLOCK_43_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableHighlightOnScroll` | `boolean` | `false` | If `true`, the column will not be highlighted when scrolling. |
| `disableHighlightOnScroll` | `boolean` | `false` | 如果为 `true`，则在滚动时该列将不会被高亮显示。 |
GRAVITY_TRANSLATION_BLOCK_44_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableRowSelection` | `boolean` | `false` | If `true`, the row will not be selectable. |
| `disableRowSelection` | `boolean` | `false` | 如果为 `true`，则该行将不可选。 |
GRAVITY_TRANSLATION_BLOCK_45_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableVirtualization` | `boolean` | `false` | If `true`, virtualization will be disabled for this column. |
| `disableVirtualization` | `boolean` | `false` | 如果为 `true`，则此列的虚拟化将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_46_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportValue` | `boolean` | `false` | If `true`, the value of the column will not be exported. |
| `disableExportValue` | `boolean` | `false` | 如果为 `true`，则该列的值将不会被导出。 |
GRAVITY_TRANSLATION_BLOCK_47_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableCopy` | `boolean` | `false` | If `true`, the value of the column will not be copied. |
| `disableCopy` | `boolean` | `false` | 如果为 `true`，则该列的值将不会被复制。 |
GRAVITY_TRANSLATION_BLOCK_48_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disablePaste` | `boolean` | `false` | If `true`, the value of the column will not be pasted. |
| `disablePaste` | `boolean` | `false` | 如果为 `true`，则该列的值将不会被粘贴。 |
GRAVITY_TRANSLATION_BLOCK_49_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditInputCell` | `boolean` | `false` | If `true`, the edit input cell will be disabled for this column. |
| `disableEditInputCell` | `boolean` | `false` | 如果为 `true`，则此列的编辑输入单元格将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_50_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditRows` | `boolean` | `false` | If `true`, editing rows will be disabled for this column. |
| `disableEditRows` | `boolean` | `false` | 如果为 `true`，则此列的编辑行将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_51_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditCell` | `boolean` | `false` | If `true`, editing cells will be disabled for this column. |
| `disableEditCell` | `boolean` | `false` | 如果为 `true`，则此列的编辑单元格将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_52_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditForm` | `boolean` | `false` | If `true`, editing forms will be disabled for this column. |
| `disableEditForm` | `boolean` | `false` | 如果为 `true`，则此列的编辑表单将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_53_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDialog` | `boolean` | `false` | If `true`, editing dialogs will be disabled for this column. |
| `disableEditDialog` | `boolean` | `false` | 如果为 `true`，则此列的编辑对话框将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_54_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModal` | `boolean` | `false` | If `true`, editing modals will be disabled for this column. |
| `disableEditModal` | `boolean` | `false` | 如果为 `true`，则此列的编辑模态框将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_55_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDrawer` | `boolean` | `false` | If `true`, editing drawers will be disabled for this column. |
| `disableEditDrawer` | `boolean` | `false` | 如果为 `true`，则此列的编辑抽屉将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_56_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSidebar` | `boolean` | `false` | If `true`, editing sidebars will be disabled for this column. |
| `disableEditSidebar` | `boolean` | `false` | 如果为 `true`，则此列的编辑侧边栏将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_57_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditPanel` | `boolean` | `false` | If `true`, editing panels will be disabled for this column. |
| `disableEditPanel` | `boolean` | `false` | 如果为 `true`，则此列的编辑面板将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_58_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSection` | `boolean` | `false` | If `true`, editing sections will be disabled for this column. |
| `disableEditSection` | `boolean` | `false` | 如果为 `true`，则此列的编辑部分将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_59_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditGroup` | `boolean` | `false` | If `true`, editing groups will be disabled for this column. |
| `disableEditGroup` | `boolean` | `false` | 如果为 `true`，则此列的编辑组将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_60_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubgroup` | `boolean` | `false` | If `true`, editing subgroups will be disabled for this column. |
| `disableEditSubgroup` | `boolean` | `false` | 如果为 `true`，则此列的编辑子组将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_61_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditItem` | `boolean` | `false` | If `true`, editing items will be disabled for this column. |
| `disableEditItem` | `boolean` | `false` | 如果为 `true`，则此列的编辑项将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_62_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubitem` | `boolean` | `false` | If `true`, editing subitems will be disabled for this column. |
| `disableEditSubitem` | `boolean` | `false` | 如果为 `true`，则此列的编辑子项将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_63_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditElement` | `boolean` | `false` | If `true`, editing elements will be disabled for this column. |
| `disableEditElement` | `boolean` | `false` | 如果为 `true`，则此列的编辑元素将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_64_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubelement` | `boolean` | `false` | If `true`, editing subelements will be disabled for this column. |
| `disableEditSubelement` | `boolean` | `false` | 如果为 `true`，则此列的编辑子元素将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_65_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditComponent` | `boolean` | `false` | If `true`, editing components will be disabled for this column. |
| `disableEditComponent` | `boolean` | `false` | 如果为 `true`，则此列的编辑组件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_66_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcomponent` | `boolean` | `false` | If `true`, editing subcomponents will be disabled for this column. |
| `disableEditSubcomponent` | `boolean` | `false` | 如果为 `true`，则此列的编辑子组件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_67_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModule` | `boolean` | `false` | If `true`, editing modules will be disabled for this column. |
| `disableEditModule` | `boolean` | `false` | 如果为 `true`，则此列的编辑模块将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_68_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmodule` | `boolean` | `false` | If `true`, editing submodules will be disabled for this column. |
| `disableEditSubmodule` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模块将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_69_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFeature` | `boolean` | `false` | If `true`, editing features will be disabled for this column. |
| `disableEditFeature` | `boolean` | `false` | 如果为 `true`，则此列的编辑功能将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_70_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubfeature` | `boolean` | `false` | If `true`, editing subfeatures will be disabled for this column. |
| `disableEditSubfeature` | `boolean` | `false` | 如果为 `true`，则此列的编辑子功能将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_71_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditCapability` | `boolean` | `false` | If `true`, editing capabilities will be disabled for this column. |
| `disableEditCapability` | `boolean` | `false` | 如果为 `true`，则此列的编辑能力将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_72_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcapability` | `boolean` | `false` | If `true`, editing subcapabilities will be disabled for this column. |
| `disableEditSubcapability` | `boolean` | `false` | 如果为 `true`，则此列的编辑子能力将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_73_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditRequirement` | `boolean` | `false` | If `true`, editing requirements will be disabled for this column. |
| `disableEditRequirement` | `boolean` | `false` | 如果为 `true`，则此列的编辑需求将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_74_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubrequirement` | `boolean` | `false` | If `true`, editing subrequirements will be disabled for this column. |
| `disableEditSubrequirement` | `boolean` | `false` | 如果为 `true`，则此列的编辑子需求将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_75_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditConstraint` | `boolean` | `false` | If `true`, editing constraints will be disabled for this column. |
| `disableEditConstraint` | `boolean` | `false` | 如果为 `true`，则此列的编辑约束将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_76_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubconstraint` | `boolean` | `false` | If `true`, editing subconstraints will be disabled for this column. |
| `disableEditSubconstraint` | `boolean` | `false` | 如果为 `true`，则此列的编辑子约束将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_77_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditAssumption` | `boolean` | `false` | If `true`, editing assumptions will be disabled for this column. |
| `disableEditAssumption` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_78_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubassumption` | `boolean` | `false` | If `true`, editing subassumptions will be disabled for this column. |
| `disableEditSubassumption` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_79_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditHypothesis` | `boolean` | `false` | If `true`, editing hypotheses will be disabled for this column. |
| `disableEditHypothesis` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_80_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubhypothesis` | `boolean` | `false` | If `true`, editing subhypotheses will be disabled for this column. |
| `disableEditSubhypothesis` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_81_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTheory` | `boolean` | `false` | If `true`, editing theories will be disabled for this column. |
| `disableEditTheory` | `boolean` | `false` | 如果为 `true`，则此列的编辑理论将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_82_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtheory` | `boolean` | `false` | If `true`, editing subtheories will be disabled for this column. |
| `disableEditSubtheory` | `boolean` | `false` | 如果为 `true`，则此列的编辑子理论将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_83_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModel` | `boolean` | `false` | If `true`, editing models will be disabled for this column. |
| `disableEditModel` | `boolean` | `false` | 如果为 `true`，则此列的编辑模型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_84_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmodel` | `boolean` | `false` | If `true`, editing submodels will be disabled for this column. |
| `disableEditSubmodel` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_85_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFramework` | `boolean` | `false` | If `true`, editing frameworks will be disabled for this column. |
| `disableEditFramework` | `boolean` | `false` | 如果为 `true`，则此列的编辑框架将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_86_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubframework` | `boolean` | `false` | If `true`, editing subframeworks will be disabled for this column. |
| `disableEditSubframework` | `boolean` | `false` | 如果为 `true`，则此列的编辑子框架将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_87_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditArchitecture` | `boolean` | `false` | If `true`, editing architectures will be disabled for this column. |
| `disableEditArchitecture` | `boolean` | `false` | 如果为 `true`，则此列的编辑架构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_88_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubarchitecture` | `boolean` | `false` | If `true`, editing subarchitectures will be disabled for this column. |
| `disableEditSubarchitecture` | `boolean` | `false` | 如果为 `true`，则此列的编辑子架构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_89_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDesign` | `boolean` | `false` | If `true`, editing designs will be disabled for this column. |
| `disableEditDesign` | `boolean` | `false` | 如果为 `true`，则此列的编辑设计将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_90_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubdesign` | `boolean` | `false` | If `true`, editing subdesigns will be disabled for this column. |
| `disableEditSubdesign` | `boolean` | `false` | 如果为 `true`，则此列的编辑子设计将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_91_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditPattern` | `boolean` | `false` | If `true`, editing patterns will be disabled for this column. |
| `disableEditPattern` | `boolean` | `false` | 如果为 `true`，则此列的编辑模式将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_92_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubpattern` | `boolean` | `false` | If `true`, editing subpatterns will be disabled for this column. |
| `disableEditSubpattern` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模式将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_93_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTemplate` | `boolean` | `false` | If `true`, editing templates will be disabled for this column. |
| `disableEditTemplate` | `boolean` | `false` | 如果为 `true`，则此列的编辑模板将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_94_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtemplate` | `boolean` | `false` | If `true`, editing subtemplates will be disabled for this column. |
| `disableEditSubtemplate` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模板将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_95_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditStructure` | `boolean` | `false` | If `true`, editing structures will be disabled for this column. |
| `disableEditStructure` | `boolean` | `false` | 如果为 `true`，则此列的编辑结构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_96_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubstructure` | `boolean` | `false` | If `true`, editing substructures will be disabled for this column. |
| `disableEditSubstructure` | `boolean` | `false` | 如果为 `true`，则此列的编辑子结构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_97_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditComponentType` | `boolean` | `false` | If `true`, editing component types will be disabled for this column. |
| `disableEditComponentType` | `boolean` | `false` | 如果为 `true`，则此列的编辑组件类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_98_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcomponentType` | `boolean` | `false` | If `true`, editing subcomponent types will be disabled for this column. |
| `disableEditSubcomponentType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子组件类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_99_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModuleType` | `boolean` | `false` | If `true`, editing module types will be disabled for this column. |
| `disableEditModuleType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模块类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_100_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmoduleType` | `boolean` | `false` | If `true`, editing submodule types will be disabled for this column. |
| `disableEditSubmoduleType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模块类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_101_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFeatureType` | `boolean` | `false` | If `true`, editing feature types will be disabled for this column. |
| `disableEditFeatureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑功能类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_102_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubfeatureType` | `boolean` | `false` | If `true`, editing subfeature types will be disabled for this column. |
| `disableEditSubfeatureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子功能类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_103_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditCapabilityType` | `boolean` | `false` | If `true`, editing capability types will be disabled for this column. |
| `disableEditCapabilityType` | `boolean` | `false` | 如果为 `true`，则此列的编辑能力类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_104_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcapabilityType` | `boolean` | `false` | If `true`, editing subcapability types will be disabled for this column. |
| `disableEditSubcapabilityType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子能力类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_105_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditRequirementType` | `boolean` | `false` | If `true`, editing requirement types will be disabled for this column. |
| `disableEditRequirementType` | `boolean` | `false` | 如果为 `true`，则此列的编辑需求类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_106_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubrequirementType` | `boolean` | `false` | If `true`, editing subrequirement types will be disabled for this column. |
| `disableEditSubrequirementType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子需求类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_107_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditConstraintType` | `boolean` | `false` | If `true`, editing constraint types will be disabled for this column. |
| `disableEditConstraintType` | `boolean` | `false` | 如果为 `true`，则此列的编辑约束类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_108_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubconstraintType` | `boolean` | `false` | If `true`, editing subconstraint types will be disabled for this column. |
| `disableEditSubconstraintType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子约束类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_109_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditAssumptionType` | `boolean` | `false` | If `true`, editing assumption types will be disabled for this column. |
| `disableEditAssumptionType` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_110_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubassumptionType` | `boolean` | `false` | If `true`, editing subassumption types will be disabled for this column. |
| `disableEditSubassumptionType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_111_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditHypothesisType` | `boolean` | `false` | If `true`, editing hypothesis types will be disabled for this column. |
| `disableEditHypothesisType` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_112_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubhypothesisType` | `boolean` | `false` | If `true`, editing subhypothesis types will be disabled for this column. |
| `disableEditSubhypothesisType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_113_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTheoryType` | `boolean` | `false` | If `true`, editing theory types will be disabled for this column. |
| `disableEditTheoryType` | `boolean` | `false` | 如果为 `true`，则此列的编辑理论类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_114_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtheoryType` | `boolean` | `false` | If `true`, editing subtheory types will be disabled for this column. |
| `disableEditSubtheoryType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子理论类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_115_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModelType` | `boolean` | `false` | If `true`, editing model types will be disabled for this column. |
| `disableEditModelType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模型类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_116_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmodelType` | `boolean` | `false` | If `true`, editing submodel types will be disabled for this column. |
| `disableEditSubmodelType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模型类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_117_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFrameworkType` | `boolean` | `false` | If `true`, editing framework types will be disabled for this column. |
| `disableEditFrameworkType` | `boolean` | `false` | 如果为 `true`，则此列的编辑框架类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_118_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubframeworkType` | `boolean` | `false` | If `true`, editing subframework types will be disabled for this column. |
| `disableEditSubframeworkType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子框架类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_119_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditArchitectureType` | `boolean` | `false` | If `true`, editing architecture types will be disabled for this column. |
| `disableEditArchitectureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑架构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_120_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubarchitectureType` | `boolean` | `false` | If `true`, editing subarchitecture types will be disabled for this column. |
| `disableEditSubarchitectureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子架构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_121_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDesignType` | `boolean` | `false` | If `true`, editing design types will be disabled for this column. |
| `disableEditDesignType` | `boolean` | `false` | 如果为 `true`，则此列的编辑设计类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_122_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubdesignType` | `boolean` | `false` | If `true`, editing subdesign types will be disabled for this column. |
| `disableEditSubdesignType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子设计类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_123_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditPatternType` | `boolean` | `false` | If `true`, editing pattern types will be disabled for this column. |
| `disableEditPatternType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模式类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_124_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubpatternType` | `boolean` | `false` | If `true`, editing subpattern types will be disabled for this column. |
| `disableEditSubpatternType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模式类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_125_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTemplateType` | `boolean` | `false` | If `true`, editing template types will be disabled for this column. |
| `disableEditTemplateType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模板类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_126_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtemplateType` | `boolean` | `false` | If `true`, editing subtemplate types will be disabled for this column. |
| `disableEditSubtemplateType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模板类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_127_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditStructureType` | `boolean` | `false` | If `true`, editing structure types will be disabled for this column. |
| `disableEditStructureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑结构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_128_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubstructureType` | `boolean` | `false` | If `true`, editing substructure types will be disabled for this column. |
| `disableEditSubstructureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子结构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_129_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEdit` | `boolean` | `false` | If `true`, editing will be disabled for this column. |
| `disableEdit` | `boolean` | `false` | 如果为 `true`，则此列的编辑将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_130_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditCell` | `boolean` | `false` | If `true`, editing cells will be disabled for this column. |
| `disableEditCell` | `boolean` | `false` | 如果为 `true`，则此列的编辑单元格将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_131_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditRow` | `boolean` | `false` | If `true`, editing rows will be disabled for this column. |
| `disableEditRow` | `boolean` | `false` | 如果为 `true`，则此列的编辑行将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_132_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditForm` | `boolean` | `false` | If `true`, editing forms will be disabled for this column. |
| `disableEditForm` | `boolean` | `false` | 如果为 `true`，则此列的编辑表单将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_133_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDialog` | `boolean` | `false` | If `true`, editing dialogs will be disabled for this column. |
| `disableEditDialog` | `boolean` | `false` | 如果为 `true`，则此列的编辑对话框将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_134_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModal` | `boolean` | `false` | If `true`, editing modals will be disabled for this column. |
| `disableEditModal` | `boolean` | `false` | 如果为 `true`，则此列的编辑模态框将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_135_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDrawer` | `boolean` | `false` | If `true`, editing drawers will be disabled for this column. |
| `disableEditDrawer` | `boolean` | `false` | 如果为 `true`，则此列的编辑抽屉将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_136_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSidebar` | `boolean` | `false` | If `true`, editing sidebars will be disabled for this column. |
| `disableEditSidebar` | `boolean` | `false` | 如果为 `true`，则此列的编辑侧边栏将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_137_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditPanel` | `boolean` | `false` | If `true`, editing panels will be disabled for this column. |
| `disableEditPanel` | `boolean` | `false` | 如果为 `true`，则此列的编辑面板将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_138_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSection` | `boolean` | `false` | If `true`, editing sections will be disabled for this column. |
| `disableEditSection` | `boolean` | `false` | 如果为 `true`，则此列的编辑部分将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_139_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditGroup` | `boolean` | `false` | If `true`, editing groups will be disabled for this column. |
| `disableEditGroup` | `boolean` | `false` | 如果为 `true`，则此列的编辑组将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_140_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubgroup` | `boolean` | `false` | If `true`, editing subgroups will be disabled for this column. |
| `disableEditSubgroup` | `boolean` | `false` | 如果为 `true`，则此列的编辑子组将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_141_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditItem` | `boolean` | `false` | If `true`, editing items will be disabled for this column. |
| `disableEditItem` | `boolean` | `false` | 如果为 `true`，则此列的编辑项将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_142_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubitem` | `boolean` | `false` | If `true`, editing subitems will be disabled for this column. |
| `disableEditSubitem` | `boolean` | `false` | 如果为 `true`，则此列的编辑子项将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_143_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditElement` | `boolean` | `false` | If `true`, editing elements will be disabled for this column. |
| `disableEditElement` | `boolean` | `false` | 如果为 `true`，则此列的编辑元素将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_144_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubelement` | `boolean` | `false` | If `true`, editing subelements will be disabled for this column. |
| `disableEditSubelement` | `boolean` | `false` | 如果为 `true`，则此列的编辑子元素将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_145_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditComponent` | `boolean` | `false` | If `true`, editing components will be disabled for this column. |
| `disableEditComponent` | `boolean` | `false` | 如果为 `true`，则此列的编辑组件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_146_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcomponent` | `boolean` | `false` | If `true`, editing subcomponents will be disabled for this column. |
| `disableEditSubcomponent` | `boolean` | `false` | 如果为 `true`，则此列的编辑子组件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_147_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModule` | `boolean` | `false` | If `true`, editing modules will be disabled for this column. |
| `disableEditModule` | `boolean` | `false` | 如果为 `true`，则此列的编辑模块将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_148_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmodule` | `boolean` | `false` | If `true`, editing submodules will be disabled for this column. |
| `disableEditSubmodule` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模块将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_149_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFeature` | `boolean` | `false` | If `true`, editing features will be disabled for this column. |
| `disableEditFeature` | `boolean` | `false` | 如果为 `true`，则此列的编辑功能将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_150_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubfeature` | `boolean` | `false` | If `true`, editing subfeatures will be disabled for this column. |
| `disableEditSubfeature` | `boolean` | `false` | 如果为 `true`，则此列的编辑子功能将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_151_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditCapability` | `boolean` | `false` | If `true`, editing capabilities will be disabled for this column. |
| `disableEditCapability` | `boolean` | `false` | 如果为 `true`，则此列的编辑能力将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_152_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcapability` | `boolean` | `false` | If `true`, editing subcapabilities will be disabled for this column. |
| `disableEditSubcapability` | `boolean` | `false` | 如果为 `true`，则此列的编辑子能力将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_153_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditRequirement` | `boolean` | `false` | If `true`, editing requirements will be disabled for this column. |
| `disableEditRequirement` | `boolean` | `false` | 如果为 `true`，则此列的编辑需求将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_154_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubrequirement` | `boolean` | `false` | If `true`, editing subrequirements will be disabled for this column. |
| `disableEditSubrequirement` | `boolean` | `false` | 如果为 `true`，则此列的编辑子需求将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_155_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditConstraint` | `boolean` | `false` | If `true`, editing constraints will be disabled for this column. |
| `disableEditConstraint` | `boolean` | `false` | 如果为 `true`，则此列的编辑约束将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_156_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubconstraint` | `boolean` | `false` | If `true`, editing subconstraints will be disabled for this column. |
| `disableEditSubconstraint` | `boolean` | `false` | 如果为 `true`，则此列的编辑子约束将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_157_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditAssumption` | `boolean` | `false` | If `true`, editing assumptions will be disabled for this column. |
| `disableEditAssumption` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_158_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubassumption` | `boolean` | `false` | If `true`, editing subassumptions will be disabled for this column. |
| `disableEditSubassumption` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_159_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditHypothesis` | `boolean` | `false` | If `true`, editing hypotheses will be disabled for this column. |
| `disableEditHypothesis` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_160_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubhypothesis` | `boolean` | `false` | If `true`, editing subhypotheses will be disabled for this column. |
| `disableEditSubhypothesis` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_161_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTheory` | `boolean` | `false` | If `true`, editing theories will be disabled for this column. |
| `disableEditTheory` | `boolean` | `false` | 如果为 `true`，则此列的编辑理论将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_162_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtheory` | `boolean` | `false` | If `true`, editing subtheories will be disabled for this column. |
| `disableEditSubtheory` | `boolean` | `false` | 如果为 `true`，则此列的编辑子理论将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_163_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModel` | `boolean` | `false` | If `true`, editing models will be disabled for this column. |
| `disableEditModel` | `boolean` | `false` | 如果为 `true`，则此列的编辑模型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_164_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmodel` | `boolean` | `false` | If `true`, editing submodels will be disabled for this column. |
| `disableEditSubmodel` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_165_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFramework` | `boolean` | `false` | If `true`, editing frameworks will be disabled for this column. |
| `disableEditFramework` | `boolean` | `false` | 如果为 `true`，则此列的编辑框架将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_166_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubframework` | `boolean` | `false` | If `true`, editing subframeworks will be disabled for this column. |
| `disableEditSubframework` | `boolean` | `false` | 如果为 `true`，则此列的编辑子框架将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_167_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditArchitecture` | `boolean` | `false` | If `true`, editing architectures will be disabled for this column. |
| `disableEditArchitecture` | `boolean` | `false` | 如果为 `true`，则此列的编辑架构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_168_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubarchitecture` | `boolean` | `false` | If `true`, editing subarchitectures will be disabled for this column. |
| `disableEditSubarchitecture` | `boolean` | `false` | 如果为 `true`，则此列的编辑子架构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_169_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDesign` | `boolean` | `false` | If `true`, editing designs will be disabled for this column. |
| `disableEditDesign` | `boolean` | `false` | 如果为 `true`，则此列的编辑设计将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_170_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubdesign` | `boolean` | `false` | If `true`, editing subdesigns will be disabled for this column. |
| `disableEditSubdesign` | `boolean` | `false` | 如果为 `true`，则此列的编辑子设计将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_171_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditPattern` | `boolean` | `false` | If `true`, editing patterns will be disabled for this column. |
| `disableEditPattern` | `boolean` | `false` | 如果为 `true`，则此列的编辑模式将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_172_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubpattern` | `boolean` | `false` | If `true`, editing subpatterns will be disabled for this column. |
| `disableEditSubpattern` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模式将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_173_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTemplate` | `boolean` | `false` | If `true`, editing templates will be disabled for this column. |
| `disableEditTemplate` | `boolean` | `false` | 如果为 `true`，则此列的编辑模板将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_174_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtemplate` | `boolean` | `false` | If `true`, editing subtemplates will be disabled for this column. |
| `disableEditSubtemplate` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模板将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_175_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditStructure` | `boolean` | `false` | If `true`, editing structures will be disabled for this column. |
| `disableEditStructure` | `boolean` | `false` | 如果为 `true`，则此列的编辑结构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_176_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubstructure` | `boolean` | `false` | If `true`, editing substructures will be disabled for this column. |
| `disableEditSubstructure` | `boolean` | `false` | 如果为 `true`，则此列的编辑子结构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_177_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditComponentType` | `boolean` | `false` | If `true`, editing component types will be disabled for this column. |
| `disableEditComponentType` | `boolean` | `false` | 如果为 `true`，则此列的编辑组件类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_178_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcomponentType` | `boolean` | `false` | If `true`, editing subcomponent types will be disabled for this column. |
| `disableEditSubcomponentType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子组件类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_179_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModuleType` | `boolean` | `false` | If `true`, editing module types will be disabled for this column. |
| `disableEditModuleType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模块类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_180_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmoduleType` | `boolean` | `false` | If `true`, editing submodule types will be disabled for this column. |
| `disableEditSubmoduleType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模块类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_181_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFeatureType` | `boolean` | `false` | If `true`, editing feature types will be disabled for this column. |
| `disableEditFeatureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑功能类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_182_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubfeatureType` | `boolean` | `false` | If `true`, editing subfeature types will be disabled for this column. |
| `disableEditSubfeatureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子功能类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_183_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditCapabilityType` | `boolean` | `false` | If `true`, editing capability types will be disabled for this column. |
| `disableEditCapabilityType` | `boolean` | `false` | 如果为 `true`，则此列的编辑能力类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_184_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcapabilityType` | `boolean` | `false` | If `true`, editing subcapability types will be disabled for this column. |
| `disableEditSubcapabilityType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子能力类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_185_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditRequirementType` | `boolean` | `false` | If `true`, editing requirement types will be disabled for this column. |
| `disableEditRequirementType` | `boolean` | `false` | 如果为 `true`，则此列的编辑需求类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_186_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubrequirementType` | `boolean` | `false` | If `true`, editing subrequirement types will be disabled for this column. |
| `disableEditSubrequirementType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子需求类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_187_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditConstraintType` | `boolean` | `false` | If `true`, editing constraint types will be disabled for this column. |
| `disableEditConstraintType` | `boolean` | `false` | 如果为 `true`，则此列的编辑约束类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_188_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubconstraintType` | `boolean` | `false` | If `true`, editing subconstraint types will be disabled for this column. |
| `disableEditSubconstraintType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子约束类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_189_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditAssumptionType` | `boolean` | `false` | If `true`, editing assumption types will be disabled for this column. |
| `disableEditAssumptionType` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_190_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubassumptionType` | `boolean` | `false` | If `true`, editing subassumption types will be disabled for this column. |
| `disableEditSubassumptionType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_191_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditHypothesisType` | `boolean` | `false` | If `true`, editing hypothesis types will be disabled for this column. |
| `disableEditHypothesisType` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_192_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubhypothesisType` | `boolean` | `false` | If `true`, editing subhypothesis types will be disabled for this column. |
| `disableEditSubhypothesisType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_193_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTheoryType` | `boolean` | `false` | If `true`, editing theory types will be disabled for this column. |
| `disableEditTheoryType` | `boolean` | `false` | 如果为 `true`，则此列的编辑理论类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_194_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtheoryType` | `boolean` | `false` | If `true`, editing subtheory types will be disabled for this column. |
| `disableEditSubtheoryType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子理论类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_195_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModelType` | `boolean` | `false` | If `true`, editing model types will be disabled for this column. |
| `disableEditModelType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模型类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_196_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmodelType` | `boolean` | `false` | If `true`, editing submodel types will be disabled for this column. |
| `disableEditSubmodelType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模型类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_197_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFrameworkType` | `boolean` | `false` | If `true`, editing framework types will be disabled for this column. |
| `disableEditFrameworkType` | `boolean` | `false` | 如果为 `true`，则此列的编辑框架类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_198_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubframeworkType` | `boolean` | `false` | If `true`, editing subframework types will be disabled for this column. |
| `disableEditSubframeworkType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子框架类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_199_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditArchitectureType` | `boolean` | `false` | If `true`, editing architecture types will be disabled for this column. |
| `disableEditArchitectureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑架构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_200_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubarchitectureType` | `boolean` | `false` | If `true`, editing subarchitecture types will be disabled for this column. |
| `disableEditSubarchitectureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子架构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_201_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDesignType` | `boolean` | `false` | If `true`, editing design types will be disabled for this column. |
| `disableEditDesignType` | `boolean` | `false` | 如果为 `true`，则此列的编辑设计类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_202_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubdesignType` | `boolean` | `false` | If `true`, editing subdesign types will be disabled for this column. |
| `disableEditSubdesignType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子设计类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_203_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditPatternType` | `boolean` | `false` | If `true`, editing pattern types will be disabled for this column. |
| `disableEditPatternType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模式类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_204_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubpatternType` | `boolean` | `false` | If `true`, editing subpattern types will be disabled for this column. |
| `disableEditSubpatternType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模式类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_205_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTemplateType` | `boolean` | `false` | If `true`, editing template types will be disabled for this column. |
| `disableEditTemplateType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模板类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_206_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtemplateType` | `boolean` | `false` | If `true`, editing subtemplate types will be disabled for this column. |
| `disableEditSubtemplateType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模板类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_207_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditStructureType` | `boolean` | `false` | If `true`, editing structure types will be disabled for this column. |
| `disableEditStructureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑结构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_208_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubstructureType` | `boolean` | `false` | If `true`, editing substructure types will be disabled for this column. |
| `disableEditSubstructureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子结构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_209_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEdit` | `boolean` | `false` | If `true`, editing will be disabled for this column. |
| `disableEdit` | `boolean` | `false` | 如果为 `true`，则此列的编辑将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_210_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditCell` | `boolean` | `false` | If `true`, editing cells will be disabled for this column. |
| `disableEditCell` | `boolean` | `false` | 如果为 `true`，则此列的编辑单元格将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_211_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditRow` | `boolean` | `false` | If `true`, editing rows will be disabled for this column. |
| `disableEditRow` | `boolean` | `false` | 如果为 `true`，则此列的编辑行将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_212_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditForm` | `boolean` | `false` | If `true`, editing forms will be disabled for this column. |
| `disableEditForm` | `boolean` | `false` | 如果为 `true`，则此列的编辑表单将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_213_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDialog` | `boolean` | `false` | If `true`, editing dialogs will be disabled for this column. |
| `disableEditDialog` | `boolean` | `false` | 如果为 `true`，则此列的编辑对话框将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_214_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModal` | `boolean` | `false` | If `true`, editing modals will be disabled for this column. |
| `disableEditModal` | `boolean` | `false` | 如果为 `true`，则此列的编辑模态框将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_215_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDrawer` | `boolean` | `false` | If `true`, editing drawers will be disabled for this column. |
| `disableEditDrawer` | `boolean` | `false` | 如果为 `true`，则此列的编辑抽屉将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_216_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSidebar` | `boolean` | `false` | If `true`, editing sidebars will be disabled for this column. |
| `disableEditSidebar` | `boolean` | `false` | 如果为 `true`，则此列的编辑侧边栏将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_217_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditPanel` | `boolean` | `false` | If `true`, editing panels will be disabled for this column. |
| `disableEditPanel` | `boolean` | `false` | 如果为 `true`，则此列的编辑面板将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_218_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSection` | `boolean` | `false` | If `true`, editing sections will be disabled for this column. |
| `disableEditSection` | `boolean` | `false` | 如果为 `true`，则此列的编辑部分将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_219_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditGroup` | `boolean` | `false` | If `true`, editing groups will be disabled for this column. |
| `disableEditGroup` | `boolean` | `false` | 如果为 `true`，则此列的编辑组将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_220_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubgroup` | `boolean` | `false` | If `true`, editing subgroups will be disabled for this column. |
| `disableEditSubgroup` | `boolean` | `false` | 如果为 `true`，则此列的编辑子组将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_221_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditItem` | `boolean` | `false` | If `true`, editing items will be disabled for this column. |
| `disableEditItem` | `boolean` | `false` | 如果为 `true`，则此列的编辑项将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_222_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubitem` | `boolean` | `false` | If `true`, editing subitems will be disabled for this column. |
| `disableEditSubitem` | `boolean` | `false` | 如果为 `true`，则此列的编辑子项将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_223_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditElement` | `boolean` | `false` | If `true`, editing elements will be disabled for this column. |
| `disableEditElement` | `boolean` | `false` | 如果为 `true`，则此列的编辑元素将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_224_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubelement` | `boolean` | `false` | If `true`, editing subelements will be disabled for this column. |
| `disableEditSubelement` | `boolean` | `false` | 如果为 `true`，则此列的编辑子元素将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_225_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditComponent` | `boolean` | `false` | If `true`, editing components will be disabled for this column. |
| `disableEditComponent` | `boolean` | `false` | 如果为 `true`，则此列的编辑组件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_226_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcomponent` | `boolean` | `false` | If `true`, editing subcomponents will be disabled for this column. |
| `disableEditSubcomponent` | `boolean` | `false` | 如果为 `true`，则此列的编辑子组件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_227_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModule` | `boolean` | `false` | If `true`, editing modules will be disabled for this column. |
| `disableEditModule` | `boolean` | `false` | 如果为 `true`，则此列的编辑模块将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_228_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmodule` | `boolean` | `false` | If `true`, editing submodules will be disabled for this column. |
| `disableEditSubmodule` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模块将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_229_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFeature` | `boolean` | `false` | If `true`, editing features will be disabled for this column. |
| `disableEditFeature` | `boolean` | `false` | 如果为 `true`，则此列的编辑功能将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_230_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubfeature` | `boolean` | `false` | If `true`, editing subfeatures will be disabled for this column. |
| `disableEditSubfeature` | `boolean` | `false` | 如果为 `true`，则此列的编辑子功能将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_231_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditCapability` | `boolean` | `false` | If `true`, editing capabilities will be disabled for this column. |
| `disableEditCapability` | `boolean` | `false` | 如果为 `true`，则此列的编辑能力将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_232_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcapability` | `boolean` | `false` | If `true`, editing subcapabilities will be disabled for this column. |
| `disableEditSubcapability` | `boolean` | `false` | 如果为 `true`，则此列的编辑子能力将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_233_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditRequirement` | `boolean` | `false` | If `true`, editing requirements will be disabled for this column. |
| `disableEditRequirement` | `boolean` | `false` | 如果为 `true`，则此列的编辑需求将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_234_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubrequirement` | `boolean` | `false` | If `true`, editing subrequirements will be disabled for this column. |
| `disableEditSubrequirement` | `boolean` | `false` | 如果为 `true`，则此列的编辑子需求将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_235_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditConstraint` | `boolean` | `false` | If `true`, editing constraints will be disabled for this column. |
| `disableEditConstraint` | `boolean` | `false` | 如果为 `true`，则此列的编辑约束将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_236_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubconstraint` | `boolean` | `false` | If `true`, editing subconstraints will be disabled for this column. |
| `disableEditSubconstraint` | `boolean` | `false` | 如果为 `true`，则此列的编辑子约束将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_237_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditAssumption` | `boolean` | `false` | If `true`, editing assumptions will be disabled for this column. |
| `disableEditAssumption` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_238_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubassumption` | `boolean` | `false` | If `true`, editing subassumptions will be disabled for this column. |
| `disableEditSubassumption` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_239_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditHypothesis` | `boolean` | `false` | If `true`, editing hypotheses will be disabled for this column. |
| `disableEditHypothesis` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_240_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubhypothesis` | `boolean` | `false` | If `true`, editing subhypotheses will be disabled for this column. |
| `disableEditSubhypothesis` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_241_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTheory` | `boolean` | `false` | If `true`, editing theories will be disabled for this column. |
| `disableEditTheory` | `boolean` | `false` | 如果为 `true`，则此列的编辑理论将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_242_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtheory` | `boolean` | `false` | If `true`, editing subtheories will be disabled for this column. |
| `disableEditSubtheory` | `boolean` | `false` | 如果为 `true`，则此列的编辑子理论将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_243_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModel` | `boolean` | `false` | If `true`, editing models will be disabled for this column. |
| `disableEditModel` | `boolean` | `false` | 如果为 `true`，则此列的编辑模型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_244_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmodel` | `boolean` | `false` | If `true`, editing submodels will be disabled for this column. |
| `disableEditSubmodel` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_245_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFramework` | `boolean` | `false` | If `true`, editing frameworks will be disabled for this column. |
| `disableEditFramework` | `boolean` | `false` | 如果为 `true`，则此列的编辑框架将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_246_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubframework` | `boolean` | `false` | If `true`, editing subframeworks will be disabled for this column. |
| `disableEditSubframework` | `boolean` | `false` | 如果为 `true`，则此列的编辑子框架将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_247_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditArchitecture` | `boolean` | `false` | If `true`, editing architectures will be disabled for this column. |
| `disableEditArchitecture` | `boolean` | `false` | 如果为 `true`，则此列的编辑架构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_248_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubarchitecture` | `boolean` | `false` | If `true`, editing subarchitectures will be disabled for this column. |
| `disableEditSubarchitecture` | `boolean` | `false` | 如果为 `true`，则此列的编辑子架构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_249_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDesign` | `boolean` | `false` | If `true`, editing designs will be disabled for this column. |
| `disableEditDesign` | `boolean` | `false` | 如果为 `true`，则此列的编辑设计将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_250_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubdesign` | `boolean` | `false` | If `true`, editing subdesigns will be disabled for this column. |
| `disableEditSubdesign` | `boolean` | `false` | 如果为 `true`，则此列的编辑子设计将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_251_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditPattern` | `boolean` | `false` | If `true`, editing patterns will be disabled for this column. |
| `disableEditPattern` | `boolean` | `false` | 如果为 `true`，则此列的编辑模式将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_252_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubpattern` | `boolean` | `false` | If `true`, editing subpatterns will be disabled for this column. |
| `disableEditSubpattern` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模式将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_253_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTemplate` | `boolean` | `false` | If `true`, editing templates will be disabled for this column. |
| `disableEditTemplate` | `boolean` | `false` | 如果为 `true`，则此列的编辑模板将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_254_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtemplate` | `boolean` | `false` | If `true`, editing subtemplates will be disabled for this column. |
| `disableEditSubtemplate` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模板将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_255_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditStructure` | `boolean` | `false` | If `true`, editing structures will be disabled for this column. |
| `disableEditStructure` | `boolean` | `false` | 如果为 `true`，则此列的编辑结构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_256_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubstructure` | `boolean` | `false` | If `true`, editing substructures will be disabled for this column. |
| `disableEditSubstructure` | `boolean` | `false` | 如果为 `true`，则此列的编辑子结构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_257_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditComponentType` | `boolean` | `false` | If `true`, editing component types will be disabled for this column. |
| `disableEditComponentType` | `boolean` | `false` | 如果为 `true`，则此列的编辑组件类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_258_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcomponentType` | `boolean` | `false` | If `true`, editing subcomponent types will be disabled for this column. |
| `disableEditSubcomponentType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子组件类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_259_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModuleType` | `boolean` | `false` | If `true`, editing module types will be disabled for this column. |
| `disableEditModuleType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模块类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_260_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmoduleType` | `boolean` | `false` | If `true`, editing submodule types will be disabled for this column. |
| `disableEditSubmoduleType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模块类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_261_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFeatureType` | `boolean` | `false` | If `true`, editing feature types will be disabled for this column. |
| `disableEditFeatureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑功能类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_262_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubfeatureType` | `boolean` | `false` | If `true`, editing subfeature types will be disabled for this column. |
| `disableEditSubfeatureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子功能类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_263_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditCapabilityType` | `boolean` | `false` | If `true`, editing capability types will be disabled for this column. |
| `disableEditCapabilityType` | `boolean` | `false` | 如果为 `true`，则此列的编辑能力类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_264_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcapabilityType` | `boolean` | `false` | If `true`, editing subcapability types will be disabled for this column. |
| `disableEditSubcapabilityType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子能力类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_265_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditRequirementType` | `boolean` | `false` | If `true`, editing requirement types will be disabled for this column. |
| `disableEditRequirementType` | `boolean` | `false` | 如果为 `true`，则此列的编辑需求类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_266_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubrequirementType` | `boolean` | `false` | If `true`, editing subrequirement types will be disabled for this column. |
| `disableEditSubrequirementType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子需求类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_267_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditConstraintType` | `boolean` | `false` | If `true`, editing constraint types will be disabled for this column. |
| `disableEditConstraintType` | `boolean` | `false` | 如果为 `true`，则此列的编辑约束类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_268_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubconstraintType` | `boolean` | `false` | If `true`, editing subconstraint types will be disabled for this column. |
| `disableEditSubconstraintType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子约束类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_269_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditAssumptionType` | `boolean` | `false` | If `true`, editing assumption types will be disabled for this column. |
| `disableEditAssumptionType` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_270_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubassumptionType` | `boolean` | `false` | If `true`, editing subassumption types will be disabled for this column. |
| `disableEditSubassumptionType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_271_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditHypothesisType` | `boolean` | `false` | If `true`, editing hypothesis types will be disabled for this column. |
| `disableEditHypothesisType` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_272_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubhypothesisType` | `boolean` | `false` | If `true`, editing subhypothesis types will be disabled for this column. |
| `disableEditSubhypothesisType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_273_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTheoryType` | `boolean` | `false` | If `true`, editing theory types will be disabled for this column. |
| `disableEditTheoryType` | `boolean` | `false` | 如果为 `true`，则此列的编辑理论类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_274_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtheoryType` | `boolean` | `false` | If `true`, editing subtheory types will be disabled for this column. |
| `disableEditSubtheoryType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子理论类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_275_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModelType` | `boolean` | `false` | If `true`, editing model types will be disabled for this column. |
| `disableEditModelType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模型类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_276_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmodelType` | `boolean` | `false` | If `true`, editing submodel types will be disabled for this column. |
| `disableEditSubmodelType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模型类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_277_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFrameworkType` | `boolean` | `false` | If `true`, editing framework types will be disabled for this column. |
| `disableEditFrameworkType` | `boolean` | `false` | 如果为 `true`，则此列的编辑框架类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_278_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubframeworkType` | `boolean` | `false` | If `true`, editing subframework types will be disabled for this column. |
| `disableEditSubframeworkType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子框架类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_279_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditArchitectureType` | `boolean` | `false` | If `true`, editing architecture types will be disabled for this column. |
| `disableEditArchitectureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑架构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_280_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubarchitectureType` | `boolean` | `false` | If `true`, editing subarchitecture types will be disabled for this column. |
| `disableEditSubarchitectureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子架构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_281_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDesignType` | `boolean` | `false` | If `true`, editing design types will be disabled for this column. |
| `disableEditDesignType` | `boolean` | `false` | 如果为 `true`，则此列的编辑设计类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_282_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubdesignType` | `boolean` | `false` | If `true`, editing subdesign types will be disabled for this column. |
| `disableEditSubdesignType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子设计类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_283_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditPatternType` | `boolean` | `false` | If `true`, editing pattern types will be disabled for this column. |
| `disableEditPatternType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模式类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_284_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubpatternType` | `boolean` | `false` | If `true`, editing subpattern types will be disabled for this column. |
| `disableEditSubpatternType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模式类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_285_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTemplateType` | `boolean` | `false` | If `true`, editing template types will be disabled for this column. |
| `disableEditTemplateType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模板类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_286_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtemplateType` | `boolean` | `false` | If `true`, editing subtemplate types will be disabled for this column. |
| `disableEditSubtemplateType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模板类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_287_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditStructureType` | `boolean` | `false` | If `true`, editing structure types will be disabled for this column. |
| `disableEditStructureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑结构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_288_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubstructureType` | `boolean` | `false` | If `true`, editing substructure types will be disabled for this column. |
| `disableEditSubstructureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子结构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_289_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEdit` | `boolean` | `false` | If `true`, editing will be disabled for this column. |
| `disableEdit` | `boolean` | `false` | 如果为 `true`，则此列的编辑将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_290_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditCell` | `boolean` | `false` | If `true`, editing cells will be disabled for this column. |
| `disableEditCell` | `boolean` | `false` | 如果为 `true`，则此列的编辑单元格将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_291_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditRow` | `boolean` | `false` | If `true`, editing rows will be disabled for this column. |
| `disableEditRow` | `boolean` | `false` | 如果为 `true`，则此列的编辑行将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_292_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditForm` | `boolean` | `false` | If `true`, editing forms will be disabled for this column. |
| `disableEditForm` | `boolean` | `false` | 如果为 `true`，则此列的编辑表单将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_293_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDialog` | `boolean` | `false` | If `true`, editing dialogs will be disabled for this column. |
| `disableEditDialog` | `boolean` | `false` | 如果为 `true`，则此列的编辑对话框将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_294_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModal` | `boolean` | `false` | If `true`, editing modals will be disabled for this column. |
| `disableEditModal` | `boolean` | `false` | 如果为 `true`，则此列的编辑模态框将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_295_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDrawer` | `boolean` | `false` | If `true`, editing drawers will be disabled for this column. |
| `disableEditDrawer` | `boolean` | `false` | 如果为 `true`，则此列的编辑抽屉将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_296_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSidebar` | `boolean` | `false` | If `true`, editing sidebars will be disabled for this column. |
| `disableEditSidebar` | `boolean` | `false` | 如果为 `true`，则此列的编辑侧边栏将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_297_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditPanel` | `boolean` | `false` | If `true`, editing panels will be disabled for this column. |
| `disableEditPanel` | `boolean` | `false` | 如果为 `true`，则此列的编辑面板将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_298_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSection` | `boolean` | `false` | If `true`, editing sections will be disabled for this column. |
| `disableEditSection` | `boolean` | `false` | 如果为 `true`，则此列的编辑部分将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_299_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditGroup` | `boolean` | `false` | If `true`, editing groups will be disabled for this column. |
| `disableEditGroup` | `boolean` | `false` | 如果为 `true`，则此列的编辑组将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_300_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubgroup` | `boolean` | `false` | If `true`, editing subgroups will be disabled for this column. |
| `disableEditSubgroup` | `boolean` | `false` | 如果为 `true`，则此列的编辑子组将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_301_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditItem` | `boolean` | `false` | If `true`, editing items will be disabled for this column. |
| `disableEditItem` | `boolean` | `false` | 如果为 `true`，则此列的编辑项将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_302_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubitem` | `boolean` | `false` | If `true`, editing subitems will be disabled for this column. |
| `disableEditSubitem` | `boolean` | `false` | 如果为 `true`，则此列的编辑子项将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_303_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditElement` | `boolean` | `false` | If `true`, editing elements will be disabled for this column. |
| `disableEditElement` | `boolean` | `false` | 如果为 `true`，则此列的编辑元素将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_304_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubelement` | `boolean` | `false` | If `true`, editing subelements will be disabled for this column. |
| `disableEditSubelement` | `boolean` | `false` | 如果为 `true`，则此列的编辑子元素将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_305_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditComponent` | `boolean` | `false` | If `true`, editing components will be disabled for this column. |
| `disableEditComponent` | `boolean` | `false` | 如果为 `true`，则此列的编辑组件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_306_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcomponent` | `boolean` | `false` | If `true`, editing subcomponents will be disabled for this column. |
| `disableEditSubcomponent` | `boolean` | `false` | 如果为 `true`，则此列的编辑子组件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_307_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModule` | `boolean` | `false` | If `true`, editing modules will be disabled for this column. |
| `disableEditModule` | `boolean` | `false` | 如果为 `true`，则此列的编辑模块将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_308_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmodule` | `boolean` | `false` | If `true`, editing submodules will be disabled for this column. |
| `disableEditSubmodule` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模块将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_309_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFeature` | `boolean` | `false` | If `true`, editing features will be disabled for this column. |
| `disableEditFeature` | `boolean` | `false` | 如果为 `true`，则此列的编辑功能将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_310_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubfeature` | `boolean` | `false` | If `true`, editing subfeatures will be disabled for this column. |
| `disableEditSubfeature` | `boolean` | `false` | 如果为 `true`，则此列的编辑子功能将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_311_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditCapability` | `boolean` | `false` | If `true`, editing capabilities will be disabled for this column. |
| `disableEditCapability` | `boolean` | `false` | 如果为 `true`，则此列的编辑能力将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_312_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcapability` | `boolean` | `false` | If `true`, editing subcapabilities will be disabled for this column. |
| `disableEditSubcapability` | `boolean` | `false` | 如果为 `true`，则此列的编辑子能力将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_313_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditRequirement` | `boolean` | `false` | If `true`, editing requirements will be disabled for this column. |
| `disableEditRequirement` | `boolean` | `false` | 如果为 `true`，则此列的编辑需求将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_314_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubrequirement` | `boolean` | `false` | If `true`, editing subrequirements will be disabled for this column. |
| `disableEditSubrequirement` | `boolean` | `false` | 如果为 `true`，则此列的编辑子需求将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_315_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditConstraint` | `boolean` | `false` | If `true`, editing constraints will be disabled for this column. |
| `disableEditConstraint` | `boolean` | `false` | 如果为 `true`，则此列的编辑约束将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_316_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubconstraint` | `boolean` | `false` | If `true`, editing subconstraints will be disabled for this column. |
| `disableEditSubconstraint` | `boolean` | `false` | 如果为 `true`，则此列的编辑子约束将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_317_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditAssumption` | `boolean` | `false` | If `true`, editing assumptions will be disabled for this column. |
| `disableEditAssumption` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_318_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubassumption` | `boolean` | `false` | If `true`, editing subassumptions will be disabled for this column. |
| `disableEditSubassumption` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_319_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditHypothesis` | `boolean` | `false` | If `true`, editing hypotheses will be disabled for this column. |
| `disableEditHypothesis` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_320_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubhypothesis` | `boolean` | `false` | If `true`, editing subhypotheses will be disabled for this column. |
| `disableEditSubhypothesis` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_321_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTheory` | `boolean` | `false` | If `true`, editing theories will be disabled for this column. |
| `disableEditTheory` | `boolean` | `false` | 如果为 `true`，则此列的编辑理论将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_322_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtheory` | `boolean` | `false` | If `true`, editing subtheories will be disabled for this column. |
| `disableEditSubtheory` | `boolean` | `false` | 如果为 `true`，则此列的编辑子理论将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_323_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModel` | `boolean` | `false` | If `true`, editing models will be disabled for this column. |
| `disableEditModel` | `boolean` | `false` | 如果为 `true`，则此列的编辑模型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_324_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmodel` | `boolean` | `false` | If `true`, editing submodels will be disabled for this column. |
| `disableEditSubmodel` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_325_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFramework` | `boolean` | `false` | If `true`, editing frameworks will be disabled for this column. |
| `disableEditFramework` | `boolean` | `false` | 如果为 `true`，则此列的编辑框架将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_326_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubframework` | `boolean` | `false` | If `true`, editing subframeworks will be disabled for this column. |
| `disableEditSubframework` | `boolean` | `false` | 如果为 `true`，则此列的编辑子框架将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_327_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditArchitecture` | `boolean` | `false` | If `true`, editing architectures will be disabled for this column. |
| `disableEditArchitecture` | `boolean` | `false` | 如果为 `true`，则此列的编辑架构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_328_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubarchitecture` | `boolean` | `false` | If `true`, editing subarchitectures will be disabled for this column. |
| `disableEditSubarchitecture` | `boolean` | `false` | 如果为 `true`，则此列的编辑子架构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_329_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDesign` | `boolean` | `false` | If `true`, editing designs will be disabled for this column. |
| `disableEditDesign` | `boolean` | `false` | 如果为 `true`，则此列的编辑设计将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_330_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubdesign` | `boolean` | `false` | If `true`, editing subdesigns will be disabled for this column. |
| `disableEditSubdesign` | `boolean` | `false` | 如果为 `true`，则此列的编辑子设计将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_331_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditPattern` | `boolean` | `false` | If `true`, editing patterns will be disabled for this column. |
| `disableEditPattern` | `boolean` | `false` | 如果为 `true`，则此列的编辑模式将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_332_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubpattern` | `boolean` | `false` | If `true`, editing subpatterns will be disabled for this column. |
| `disableEditSubpattern` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模式将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_333_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTemplate` | `boolean` | `false` | If `true`, editing templates will be disabled for this column. |
| `disableEditTemplate` | `boolean` | `false` | 如果为 `true`，则此列的编辑模板将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_334_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtemplate` | `boolean` | `false` | If `true`, editing subtemplates will be disabled for this column. |
| `disableEditSubtemplate` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模板将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_335_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditStructure` | `boolean` | `false` | If `true`, editing structures will be disabled for this column. |
| `disableEditStructure` | `boolean` | `false` | 如果为 `true`，则此列的编辑结构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_336_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubstructure` | `boolean` | `false` | If `true`, editing substructures will be disabled for this column. |
| `disableEditSubstructure` | `boolean` | `false` | 如果为 `true`，则此列的编辑子结构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_337_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditComponentType` | `boolean` | `false` | If `true`, editing component types will be disabled for this column. |
| `disableEditComponentType` | `boolean` | `false` | 如果为 `true`，则此列的编辑组件类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_338_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcomponentType` | `boolean` | `false` | If `true`, editing subcomponent types will be disabled for this column. |
| `disableEditSubcomponentType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子组件类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_339_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModuleType` | `boolean` | `false` | If `true`, editing module types will be disabled for this column. |
| `disableEditModuleType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模块类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_340_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmoduleType` | `boolean` | `false` | If `true`, editing submodule types will be disabled for this column. |
| `disableEditSubmoduleType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模块类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_341_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFeatureType` | `boolean` | `false` | If `true`, editing feature types will be disabled for this column. |
| `disableEditFeatureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑功能类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_342_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubfeatureType` | `boolean` | `false` | If `true`, editing subfeature types will be disabled for this column. |
| `disableEditSubfeatureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子功能类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_343_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditCapabilityType` | `boolean` | `false` | If `true`, editing capability types will be disabled for this column. |
| `disableEditCapabilityType` | `boolean` | `false` | 如果为 `true`，则此列的编辑能力类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_344_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcapabilityType` | `boolean` | `false` | If `true`, editing subcapability types will be disabled for this column. |
| `disableEditSubcapabilityType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子能力类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_345_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditRequirementType` | `boolean` | `false` | If `true`, editing requirement types will be disabled for this column. |
| `disableEditRequirementType` | `boolean` | `false` | 如果为 `true`，则此列的编辑需求类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_346_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubrequirementType` | `boolean` | `false` | If `true`, editing subrequirement types will be disabled for this column. |
| `disableEditSubrequirementType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子需求类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_347_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditConstraintType` | `boolean` | `false` | If `true`, editing constraint types will be disabled for this column. |
| `disableEditConstraintType` | `boolean` | `false` | 如果为 `true`，则此列的编辑约束类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_348_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubconstraintType` | `boolean` | `false` | If `true`, editing subconstraint types will be disabled for this column. |
| `disableEditSubconstraintType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子约束类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_349_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditAssumptionType` | `boolean` | `false` | If `true`, editing assumption types will be disabled for this column. |
| `disableEditAssumptionType` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_350_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubassumptionType` | `boolean` | `false` | If `true`, editing subassumption types will be disabled for this column. |
| `disableEditSubassumptionType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_351_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditHypothesisType` | `boolean` | `false` | If `true`, editing hypothesis types will be disabled for this column. |
| `disableEditHypothesisType` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_352_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubhypothesisType` | `boolean` | `false` | If `true`, editing subhypothesis types will be disabled for this column. |
| `disableEditSubhypothesisType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_353_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTheoryType` | `boolean` | `false` | If `true`, editing theory types will be disabled for this column. |
| `disableEditTheoryType` | `boolean` | `false` | 如果为 `true`，则此列的编辑理论类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_354_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtheoryType` | `boolean` | `false` | If `true`, editing subtheory types will be disabled for this column. |
| `disableEditSubtheoryType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子理论类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_355_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModelType` | `boolean` | `false` | If `true`, editing model types will be disabled for this column. |
| `disableEditModelType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模型类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_356_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmodelType` | `boolean` | `false` | If `true`, editing submodel types will be disabled for this column. |
| `disableEditSubmodelType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模型类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_357_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFrameworkType` | `boolean` | `false` | If `true`, editing framework types will be disabled for this column. |
| `disableEditFrameworkType` | `boolean` | `false` | 如果为 `true`，则此列的编辑框架类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_358_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubframeworkType` | `boolean` | `false` | If `true`, editing subframework types will be disabled for this column. |
| `disableEditSubframeworkType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子框架类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_359_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditArchitectureType` | `boolean` | `false` | If `true`, editing architecture types will be disabled for this column. |
| `disableEditArchitectureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑架构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_360_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubarchitectureType` | `boolean` | `false` | If `true`, editing subarchitecture types will be disabled for this column. |
| `disableEditSubarchitectureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子架构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_361_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDesignType` | `boolean` | `false` | If `true`, editing design types will be disabled for this column. |
| `disableEditDesignType` | `boolean` | `false` | 如果为 `true`，则此列的编辑设计类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_362_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubdesignType` | `boolean` | `false` | If `true`, editing subdesign types will be disabled for this column. |
| `disableEditSubdesignType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子设计类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_363_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditPatternType` | `boolean` | `false` | If `true`, editing pattern types will be disabled for this column. |
| `disableEditPatternType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模式类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_364_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubpatternType` | `boolean` | `false` | If `true`, editing subpattern types will be disabled for this column. |
| `disableEditSubpatternType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模式类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_365_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTemplateType` | `boolean` | `false` | If `true`, editing template types will be disabled for this column. |
| `disableEditTemplateType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模板类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_366_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtemplateType` | `boolean` | `false` | If `true`, editing subtemplate types will be disabled for this column. |
| `disableEditSubtemplateType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模板类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_367_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditStructureType` | `boolean` | `false` | If `true`, editing structure types will be disabled for this column. |
| `disableEditStructureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑结构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_368_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubstructureType` | `boolean` | `false` | If `true`, editing substructure types will be disabled for this column. |
| `disableEditSubstructureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子结构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_369_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEdit` | `boolean` | `false` | If `true`, editing will be disabled for this column. |
| `disableEdit` | `boolean` | `false` | 如果为 `true`，则此列的编辑将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_370_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditCell` | `boolean` | `false` | If `true`, editing cells will be disabled for this column. |
| `disableEditCell` | `boolean` | `false` | 如果为 `true`，则此列的编辑单元格将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_371_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditRow` | `boolean` | `false` | If `true`, editing rows will be disabled for this column. |
| `disableEditRow` | `boolean` | `false` | 如果为 `true`，则此列的编辑行将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_372_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditForm` | `boolean` | `false` | If `true`, editing forms will be disabled for this column. |
| `disableEditForm` | `boolean` | `false` | 如果为 `true`，则此列的编辑表单将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_373_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDialog` | `boolean` | `false` | If `true`, editing dialogs will be disabled for this column. |
| `disableEditDialog` | `boolean` | `false` | 如果为 `true`，则此列的编辑对话框将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_374_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModal` | `boolean` | `false` | If `true`, editing modals will be disabled for this column. |
| `disableEditModal` | `boolean` | `false` | 如果为 `true`，则此列的编辑模态框将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_375_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDrawer` | `boolean` | `false` | If `true`, editing drawers will be disabled for this column. |
| `disableEditDrawer` | `boolean` | `false` | 如果为 `true`，则此列的编辑抽屉将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_376_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSidebar` | `boolean` | `false` | If `true`, editing sidebars will be disabled for this column. |
| `disableEditSidebar` | `boolean` | `false` | 如果为 `true`，则此列的编辑侧边栏将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_377_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditPanel` | `boolean` | `false` | If `true`, editing panels will be disabled for this column. |
| `disableEditPanel` | `boolean` | `false` | 如果为 `true`，则此列的编辑面板将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_378_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSection` | `boolean` | `false` | If `true`, editing sections will be disabled for this column. |
| `disableEditSection` | `boolean` | `false` | 如果为 `true`，则此列的编辑部分将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_379_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditGroup` | `boolean` | `false` | If `true`, editing groups will be disabled for this column. |
| `disableEditGroup` | `boolean` | `false` | 如果为 `true`，则此列的编辑组将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_380_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubgroup` | `boolean` | `false` | If `true`, editing subgroups will be disabled for this column. |
| `disableEditSubgroup` | `boolean` | `false` | 如果为 `true`，则此列的编辑子组将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_381_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditItem` | `boolean` | `false` | If `true`, editing items will be disabled for this column. |
| `disableEditItem` | `boolean` | `false` | 如果为 `true`，则此列的编辑项将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_382_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubitem` | `boolean` | `false` | If `true`, editing subitems will be disabled for this column. |
| `disableEditSubitem` | `boolean` | `false` | 如果为 `true`，则此列的编辑子项将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_383_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditElement` | `boolean` | `false` | If `true`, editing elements will be disabled for this column. |
| `disableEditElement` | `boolean` | `false` | 如果为 `true`，则此列的编辑元素将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_384_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubelement` | `boolean` | `false` | If `true`, editing subelements will be disabled for this column. |
| `disableEditSubelement` | `boolean` | `false` | 如果为 `true`，则此列的编辑子元素将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_385_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditComponent` | `boolean` | `false` | If `true`, editing components will be disabled for this column. |
| `disableEditComponent` | `boolean` | `false` | 如果为 `true`，则此列的编辑组件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_386_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcomponent` | `boolean` | `false` | If `true`, editing subcomponents will be disabled for this column. |
| `disableEditSubcomponent` | `boolean` | `false` | 如果为 `true`，则此列的编辑子组件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_387_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModule` | `boolean` | `false` | If `true`, editing modules will be disabled for this column. |
| `disableEditModule` | `boolean` | `false` | 如果为 `true`，则此列的编辑模块将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_388_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmodule` | `boolean` | `false` | If `true`, editing submodules will be disabled for this column. |
| `disableEditSubmodule` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模块将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_389_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFeature` | `boolean` | `false` | If `true`, editing features will be disabled for this column. |
| `disableEditFeature` | `boolean` | `false` | 如果为 `true`，则此列的编辑功能将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_390_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubfeature` | `boolean` | `false` | If `true`, editing subfeatures will be disabled for this column. |
| `disableEditSubfeature` | `boolean` | `false` | 如果为 `true`，则此列的编辑子功能将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_391_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditCapability` | `boolean` | `false` | If `true`, editing capabilities will be disabled for this column. |
| `disableEditCapability` | `boolean` | `false` | 如果为 `true`，则此列的编辑能力将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_392_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcapability` | `boolean` | `false` | If `true`, editing subcapabilities will be disabled for this column. |
| `disableEditSubcapability` | `boolean` | `false` | 如果为 `true`，则此列的编辑子能力将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_393_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditRequirement` | `boolean` | `false` | If `true`, editing requirements will be disabled for this column. |
| `disableEditRequirement` | `boolean` | `false` | 如果为 `true`，则此列的编辑需求将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_394_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubrequirement` | `boolean` | `false` | If `true`, editing subrequirements will be disabled for this column. |
| `disableEditSubrequirement` | `boolean` | `false` | 如果为 `true`，则此列的编辑子需求将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_395_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditConstraint` | `boolean` | `false` | If `true`, editing constraints will be disabled for this column. |
| `disableEditConstraint` | `boolean` | `false` | 如果为 `true`，则此列的编辑约束将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_396_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubconstraint` | `boolean` | `false` | If `true`, editing subconstraints will be disabled for this column. |
| `disableEditSubconstraint` | `boolean` | `false` | 如果为 `true`，则此列的编辑子约束将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_397_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditAssumption` | `boolean` | `false` | If `true`, editing assumptions will be disabled for this column. |
| `disableEditAssumption` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_398_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubassumption` | `boolean` | `false` | If `true`, editing subassumptions will be disabled for this column. |
| `disableEditSubassumption` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_399_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditHypothesis` | `boolean` | `false` | If `true`, editing hypotheses will be disabled for this column. |
| `disableEditHypothesis` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_400_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubhypothesis` | `boolean` | `false` | If `true`, editing subhypotheses will be disabled for this column. |
| `disableEditSubhypothesis` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_401_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTheory` | `boolean` | `false` | If `true`, editing theories will be disabled for this column. |
| `disableEditTheory` | `boolean` | `false` | 如果为 `true`，则此列的编辑理论将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_402_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtheory` | `boolean` | `false` | If `true`, editing subtheories will be disabled for this column. |
| `disableEditSubtheory` | `boolean` | `false` | 如果为 `true`，则此列的编辑子理论将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_403_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModel` | `boolean` | `false` | If `true`, editing models will be disabled for this column. |
| `disableEditModel` | `boolean` | `false` | 如果为 `true`，则此列的编辑模型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_404_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmodel` | `boolean` | `false` | If `true`, editing submodels will be disabled for this column. |
| `disableEditSubmodel` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_405_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFramework` | `boolean` | `false` | If `true`, editing frameworks will be disabled for this column. |
| `disableEditFramework` | `boolean` | `false` | 如果为 `true`，则此列的编辑框架将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_406_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubframework` | `boolean` | `false` | If `true`, editing subframeworks will be disabled for this column. |
| `disableEditSubframework` | `boolean` | `false` | 如果为 `true`，则此列的编辑子框架将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_407_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditArchitecture` | `boolean` | `false` | If `true`, editing architectures will be disabled for this column. |
| `disableEditArchitecture` | `boolean` | `false` | 如果为 `true`，则此列的编辑架构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_408_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubarchitecture` | `boolean` | `false` | If `true`, editing subarchitectures will be disabled for this column. |
| `disableEditSubarchitecture` | `boolean` | `false` | 如果为 `true`，则此列的编辑子架构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_409_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDesign` | `boolean` | `false` | If `true`, editing designs will be disabled for this column. |
| `disableEditDesign` | `boolean` | `false` | 如果为 `true`，则此列的编辑设计将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_410_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubdesign` | `boolean` | `false` | If `true`, editing subdesigns will be disabled for this column. |
| `disableEditSubdesign` | `boolean` | `false` | 如果为 `true`，则此列的编辑子设计将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_411_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditPattern` | `boolean` | `false` | If `true`, editing patterns will be disabled for this column. |
| `disableEditPattern` | `boolean` | `false` | 如果为 `true`，则此列的编辑模式将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_412_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubpattern` | `boolean` | `false` | If `true`, editing subpatterns will be disabled for this column. |
| `disableEditSubpattern` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模式将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_413_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTemplate` | `boolean` | `false` | If `true`, editing templates will be disabled for this column. |
| `disableEditTemplate` | `boolean` | `false` | 如果为 `true`，则此列的编辑模板将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_414_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtemplate` | `boolean` | `false` | If `true`, editing subtemplates will be disabled for this column. |
| `disableEditSubtemplate` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模板将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_415_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditStructure` | `boolean` | `false` | If `true`, editing structures will be disabled for this column. |
| `disableEditStructure` | `boolean` | `false` | 如果为 `true`，则此列的编辑结构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_416_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubstructure` | `boolean` | `false` | If `true`, editing substructures will be disabled for this column. |
| `disableEditSubstructure` | `boolean` | `false` | 如果为 `true`，则此列的编辑子结构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_417_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditComponentType` | `boolean` | `false` | If `true`, editing component types will be disabled for this column. |
| `disableEditComponentType` | `boolean` | `false` | 如果为 `true`，则此列的编辑组件类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_418_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcomponentType` | `boolean` | `false` | If `true`, editing subcomponent types will be disabled for this column. |
| `disableEditSubcomponentType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子组件类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_419_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModuleType` | `boolean` | `false` | If `true`, editing module types will be disabled for this column. |
| `disableEditModuleType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模块类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_420_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmoduleType` | `boolean` | `false` | If `true`, editing submodule types will be disabled for this column. |
| `disableEditSubmoduleType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模块类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_421_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFeatureType` | `boolean` | `false` | If `true`, editing feature types will be disabled for this column. |
| `disableEditFeatureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑功能类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_422_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubfeatureType` | `boolean` | `false` | If `true`, editing subfeature types will be disabled for this column. |
| `disableEditSubfeatureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子功能类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_423_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditCapabilityType` | `boolean` | `false` | If `true`, editing capability types will be disabled for this column. |
| `disableEditCapabilityType` | `boolean` | `false` | 如果为 `true`，则此列的编辑能力类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_424_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcapabilityType` | `boolean` | `false` | If `true`, editing subcapability types will be disabled for this column. |
| `disableEditSubcapabilityType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子能力类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_425_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditRequirementType` | `boolean` | `false` | If `true`, editing requirement types will be disabled for this column. |
| `disableEditRequirementType` | `boolean` | `false` | 如果为 `true`，则此列的编辑需求类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_426_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubrequirementType` | `boolean` | `false` | If `true`, editing subrequirement types will be disabled for this column. |
| `disableEditSubrequirementType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子需求类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_427_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditConstraintType` | `boolean` | `false` | If `true`, editing constraint types will be disabled for this column. |
| `disableEditConstraintType` | `boolean` | `false` | 如果为 `true`，则此列的编辑约束类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_428_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubconstraintType` | `boolean` | `false` | If `true`, editing subconstraint types will be disabled for this column. |
| `disableEditSubconstraintType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子约束类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_429_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditAssumptionType` | `boolean` | `false` | If `true`, editing assumption types will be disabled for this column. |
| `disableEditAssumptionType` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_430_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubassumptionType` | `boolean` | `false` | If `true`, editing subassumption types will be disabled for this column. |
| `disableEditSubassumptionType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_431_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditHypothesisType` | `boolean` | `false` | If `true`, editing hypothesis types will be disabled for this column. |
| `disableEditHypothesisType` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_432_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubhypothesisType` | `boolean` | `false` | If `true`, editing subhypothesis types will be disabled for this column. |
| `disableEditSubhypothesisType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_433_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTheoryType` | `boolean` | `false` | If `true`, editing theory types will be disabled for this column. |
| `disableEditTheoryType` | `boolean` | `false` | 如果为 `true`，则此列的编辑理论类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_434_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtheoryType` | `boolean` | `false` | If `true`, editing subtheory types will be disabled for this column. |
| `disableEditSubtheoryType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子理论类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_435_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModelType` | `boolean` | `false` | If `true`, editing model types will be disabled for this column. |
| `disableEditModelType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模型类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_436_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmodelType` | `boolean` | `false` | If `true`, editing submodel types will be disabled for this column. |
| `disableEditSubmodelType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模型类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_437_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFrameworkType` | `boolean` | `false` | If `true`, editing framework types will be disabled for this column. |
| `disableEditFrameworkType` | `boolean` | `false` | 如果为 `true`，则此列的编辑框架类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_438_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubframeworkType` | `boolean` | `false` | If `true`, editing subframework types will be disabled for this column. |
| `disableEditSubframeworkType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子框架类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_439_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditArchitectureType` | `boolean` | `false` | If `true`, editing architecture types will be disabled for this column. |
| `disableEditArchitectureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑架构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_440_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubarchitectureType` | `boolean` | `false` | If `true`, editing subarchitecture types will be disabled for this column. |
| `disableEditSubarchitectureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子架构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_441_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDesignType` | `boolean` | `false` | If `true`, editing design types will be disabled for this column. |
| `disableEditDesignType` | `boolean` | `false` | 如果为 `true`，则此列的编辑设计类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_442_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubdesignType` | `boolean` | `false` | If `true`, editing subdesign types will be disabled for this column. |
| `disableEditSubdesignType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子设计类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_443_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditPatternType` | `boolean` | `false` | If `true`, editing pattern types will be disabled for this column. |
| `disableEditPatternType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模式类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_444_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubpatternType` | `boolean` | `false` | If `true`, editing subpattern types will be disabled for this column. |
| `disableEditSubpatternType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模式类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_445_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTemplateType` | `boolean` | `false` | If `true`, editing template types will be disabled for this column. |
| `disableEditTemplateType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模板类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_446_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtemplateType` | `boolean` | `false` | If `true`, editing subtemplate types will be disabled for this column. |
| `disableEditSubtemplateType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模板类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_447_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditStructureType` | `boolean` | `false` | If `true`, editing structure types will be disabled for this column. |
| `disableEditStructureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑结构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_448_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubstructureType` | `boolean` | `false` | If `true`, editing substructure types will be disabled for this column. |
| `disableEditSubstructureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子结构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_449_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEdit` | `boolean` | `false` | If `true`, editing will be disabled for this column. |
| `disableEdit` | `boolean` | `false` | 如果为 `true`，则此列的编辑将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_450_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditCell` | `boolean` | `false` | If `true`, editing cells will be disabled for this column. |
| `disableEditCell` | `boolean` | `false` | 如果为 `true`，则此列的编辑单元格将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_451_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditRow` | `boolean` | `false` | If `true`, editing rows will be disabled for this column. |
| `disableEditRow` | `boolean` | `false` | 如果为 `true`，则此列的编辑行将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_452_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditForm` | `boolean` | `false` | If `true`, editing forms will be disabled for this column. |
| `disableEditForm` | `boolean` | `false` | 如果为 `true`，则此列的编辑表单将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_453_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDialog` | `boolean` | `false` | If `true`, editing dialogs will be disabled for this column. |
| `disableEditDialog` | `boolean` | `false` | 如果为 `true`，则此列的编辑对话框将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_454_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModal` | `boolean` | `false` | If `true`, editing modals will be disabled for this column. |
| `disableEditModal` | `boolean` | `false` | 如果为 `true`，则此列的编辑模态框将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_455_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDrawer` | `boolean` | `false` | If `true`, editing drawers will be disabled for this column. |
| `disableEditDrawer` | `boolean` | `false` | 如果为 `true`，则此列的编辑抽屉将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_456_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSidebar` | `boolean` | `false` | If `true`, editing sidebars will be disabled for this column. |
| `disableEditSidebar` | `boolean` | `false` | 如果为 `true`，则此列的编辑侧边栏将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_457_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditPanel` | `boolean` | `false` | If `true`, editing panels will be disabled for this column. |
| `disableEditPanel` | `boolean` | `false` | 如果为 `true`，则此列的编辑面板将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_458_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSection` | `boolean` | `false` | If `true`, editing sections will be disabled for this column. |
| `disableEditSection` | `boolean` | `false` | 如果为 `true`，则此列的编辑部分将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_459_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditGroup` | `boolean` | `false` | If `true`, editing groups will be disabled for this column. |
| `disableEditGroup` | `boolean` | `false` | 如果为 `true`，则此列的编辑组将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_460_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubgroup` | `boolean` | `false` | If `true`, editing subgroups will be disabled for this column. |
| `disableEditSubgroup` | `boolean` | `false` | 如果为 `true`，则此列的编辑子组将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_461_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditItem` | `boolean` | `false` | If `true`, editing items will be disabled for this column. |
| `disableEditItem` | `boolean` | `false` | 如果为 `true`，则此列的编辑项将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_462_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubitem` | `boolean` | `false` | If `true`, editing subitems will be disabled for this column. |
| `disableEditSubitem` | `boolean` | `false` | 如果为 `true`，则此列的编辑子项将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_463_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditElement` | `boolean` | `false` | If `true`, editing elements will be disabled for this column. |
| `disableEditElement` | `boolean` | `false` | 如果为 `true`，则此列的编辑元素将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_464_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubelement` | `boolean` | `false` | If `true`, editing subelements will be disabled for this column. |
| `disableEditSubelement` | `boolean` | `false` | 如果为 `true`，则此列的编辑子元素将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_465_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditComponent` | `boolean` | `false` | If `true`, editing components will be disabled for this column. |
| `disableEditComponent` | `boolean` | `false` | 如果为 `true`，则此列的编辑组件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_466_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcomponent` | `boolean` | `false` | If `true`, editing subcomponents will be disabled for this column. |
| `disableEditSubcomponent` | `boolean` | `false` | 如果为 `true`，则此列的编辑子组件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_467_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModule` | `boolean` | `false` | If `true`, editing modules will be disabled for this column. |
| `disableEditModule` | `boolean` | `false` | 如果为 `true`，则此列的编辑模块将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_468_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmodule` | `boolean` | `false` | If `true`, editing submodules will be disabled for this column. |
| `disableEditSubmodule` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模块将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_469_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFeature` | `boolean` | `false` | If `true`, editing features will be disabled for this column. |
| `disableEditFeature` | `boolean` | `false` | 如果为 `true`，则此列的编辑功能将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_470_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubfeature` | `boolean` | `false` | If `true`, editing subfeatures will be disabled for this column. |
| `disableEditSubfeature` | `boolean` | `false` | 如果为 `true`，则此列的编辑子功能将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_471_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditCapability` | `boolean` | `false` | If `true`, editing capabilities will be disabled for this column. |
| `disableEditCapability` | `boolean` | `false` | 如果为 `true`，则此列的编辑能力将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_472_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcapability` | `boolean` | `false` | If `true`, editing subcapabilities will be disabled for this column. |
| `disableEditSubcapability` | `boolean` | `false` | 如果为 `true`，则此列的编辑子能力将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_473_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditRequirement` | `boolean` | `false` | If `true`, editing requirements will be disabled for this column. |
| `disableEditRequirement` | `boolean` | `false` | 如果为 `true`，则此列的编辑需求将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_474_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubrequirement` | `boolean` | `false` | If `true`, editing subrequirements will be disabled for this column. |
| `disableEditSubrequirement` | `boolean` | `false` | 如果为 `true`，则此列的编辑子需求将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_475_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditConstraint` | `boolean` | `false` | If `true`, editing constraints will be disabled for this column. |
| `disableEditConstraint` | `boolean` | `false` | 如果为 `true`，则此列的编辑约束将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_476_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubconstraint` | `boolean` | `false` | If `true`, editing subconstraints will be disabled for this column. |
| `disableEditSubconstraint` | `boolean` | `false` | 如果为 `true`，则此列的编辑子约束将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_477_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditAssumption` | `boolean` | `false` | If `true`, editing assumptions will be disabled for this column. |
| `disableEditAssumption` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_478_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubassumption` | `boolean` | `false` | If `true`, editing subassumptions will be disabled for this column. |
| `disableEditSubassumption` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_479_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditHypothesis` | `boolean` | `false` | If `true`, editing hypotheses will be disabled for this column. |
| `disableEditHypothesis` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_480_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubhypothesis` | `boolean` | `false` | If `true`, editing subhypotheses will be disabled for this column. |
| `disableEditSubhypothesis` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_481_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTheory` | `boolean` | `false` | If `true`, editing theories will be disabled for this column. |
| `disableEditTheory` | `boolean` | `false` | 如果为 `true`，则此列的编辑理论将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_482_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtheory` | `boolean` | `false` | If `true`, editing subtheories will be disabled for this column. |
| `disableEditSubtheory` | `boolean` | `false` | 如果为 `true`，则此列的编辑子理论将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_483_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModel` | `boolean` | `false` | If `true`, editing models will be disabled for this column. |
| `disableEditModel` | `boolean` | `false` | 如果为 `true`，则此列的编辑模型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_484_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmodel` | `boolean` | `false` | If `true`, editing submodels will be disabled for this column. |
| `disableEditSubmodel` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_485_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFramework` | `boolean` | `false` | If `true`, editing frameworks will be disabled for this column. |
| `disableEditFramework` | `boolean` | `false` | 如果为 `true`，则此列的编辑框架将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_486_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubframework` | `boolean` | `false` | If `true`, editing subframeworks will be disabled for this column. |
| `disableEditSubframework` | `boolean` | `false` | 如果为 `true`，则此列的编辑子框架将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_487_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditArchitecture` | `boolean` | `false` | If `true`, editing architectures will be disabled for this column. |
| `disableEditArchitecture` | `boolean` | `false` | 如果为 `true`，则此列的编辑架构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_488_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubarchitecture` | `boolean` | `false` | If `true`, editing subarchitectures will be disabled for this column. |
| `disableEditSubarchitecture` | `boolean` | `false` | 如果为 `true`，则此列的编辑子架构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_489_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDesign` | `boolean` | `false` | If `true`, editing designs will be disabled for this column. |
| `disableEditDesign` | `boolean` | `false` | 如果为 `true`，则此列的编辑设计将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_490_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubdesign` | `boolean` | `false` | If `true`, editing subdesigns will be disabled for this column. |
| `disableEditSubdesign` | `boolean` | `false` | 如果为 `true`，则此列的编辑子设计将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_491_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditPattern` | `boolean` | `false` | If `true`, editing patterns will be disabled for this column. |
| `disableEditPattern` | `boolean` | `false` | 如果为 `true`，则此列的编辑模式将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_492_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubpattern` | `boolean` | `false` | If `true`, editing subpatterns will be disabled for this column. |
| `disableEditSubpattern` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模式将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_493_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTemplate` | `boolean` | `false` | If `true`, editing templates will be disabled for this column. |
| `disableEditTemplate` | `boolean` | `false` | 如果为 `true`，则此列的编辑模板将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_494_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtemplate` | `boolean` | `false` | If `true`, editing subtemplates will be disabled for this column. |
| `disableEditSubtemplate` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模板将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_495_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditStructure` | `boolean` | `false` | If `true`, editing structures will be disabled for this column. |
| `disableEditStructure` | `boolean` | `false` | 如果为 `true`，则此列的编辑结构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_496_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubstructure` | `boolean` | `false` | If `true`, editing substructures will be disabled for this column. |
| `disableEditSubstructure` | `boolean` | `false` | 如果为 `true`，则此列的编辑子结构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_497_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditComponentType` | `boolean` | `false` | If `true`, editing component types will be disabled for this column. |
| `disableEditComponentType` | `boolean` | `false` | 如果为 `true`，则此列的编辑组件类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_498_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcomponentType` | `boolean` | `false` | If `true`, editing subcomponent types will be disabled for this column. |
| `disableEditSubcomponentType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子组件类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_499_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModuleType` | `boolean` | `false` | If `true`, editing module types will be disabled for this column. |
| `disableEditModuleType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模块类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_500_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmoduleType` | `boolean` | `false` | If `true`, editing submodule types will be disabled for this column. |
| `disableEditSubmoduleType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模块类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_501_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFeatureType` | `boolean` | `false` | If `true`, editing feature types will be disabled for this column. |
| `disableEditFeatureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑功能类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_502_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubfeatureType` | `boolean` | `false` | If `true`, editing subfeature types will be disabled for this column. |
| `disableEditSubfeatureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子功能类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_503_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditCapabilityType` | `boolean` | `false` | If `true`, editing capability types will be disabled for this column. |
| `disableEditCapabilityType` | `boolean` | `false` | 如果为 `true`，则此列的编辑能力类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_504_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcapabilityType` | `boolean` | `false` | If `true`, editing subcapability types will be disabled for this column. |
| `disableEditSubcapabilityType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子能力类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_505_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditRequirementType` | `boolean` | `false` | If `true`, editing requirement types will be disabled for this column. |
| `disableEditRequirementType` | `boolean` | `false` | 如果为 `true`，则此列的编辑需求类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_506_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubrequirementType` | `boolean` | `false` | If `true`, editing subrequirement types will be disabled for this column. |
| `disableEditSubrequirementType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子需求类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_507_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditConstraintType` | `boolean` | `false` | If `true`, editing constraint types will be disabled for this column. |
| `disableEditConstraintType` | `boolean` | `false` | 如果为 `true`，则此列的编辑约束类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_508_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubconstraintType` | `boolean` | `false` | If `true`, editing subconstraint types will be disabled for this column. |
| `disableEditSubconstraintType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子约束类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_509_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditAssumptionType` | `boolean` | `false` | If `true`, editing assumption types will be disabled for this column. |
| `disableEditAssumptionType` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_510_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubassumptionType` | `boolean` | `false` | If `true`, editing subassumption types will be disabled for this column. |
| `disableEditSubassumptionType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_511_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditHypothesisType` | `boolean` | `false` | If `true`, editing hypothesis types will be disabled for this column. |
| `disableEditHypothesisType` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_512_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubhypothesisType` | `boolean` | `false` | If `true`, editing subhypothesis types will be disabled for this column. |
| `disableEditSubhypothesisType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_513_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTheoryType` | `boolean` | `false` | If `true`, editing theory types will be disabled for this column. |
| `disableEditTheoryType` | `boolean` | `false` | 如果为 `true`，则此列的编辑理论类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_514_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtheoryType` | `boolean` | `false` | If `true`, editing subtheory types will be disabled for this column. |
| `disableEditSubtheoryType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子理论类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_515_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModelType` | `boolean` | `false` | If `true`, editing model types will be disabled for this column. |
| `disableEditModelType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模型类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_516_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmodelType` | `boolean` | `false` | If `true`, editing submodel types will be disabled for this column. |
| `disableEditSubmodelType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模型类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_517_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFrameworkType` | `boolean` | `false` | If `true`, editing framework types will be disabled for this column. |
| `disableEditFrameworkType` | `boolean` | `false` | 如果为 `true`，则此列的编辑框架类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_518_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubframeworkType` | `boolean` | `false` | If `true`, editing subframework types will be disabled for this column. |
| `disableEditSubframeworkType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子框架类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_519_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditArchitectureType` | `boolean` | `false` | If `true`, editing architecture types will be disabled for this column. |
| `disableEditArchitectureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑架构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_520_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubarchitectureType` | `boolean` | `false` | If `true`, editing subarchitecture types will be disabled for this column. |
| `disableEditSubarchitectureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子架构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_521_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDesignType` | `boolean` | `false` | If `true`, editing design types will be disabled for this column. |
| `disableEditDesignType` | `boolean` | `false` | 如果为 `true`，则此列的编辑设计类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_522_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubdesignType` | `boolean` | `false` | If `true`, editing subdesign types will be disabled for this column. |
| `disableEditSubdesignType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子设计类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_523_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditPatternType` | `boolean` | `false` | If `true`, editing pattern types will be disabled for this column. |
| `disableEditPatternType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模式类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_524_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubpatternType` | `boolean` | `false` | If `true`, editing subpattern types will be disabled for this column. |
| `disableEditSubpatternType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模式类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_525_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTemplateType` | `boolean` | `false` | If `true`, editing template types will be disabled for this column. |
| `disableEditTemplateType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模板类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_526_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtemplateType` | `boolean` | `false` | If `true`, editing subtemplate types will be disabled for this column. |
| `disableEditSubtemplateType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模板类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_527_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditStructureType` | `boolean` | `false` | If `true`, editing structure types will be disabled for this column. |
| `disableEditStructureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑结构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_528_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubstructureType` | `boolean` | `false` | If `true`, editing substructure types will be disabled for this column. |
| `disableEditSubstructureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子结构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_529_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEdit` | `boolean` | `false` | If `true`, editing will be disabled for this column. |
| `disableEdit` | `boolean` | `false` | 如果为 `true`，则此列的编辑将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_530_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditCell` | `boolean` | `false` | If `true`, editing cells will be disabled for this column. |
| `disableEditCell` | `boolean` | `false` | 如果为 `true`，则此列的编辑单元格将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_531_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditRow` | `boolean` | `false` | If `true`, editing rows will be disabled for this column. |
| `disableEditRow` | `boolean` | `false` | 如果为 `true`，则此列的编辑行将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_532_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditForm` | `boolean` | `false` | If `true`, editing forms will be disabled for this column. |
| `disableEditForm` | `boolean` | `false` | 如果为 `true`，则此列的编辑表单将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_533_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDialog` | `boolean` | `false` | If `true`, editing dialogs will be disabled for this column. |
| `disableEditDialog` | `boolean` | `false` | 如果为 `true`，则此列的编辑对话框将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_534_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModal` | `boolean` | `false` | If `true`, editing modals will be disabled for this column. |
| `disableEditModal` | `boolean` | `false` | 如果为 `true`，则此列的编辑模态框将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_535_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDrawer` | `boolean` | `false` | If `true`, editing drawers will be disabled for this column. |
| `disableEditDrawer` | `boolean` | `false` | 如果为 `true`，则此列的编辑抽屉将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_536_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSidebar` | `boolean` | `false` | If `true`, editing sidebars will be disabled for this column. |
| `disableEditSidebar` | `boolean` | `false` | 如果为 `true`，则此列的编辑侧边栏将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_537_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditPanel` | `boolean` | `false` | If `true`, editing panels will be disabled for this column. |
| `disableEditPanel` | `boolean` | `false` | 如果为 `true`，则此列的编辑面板将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_538_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSection` | `boolean` | `false` | If `true`, editing sections will be disabled for this column. |
| `disableEditSection` | `boolean` | `false` | 如果为 `true`，则此列的编辑部分将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_539_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditGroup` | `boolean` | `false` | If `true`, editing groups will be disabled for this column. |
| `disableEditGroup` | `boolean` | `false` | 如果为 `true`，则此列的编辑组将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_540_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubgroup` | `boolean` | `false` | If `true`, editing subgroups will be disabled for this column. |
| `disableEditSubgroup` | `boolean` | `false` | 如果为 `true`，则此列的编辑子组将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_541_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditItem` | `boolean` | `false` | If `true`, editing items will be disabled for this column. |
| `disableEditItem` | `boolean` | `false` | 如果为 `true`，则此列的编辑项将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_542_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubitem` | `boolean` | `false` | If `true`, editing subitems will be disabled for this column. |
| `disableEditSubitem` | `boolean` | `false` | 如果为 `true`，则此列的编辑子项将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_543_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditElement` | `boolean` | `false` | If `true`, editing elements will be disabled for this column. |
| `disableEditElement` | `boolean` | `false` | 如果为 `true`，则此列的编辑元素将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_544_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubelement` | `boolean` | `false` | If `true`, editing subelements will be disabled for this column. |
| `disableEditSubelement` | `boolean` | `false` | 如果为 `true`，则此列的编辑子元素将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_545_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditComponent` | `boolean` | `false` | If `true`, editing components will be disabled for this column. |
| `disableEditComponent` | `boolean` | `false` | 如果为 `true`，则此列的编辑组件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_546_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcomponent` | `boolean` | `false` | If `true`, editing subcomponents will be disabled for this column. |
| `disableEditSubcomponent` | `boolean` | `false` | 如果为 `true`，则此列的编辑子组件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_547_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModule` | `boolean` | `false` | If `true`, editing modules will be disabled for this column. |
| `disableEditModule` | `boolean` | `false` | 如果为 `true`，则此列的编辑模块将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_548_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmodule` | `boolean` | `false` | If `true`, editing submodules will be disabled for this column. |
| `disableEditSubmodule` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模块将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_549_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFeature` | `boolean` | `false` | If `true`, editing features will be disabled for this column. |
| `disableEditFeature` | `boolean` | `false` | 如果为 `true`，则此列的编辑功能将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_550_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubfeature` | `boolean` | `false` | If `true`, editing subfeatures will be disabled for this column. |
| `disableEditSubfeature` | `boolean` | `false` | 如果为 `true`，则此列的编辑子功能将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_551_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditCapability` | `boolean` | `false` | If `true`, editing capabilities will be disabled for this column. |
| `disableEditCapability` | `boolean` | `false` | 如果为 `true`，则此列的编辑能力将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_552_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcapability` | `boolean` | `false` | If `true`, editing subcapabilities will be disabled for this column. |
| `disableEditSubcapability` | `boolean` | `false` | 如果为 `true`，则此列的编辑子能力将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_553_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditRequirement` | `boolean` | `false` | If `true`, editing requirements will be disabled for this column. |
| `disableEditRequirement` | `boolean` | `false` | 如果为 `true`，则此列的编辑需求将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_554_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubrequirement` | `boolean` | `false` | If `true`, editing subrequirements will be disabled for this column. |
| `disableEditSubrequirement` | `boolean` | `false` | 如果为 `true`，则此列的编辑子需求将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_555_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditConstraint` | `boolean` | `false` | If `true`, editing constraints will be disabled for this column. |
| `disableEditConstraint` | `boolean` | `false` | 如果为 `true`，则此列的编辑约束将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_556_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubconstraint` | `boolean` | `false` | If `true`, editing subconstraints will be disabled for this column. |
| `disableEditSubconstraint` | `boolean` | `false` | 如果为 `true`，则此列的编辑子约束将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_557_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditAssumption` | `boolean` | `false` | If `true`, editing assumptions will be disabled for this column. |
| `disableEditAssumption` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_558_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubassumption` | `boolean` | `false` | If `true`, editing subassumptions will be disabled for this column. |
| `disableEditSubassumption` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_559_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditHypothesis` | `boolean` | `false` | If `true`, editing hypotheses will be disabled for this column. |
| `disableEditHypothesis` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_560_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubhypothesis` | `boolean` | `false` | If `true`, editing subhypotheses will be disabled for this column. |
| `disableEditSubhypothesis` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_561_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTheory` | `boolean` | `false` | If `true`, editing theories will be disabled for this column. |
| `disableEditTheory` | `boolean` | `false` | 如果为 `true`，则此列的编辑理论将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_562_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtheory` | `boolean` | `false` | If `true`, editing subtheories will be disabled for this column. |
| `disableEditSubtheory` | `boolean` | `false` | 如果为 `true`，则此列的编辑子理论将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_563_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModel` | `boolean` | `false` | If `true`, editing models will be disabled for this column. |
| `disableEditModel` | `boolean` | `false` | 如果为 `true`，则此列的编辑模型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_564_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmodel` | `boolean` | `false` | If `true`, editing submodels will be disabled for this column. |
| `disableEditSubmodel` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_565_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFramework` | `boolean` | `false` | If `true`, editing frameworks will be disabled for this column. |
| `disableEditFramework` | `boolean` | `false` | 如果为 `true`，则此列的编辑框架将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_566_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubframework` | `boolean` | `false` | If `true`, editing subframeworks will be disabled for this column. |
| `disableEditSubframework` | `boolean` | `false` | 如果为 `true`，则此列的编辑子框架将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_567_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditArchitecture` | `boolean` | `false` | If `true`, editing architectures will be disabled for this column. |
| `disableEditArchitecture` | `boolean` | `false` | 如果为 `true`，则此列的编辑架构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_568_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubarchitecture` | `boolean` | `false` | If `true`, editing subarchitectures will be disabled for this column. |
| `disableEditSubarchitecture` | `boolean` | `false` | 如果为 `true`，则此列的编辑子架构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_569_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDesign` | `boolean` | `false` | If `true`, editing designs will be disabled for this column. |
| `disableEditDesign` | `boolean` | `false` | 如果为 `true`，则此列的编辑设计将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_570_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubdesign` | `boolean` | `false` | If `true`, editing subdesigns will be disabled for this column. |
| `disableEditSubdesign` | `boolean` | `false` | 如果为 `true`，则此列的编辑子设计将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_571_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditPattern` | `boolean` | `false` | If `true`, editing patterns will be disabled for this column. |
| `disableEditPattern` | `boolean` | `false` | 如果为 `true`，则此列的编辑模式将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_572_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubpattern` | `boolean` | `false` | If `true`, editing subpatterns will be disabled for this column. |
| `disableEditSubpattern` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模式将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_573_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTemplate` | `boolean` | `false` | If `true`, editing templates will be disabled for this column. |
| `disableEditTemplate` | `boolean` | `false` | 如果为 `true`，则此列的编辑模板将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_574_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtemplate` | `boolean` | `false` | If `true`, editing subtemplates will be disabled for this column. |
| `disableEditSubtemplate` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模板将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_575_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditStructure` | `boolean` | `false` | If `true`, editing structures will be disabled for this column. |
| `disableEditStructure` | `boolean` | `false` | 如果为 `true`，则此列的编辑结构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_576_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubstructure` | `boolean` | `false` | If `true`, editing substructures will be disabled for this column. |
| `disableEditSubstructure` | `boolean` | `false` | 如果为 `true`，则此列的编辑子结构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_577_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditComponentType` | `boolean` | `false` | If `true`, editing component types will be disabled for this column. |
| `disableEditComponentType` | `boolean` | `false` | 如果为 `true`，则此列的编辑组件类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_578_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcomponentType` | `boolean` | `false` | If `true`, editing subcomponent types will be disabled for this column. |
| `disableEditSubcomponentType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子组件类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_579_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModuleType` | `boolean` | `false` | If `true`, editing module types will be disabled for this column. |
| `disableEditModuleType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模块类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_580_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmoduleType` | `boolean` | `false` | If `true`, editing submodule types will be disabled for this column. |
| `disableEditSubmoduleType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模块类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_581_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFeatureType` | `boolean` | `false` | If `true`, editing feature types will be disabled for this column. |
| `disableEditFeatureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑功能类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_582_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubfeatureType` | `boolean` | `false` | If `true`, editing subfeature types will be disabled for this column. |
| `disableEditSubfeatureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子功能类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_583_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditCapabilityType` | `boolean` | `false` | If `true`, editing capability types will be disabled for this column. |
| `disableEditCapabilityType` | `boolean` | `false` | 如果为 `true`，则此列的编辑能力类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_584_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcapabilityType` | `boolean` | `false` | If `true`, editing subcapability types will be disabled for this column. |
| `disableEditSubcapabilityType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子能力类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_585_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditRequirementType` | `boolean` | `false` | If `true`, editing requirement types will be disabled for this column. |
| `disableEditRequirementType` | `boolean` | `false` | 如果为 `true`，则此列的编辑需求类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_586_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubrequirementType` | `boolean` | `false` | If `true`, editing subrequirement types will be disabled for this column. |
| `disableEditSubrequirementType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子需求类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_587_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditConstraintType` | `boolean` | `false` | If `true`, editing constraint types will be disabled for this column. |
| `disableEditConstraintType` | `boolean` | `false` | 如果为 `true`，则此列的编辑约束类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_588_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubconstraintType` | `boolean` | `false` | If `true`, editing subconstraint types will be disabled for this column. |
| `disableEditSubconstraintType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子约束类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_589_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditAssumptionType` | `boolean` | `false` | If `true`, editing assumption types will be disabled for this column. |
| `disableEditAssumptionType` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_590_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubassumptionType` | `boolean` | `false` | If `true`, editing subassumption types will be disabled for this column. |
| `disableEditSubassumptionType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_591_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditHypothesisType` | `boolean` | `false` | If `true`, editing hypothesis types will be disabled for this column. |
| `disableEditHypothesisType` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_592_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubhypothesisType` | `boolean` | `false` | If `true`, editing subhypothesis types will be disabled for this column. |
| `disableEditSubhypothesisType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_593_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTheoryType` | `boolean` | `false` | If `true`, editing theory types will be disabled for this column. |
| `disableEditTheoryType` | `boolean` | `false` | 如果为 `true`，则此列的编辑理论类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_594_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtheoryType` | `boolean` | `false` | If `true`, editing subtheory types will be disabled for this column. |
| `disableEditSubtheoryType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子理论类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_595_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModelType` | `boolean` | `false` | If `true`, editing model types will be disabled for this column. |
| `disableEditModelType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模型类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_596_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmodelType` | `boolean` | `false` | If `true`, editing submodel types will be disabled for this column. |
| `disableEditSubmodelType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模型类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_597_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFrameworkType` | `boolean` | `false` | If `true`, editing framework types will be disabled for this column. |
| `disableEditFrameworkType` | `boolean` | `false` | 如果为 `true`，则此列的编辑框架类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_598_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubframeworkType` | `boolean` | `false` | If `true`, editing subframework types will be disabled for this column. |
| `disableEditSubframeworkType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子框架类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_599_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditArchitectureType` | `boolean` | `false` | If `true`, editing architecture types will be disabled for this column. |
| `disableEditArchitectureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑架构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_600_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubarchitectureType` | `boolean` | `false` | If `true`, editing subarchitecture types will be disabled for this column. |
| `disableEditSubarchitectureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子架构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_601_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDesignType` | `boolean` | `false` | If `true`, editing design types will be disabled for this column. |
| `disableEditDesignType` | `boolean` | `false` | 如果为 `true`，则此列的编辑设计类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_602_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubdesignType` | `boolean` | `false` | If `true`, editing subdesign types will be disabled for this column. |
| `disableEditSubdesignType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子设计类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_603_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditPatternType` | `boolean` | `false` | If `true`, editing pattern types will be disabled for this column. |
| `disableEditPatternType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模式类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_604_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubpatternType` | `boolean` | `false` | If `true`, editing subpattern types will be disabled for this column. |
| `disableEditSubpatternType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模式类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_605_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTemplateType` | `boolean` | `false` | If `true`, editing template types will be disabled for this column. |
| `disableEditTemplateType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模板类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_606_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtemplateType` | `boolean` | `false` | If `true`, editing subtemplate types will be disabled for this column. |
| `disableEditSubtemplateType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模板类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_607_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditStructureType` | `boolean` | `false` | If `true`, editing structure types will be disabled for this column. |
| `disableEditStructureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑结构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_608_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubstructureType` | `boolean` | `false` | If `true`, editing substructure types will be disabled for this column. |
| `disableEditSubstructureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子结构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_609_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEdit` | `boolean` | `false` | If `true`, editing will be disabled for this column. |
| `disableEdit` | `boolean` | `false` | 如果为 `true`，则此列的编辑将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_610_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditCell` | `boolean` | `false` | If `true`, editing cells will be disabled for this column. |
| `disableEditCell` | `boolean` | `false` | 如果为 `true`，则此列的编辑单元格将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_611_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditRow` | `boolean` | `false` | If `true`, editing rows will be disabled for this column. |
| `disableEditRow` | `boolean` | `false` | 如果为 `true`，则此列的编辑行将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_612_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditForm` | `boolean` | `false` | If `true`, editing forms will be disabled for this column. |
| `disableEditForm` | `boolean` | `false` | 如果为 `true`，则此列的编辑表单将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_613_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDialog` | `boolean` | `false` | If `true`, editing dialogs will be disabled for this column. |
| `disableEditDialog` | `boolean` | `false` | 如果为 `true`，则此列的编辑对话框将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_614_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModal` | `boolean` | `false` | If `true`, editing modals will be disabled for this column. |
| `disableEditModal` | `boolean` | `false` | 如果为 `true`，则此列的编辑模态框将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_615_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDrawer` | `boolean` | `false` | If `true`, editing drawers will be disabled for this column. |
| `disableEditDrawer` | `boolean` | `false` | 如果为 `true`，则此列的编辑抽屉将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_616_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSidebar` | `boolean` | `false` | If `true`, editing sidebars will be disabled for this column. |
| `disableEditSidebar` | `boolean` | `false` | 如果为 `true`，则此列的编辑侧边栏将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_617_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditPanel` | `boolean` | `false` | If `true`, editing panels will be disabled for this column. |
| `disableEditPanel` | `boolean` | `false` | 如果为 `true`，则此列的编辑面板将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_618_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSection` | `boolean` | `false` | If `true`, editing sections will be disabled for this column. |
| `disableEditSection` | `boolean` | `false` | 如果为 `true`，则此列的编辑部分将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_619_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditGroup` | `boolean` | `false` | If `true`, editing groups will be disabled for this column. |
| `disableEditGroup` | `boolean` | `false` | 如果为 `true`，则此列的编辑组将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_620_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubgroup` | `boolean` | `false` | If `true`, editing subgroups will be disabled for this column. |
| `disableEditSubgroup` | `boolean` | `false` | 如果为 `true`，则此列的编辑子组将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_621_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditItem` | `boolean` | `false` | If `true`, editing items will be disabled for this column. |
| `disableEditItem` | `boolean` | `false` | 如果为 `true`，则此列的编辑项将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_622_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubitem` | `boolean` | `false` | If `true`, editing subitems will be disabled for this column. |
| `disableEditSubitem` | `boolean` | `false` | 如果为 `true`，则此列的编辑子项将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_623_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditElement` | `boolean` | `false` | If `true`, editing elements will be disabled for this column. |
| `disableEditElement` | `boolean` | `false` | 如果为 `true`，则此列的编辑元素将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_624_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubelement` | `boolean` | `false` | If `true`, editing subelements will be disabled for this column. |
| `disableEditSubelement` | `boolean` | `false` | 如果为 `true`，则此列的编辑子元素将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_625_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditComponent` | `boolean` | `false` | If `true`, editing components will be disabled for this column. |
| `disableEditComponent` | `boolean` | `false` | 如果为 `true`，则此列的编辑组件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_626_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcomponent` | `boolean` | `false` | If `true`, editing subcomponents will be disabled for this column. |
| `disableEditSubcomponent` | `boolean` | `false` | 如果为 `true`，则此列的编辑子组件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_627_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModule` | `boolean` | `false` | If `true`, editing modules will be disabled for this column. |
| `disableEditModule` | `boolean` | `false` | 如果为 `true`，则此列的编辑模块将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_628_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmodule` | `boolean` | `false` | If `true`, editing submodules will be disabled for this column. |
| `disableEditSubmodule` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模块将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_629_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFeature` | `boolean` | `false` | If `true`, editing features will be disabled for this column. |
| `disableEditFeature` | `boolean` | `false` | 如果为 `true`，则此列的编辑功能将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_630_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubfeature` | `boolean` | `false` | If `true`, editing subfeatures will be disabled for this column. |
| `disableEditSubfeature` | `boolean` | `false` | 如果为 `true`，则此列的编辑子功能将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_631_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditCapability` | `boolean` | `false` | If `true`, editing capabilities will be disabled for this column. |
| `disableEditCapability` | `boolean` | `false` | 如果为 `true`，则此列的编辑能力将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_632_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcapability` | `boolean` | `false` | If `true`, editing subcapabilities will be disabled for this column. |
| `disableEditSubcapability` | `boolean` | `false` | 如果为 `true`，则此列的编辑子能力将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_633_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditRequirement` | `boolean` | `false` | If `true`, editing requirements will be disabled for this column. |
| `disableEditRequirement` | `boolean` | `false` | 如果为 `true`，则此列的编辑需求将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_634_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubrequirement` | `boolean` | `false` | If `true`, editing subrequirements will be disabled for this column. |
| `disableEditSubrequirement` | `boolean` | `false` | 如果为 `true`，则此列的编辑子需求将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_635_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditConstraint` | `boolean` | `false` | If `true`, editing constraints will be disabled for this column. |
| `disableEditConstraint` | `boolean` | `false` | 如果为 `true`，则此列的编辑约束将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_636_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubconstraint` | `boolean` | `false` | If `true`, editing subconstraints will be disabled for this column. |
| `disableEditSubconstraint` | `boolean` | `false` | 如果为 `true`，则此列的编辑子约束将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_637_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditAssumption` | `boolean` | `false` | If `true`, editing assumptions will be disabled for this column. |
| `disableEditAssumption` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_638_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubassumption` | `boolean` | `false` | If `true`, editing subassumptions will be disabled for this column. |
| `disableEditSubassumption` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_639_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditHypothesis` | `boolean` | `false` | If `true`, editing hypotheses will be disabled for this column. |
| `disableEditHypothesis` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_640_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubhypothesis` | `boolean` | `false` | If `true`, editing subhypotheses will be disabled for this column. |
| `disableEditSubhypothesis` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_641_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTheory` | `boolean` | `false` | If `true`, editing theories will be disabled for this column. |
| `disableEditTheory` | `boolean` | `false` | 如果为 `true`，则此列的编辑理论将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_642_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtheory` | `boolean` | `false` | If `true`, editing subtheories will be disabled for this column. |
| `disableEditSubtheory` | `boolean` | `false` | 如果为 `true`，则此列的编辑子理论将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_643_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModel` | `boolean` | `false` | If `true`, editing models will be disabled for this column. |
| `disableEditModel` | `boolean` | `false` | 如果为 `true`，则此列的编辑模型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_644_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmodel` | `boolean` | `false` | If `true`, editing submodels will be disabled for this column. |
| `disableEditSubmodel` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_645_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFramework` | `boolean` | `false` | If `true`, editing frameworks will be disabled for this column. |
| `disableEditFramework` | `boolean` | `false` | 如果为 `true`，则此列的编辑框架将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_646_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubframework` | `boolean` | `false` | If `true`, editing subframeworks will be disabled for this column. |
| `disableEditSubframework` | `boolean` | `false` | 如果为 `true`，则此列的编辑子框架将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_647_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditArchitecture` | `boolean` | `false` | If `true`, editing architectures will be disabled for this column. |
| `disableEditArchitecture` | `boolean` | `false` | 如果为 `true`，则此列的编辑架构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_648_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubarchitecture` | `boolean` | `false` | If `true`, editing subarchitectures will be disabled for this column. |
| `disableEditSubarchitecture` | `boolean` | `false` | 如果为 `true`，则此列的编辑子架构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_649_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDesign` | `boolean` | `false` | If `true`, editing designs will be disabled for this column. |
| `disableEditDesign` | `boolean` | `false` | 如果为 `true`，则此列的编辑设计将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_650_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubdesign` | `boolean` | `false` | If `true`, editing subdesigns will be disabled for this column. |
| `disableEditSubdesign` | `boolean` | `false` | 如果为 `true`，则此列的编辑子设计将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_651_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditPattern` | `boolean` | `false` | If `true`, editing patterns will be disabled for this column. |
| `disableEditPattern` | `boolean` | `false` | 如果为 `true`，则此列的编辑模式将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_652_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubpattern` | `boolean` | `false` | If `true`, editing subpatterns will be disabled for this column. |
| `disableEditSubpattern` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模式将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_653_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTemplate` | `boolean` | `false` | If `true`, editing templates will be disabled for this column. |
| `disableEditTemplate` | `boolean` | `false` | 如果为 `true`，则此列的编辑模板将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_654_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtemplate` | `boolean` | `false` | If `true`, editing subtemplates will be disabled for this column. |
| `disableEditSubtemplate` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模板将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_655_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditStructure` | `boolean` | `false` | If `true`, editing structures will be disabled for this column. |
| `disableEditStructure` | `boolean` | `false` | 如果为 `true`，则此列的编辑结构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_656_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubstructure` | `boolean` | `false` | If `true`, editing substructures will be disabled for this column. |
| `disableEditSubstructure` | `boolean` | `false` | 如果为 `true`，则此列的编辑子结构将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_657_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditComponentType` | `boolean` | `false` | If `true`, editing component types will be disabled for this column. |
| `disableEditComponentType` | `boolean` | `false` | 如果为 `true`，则此列的编辑组件类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_658_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcomponentType` | `boolean` | `false` | If `true`, editing subcomponent types will be disabled for this column. |
| `disableEditSubcomponentType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子组件类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_659_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModuleType` | `boolean` | `false` | If `true`, editing module types will be disabled for this column. |
| `disableEditModuleType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模块类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_660_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmoduleType` | `boolean` | `false` | If `true`, editing submodule types will be disabled for this column. |
| `disableEditSubmoduleType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模块类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_661_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFeatureType` | `boolean` | `false` | If `true`, editing feature types will be disabled for this column. |
| `disableEditFeatureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑功能类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_662_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubfeatureType` | `boolean` | `false` | If `true`, editing subfeature types will be disabled for this column. |
| `disableEditSubfeatureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子功能类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_663_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditCapabilityType` | `boolean` | `false` | If `true`, editing capability types will be disabled for this column. |
| `disableEditCapabilityType` | `boolean` | `false` | 如果为 `true`，则此列的编辑能力类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_664_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubcapabilityType` | `boolean` | `false` | If `true`, editing subcapability types will be disabled for this column. |
| `disableEditSubcapabilityType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子能力类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_665_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditRequirementType` | `boolean` | `false` | If `true`, editing requirement types will be disabled for this column. |
| `disableEditRequirementType` | `boolean` | `false` | 如果为 `true`，则此列的编辑需求类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_666_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubrequirementType` | `boolean` | `false` | If `true`, editing subrequirement types will be disabled for this column. |
| `disableEditSubrequirementType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子需求类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_667_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditConstraintType` | `boolean` | `false` | If `true`, editing constraint types will be disabled for this column. |
| `disableEditConstraintType` | `boolean` | `false` | 如果为 `true`，则此列的编辑约束类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_668_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubconstraintType` | `boolean` | `false` | If `true`, editing subconstraint types will be disabled for this column. |
| `disableEditSubconstraintType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子约束类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_669_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditAssumptionType` | `boolean` | `false` | If `true`, editing assumption types will be disabled for this column. |
| `disableEditAssumptionType` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_670_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubassumptionType` | `boolean` | `false` | If `true`, editing subassumption types will be disabled for this column. |
| `disableEditSubassumptionType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_671_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditHypothesisType` | `boolean` | `false` | If `true`, editing hypothesis types will be disabled for this column. |
| `disableEditHypothesisType` | `boolean` | `false` | 如果为 `true`，则此列的编辑假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_672_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubhypothesisType` | `boolean` | `false` | If `true`, editing subhypothesis types will be disabled for this column. |
| `disableEditSubhypothesisType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子假设类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_673_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditTheoryType` | `boolean` | `false` | If `true`, editing theory types will be disabled for this column. |
| `disableEditTheoryType` | `boolean` | `false` | 如果为 `true`，则此列的编辑理论类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_674_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubtheoryType` | `boolean` | `false` | If `true`, editing subtheory types will be disabled for this column. |
| `disableEditSubtheoryType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子理论类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_675_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditModelType` | `boolean` | `false` | If `true`, editing model types will be disabled for this column. |
| `disableEditModelType` | `boolean` | `false` | 如果为 `true`，则此列的编辑模型类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_676_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubmodelType` | `boolean` | `false` | If `true`, editing submodel types will be disabled for this column. |
| `disableEditSubmodelType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子模型类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_677_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditFrameworkType` | `boolean` | `false` | If `true`, editing framework types will be disabled for this column. |
| `disableEditFrameworkType` | `boolean` | `false` | 如果为 `true`，则此列的编辑框架类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_678_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubframeworkType` | `boolean` | `false` | If `true`, editing subframework types will be disabled for this column. |
| `disableEditSubframeworkType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子框架类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_679_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditArchitectureType` | `boolean` | `false` | If `true`, editing architecture types will be disabled for this column. |
| `disableEditArchitectureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑架构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_680_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubarchitectureType` | `boolean` | `false` | If `true`, editing subarchitecture types will be disabled for this column. |
| `disableEditSubarchitectureType` | `boolean` | `false` | 如果为 `true`，则此列的编辑子架构类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_681_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditDesignType` | `boolean` | `false` | If `true`, editing design types will be disabled for this column. |
| `disableEditDesignType` | `boolean` | `false` | 如果为 `true`，则此列的编辑设计类型将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_682_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableEditSubdesignType` | `boolean` | `false` | If `true`, editing subdesign types will be disabled for this column.