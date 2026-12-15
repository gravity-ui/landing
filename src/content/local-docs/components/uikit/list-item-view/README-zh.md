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

`dragHandle` 会填充行的最外层槽，位于缩进、折叠切换器和复选框之前，因此可重排列表的句柄会保留在行的边缘，无论行显示什么其他内容。该视图对拖放一无所知：库的 props 位于您传入的元素上。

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
| component        | 行渲染成的元素                                                          |          `React.ElementType`           | `'div'` |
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
| `valueParser` | `(value: any) => any` |  | A function that returns the parsed value of the cell. This is useful for converting the edited value back to its original type. |
| `valueParser` | `(value: any) => any` |  | 一个返回单元格的解析值的函数。这对于将编辑后的值转换回其原始类型很有用。 |
GRAVITY_TRANSLATION_BLOCK_18_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `align` | `'left' | 'right' | 'center'` | `'left'` | The alignment of the cell content. |
| `align` | `'left' | 'right' | 'center'` | `'left'` | 单元格内容的对齐方式。 |
GRAVITY_TRANSLATION_BLOCK_19_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `headerAlign` | `'left' | 'right' | 'center'` | `'left'` | The alignment of the header content. |
| `headerAlign` | `'left' | 'right' | 'center'` | `'left'` | 标题内容的对齐方式。 |
GRAVITY_TRANSLATION_BLOCK_20_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `description` | `string` |  | The description of the column. This is used for accessibility. |
| `description` | `string` |  | 列的描述。这用于可访问性。 |
GRAVITY_TRANSLATION_BLOCK_21_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `getApplyFilterFn` | `(filterItem: GridFilterItem) => GridFilterFn` |  | A function that returns a filter function for the column. This is useful for custom filtering logic. |
| `getApplyFilterFn` | `(filterItem: GridFilterItem) => GridFilterFn` |  | 一个返回列的过滤函数的函数。这对于自定义过滤逻辑很有用。 |
GRAVITY_TRANSLATION_BLOCK_22_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `getApplyQuickFilterFn` | `(value: string) => GridFilterFn` |  | A function that returns a quick filter function for the column. This is useful for implementing a global search. |
| `getApplyQuickFilterFn` | `(value: string) => GridFilterFn` |  | 一个返回列的快速过滤函数的函数。这对于实现全局搜索很有用。 |
GRAVITY_TRANSLATION_BLOCK_23_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `hideSortIcons` | `boolean` | `false` | If `true`, the sort icons will be hidden. |
| `hideSortIcons` | `boolean` | `false` | 如果为 `true`，则排序图标将被隐藏。 |
GRAVITY_TRANSLATION_BLOCK_24_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableColumnMenu` | `boolean` | `false` | If `true`, the column menu will be disabled. |
| `disableColumnMenu` | `boolean` | `false` | 如果为 `true`，则列菜单将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_25_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableReorder` | `boolean` | `false` | If `true`, the column will not be reorderable. |
| `disableReorder` | `boolean` | `false` | 如果为 `true`，则该列将不可重新排序。 |
GRAVITY_TRANSLATION_BLOCK_26_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExport` | `boolean` | `false` | If `true`, the column will not be exported. |
| `disableExport` | `boolean` | `false` | 如果为 `true`，则该列将不会被导出。 |
GRAVITY_TRANSLATION_BLOCK_27_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableQuote` | `boolean` | `false` | If `true`, the column value will not be quoted when exported. |
| `disableQuote` | `boolean` | `false` | 如果为 `true`，则导出时不会引用列值。 |
GRAVITY_TRANSLATION_BLOCK_28_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableCopy` | `boolean` | `false` | If `true`, the column value will not be copied. |
| `disableCopy` | `boolean` | `false` | 如果为 `true`，则不会复制列值。 |
GRAVITY_TRANSLATION_BLOCK_29_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disablePaste` | `boolean` | `false` | If `true`, the column value will not be pasted. |
| `disablePaste` | `boolean` | `false` | 如果为 `true`，则不会粘贴列值。 |
GRAVITY_TRANSLATION_BLOCK_30_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableColumnSelector` | `boolean` | `false` | If `true`, the column will not be available in the column selector. |
| `disableColumnSelector` | `boolean` | `false` | 如果为 `true`，则该列在列选择器中将不可用。 |
GRAVITY_TRANSLATION_BLOCK_31_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableGrouping` | `boolean` | `false` | If `true`, the column will not be groupable. |
| `disableGrouping` | `boolean` | `false` | 如果为 `true`，则该列将不可分组。 |
GRAVITY_TRANSLATION_BLOCK_32_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableRowPinning` | `boolean` | `false` | If `true`, the column will not be pinnable. |
| `disableRowPinning` | `boolean` | `false` | 如果为 `true`，则该列将不可固定。 |
GRAVITY_TRANSLATION_BLOCK_33_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableRowDrag` | `boolean` | `false` | If `true`, the column will not be draggable. |
| `disableRowDrag` | `boolean` | `false` | 如果为 `true`，则该列将不可拖动。 |
GRAVITY_TRANSLATION_BLOCK_34_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportValue` | `boolean` | `false` | If `true`, the column value will not be exported. |
| `disableExportValue` | `boolean` | `false` | 如果为 `true`，则不会导出列值。 |
GRAVITY_TRANSLATION_BLOCK_35_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportOptions` | `boolean` | `false` | If `true`, the column export options will be disabled. |
| `disableExportOptions` | `boolean` | `false` | 如果为 `true`，则列导出选项将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_36_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportFormat` | `boolean` | `false` | If `true`, the column export format will be disabled. |
| `disableExportFormat` | `boolean` | `false` | 如果为 `true`，则列导出格式将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_37_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportHeader` | `boolean` | `false` | If `true`, the column export header will be disabled. |
| `disableExportHeader` | `boolean` | `false` | 如果为 `true`，则列导出标题将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_38_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportFooter` | `boolean` | `false` | If `true`, the column export footer will be disabled. |
| `disableExportFooter` | `boolean` | `false` | 如果为 `true`，则列导出页脚将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_39_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportSeparator` | `boolean` | `false` | If `true`, the column export separator will be disabled. |
| `disableExportSeparator` | `boolean` | `false` | 如果为 `true`，则列导出分隔符将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_40_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportQuote` | `boolean` | `false` | If `true`, the column export quote will be disabled. |
| `disableExportQuote` | `boolean` | `false` | 如果为 `true`，则列导出引号将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_41_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportWrap` | `boolean` | `false` | If `true`, the column export wrap will be disabled. |
| `disableExportWrap` | `boolean` | `false` | 如果为 `true`，则列导出换行将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_42_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportAlignment` | `boolean` | `false` | If `true`, the column export alignment will be disabled. |
| `disableExportAlignment` | `boolean` | `false` | 如果为 `true`，则列导出对齐将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_43_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportWidth` | `boolean` | `false` | If `true`, the column export width will be disabled. |
| `disableExportWidth` | `boolean` | `false` | 如果为 `true`，则列导出宽度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_44_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportHeight` | `boolean` | `false` | If `true`, the column export height will be disabled. |
| `disableExportHeight` | `boolean` | `false` | 如果为 `true`，则列导出高度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_45_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportColor` | `boolean` | `false` | If `true`, the column export color will be disabled. |
| `disableExportColor` | `boolean` | `false` | 如果为 `true`，则列导出颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_46_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportBackgroundColor` | `boolean` | `false` | If `true`, the column export background color will be disabled. |
| `disableExportBackgroundColor` | `boolean` | `false` | 如果为 `true`，则列导出背景颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_47_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportFontFamily` | `boolean` | `false` | If `true`, the column export font family will be disabled. |
| `disableExportFontFamily` | `boolean` | `false` | 如果为 `true`，则列导出字体系列将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_48_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportFontSize` | `boolean` | `false` | If `true`, the column export font size will be disabled. |
| `disableExportFontSize` | `boolean` | `false` | 如果为 `true`，则列导出字体大小将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_49_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportFontWeight` | `boolean` | `false` | If `true`, the column export font weight will be disabled. |
| `disableExportFontWeight` | `boolean` | `false` | 如果为 `true`，则列导出字体粗细将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_50_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportFontStyle` | `boolean` | `false` | If `true`, the column export font style will be disabled. |
| `disableExportFontStyle` | `boolean` | `false` | 如果为 `true`，则列导出字体样式将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_51_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportTextDecoration` | `boolean` | `false` | If `true`, the column export text decoration will be disabled. |
| `disableExportTextDecoration` | `boolean` | `false` | 如果为 `true`，则列导出文本装饰将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_52_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportTextTransform` | `boolean` | `false` | If `true`, the column export text transform will be disabled. |
| `disableExportTextTransform` | `boolean` | `false` | 如果为 `true`，则列导出文本转换将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_53_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportTextAlign` | `boolean` | `false` | If `true`, the column export text align will be disabled. |
| `disableExportTextAlign` | `boolean` | `false` | 如果为 `true`，则列导出文本对齐将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_54_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportPadding` | `boolean` | `false` | If `true`, the column export padding will be disabled. |
| `disableExportPadding` | `boolean` | `false` | 如果为 `true`，则列导出内边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_55_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportMargin` | `boolean` | `false` | If `true`, the column export margin will be disabled. |
| `disableExportMargin` | `boolean` | `false` | 如果为 `true`，则列导出外边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_56_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportBorder` | `boolean` | `false` | If `true`, the column export border will be disabled. |
| `disableExportBorder` | `boolean` | `false` | 如果为 `true`，则列导出边框将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_57_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportBorderColor` | `boolean` | `false` | If `true`, the column export border color will be disabled. |
| `disableExportBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_58_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportBorderWidth` | `boolean` | `false` | If `true`, the column export border width will be disabled. |
| `disableExportBorderWidth` | `boolean` | `false` | 如果为 `true`，则列导出边框宽度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_59_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportBorderRadius` | `boolean` | `false` | If `true`, the column export border radius will be disabled. |
| `disableExportBorderRadius` | `boolean` | `false` | 如果为 `true`，则列导出边框半径将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_60_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportBoxShadow` | `boolean` | `false` | If `true`, the column export box shadow will be disabled. |
| `disableExportBoxShadow` | `boolean` | `false` | 如果为 `true`，则列导出阴影将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_61_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportOpacity` | `boolean` | `false` | If `true`, the column export opacity will be disabled. |
| `disableExportOpacity` | `boolean` | `false` | 如果为 `true`，则列导出不透明度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_62_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportVisibility` | `boolean` | `false` | If `true`, the column export visibility will be disabled. |
| `disableExportVisibility` | `boolean` | `false` | 如果为 `true`，则列导出可见性将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_63_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportDisplay` | `boolean` | `false` | If `true`, the column export display will be disabled. |
| `disableExportDisplay` | `boolean` | `false` | 如果为 `true`，则列导出显示将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_64_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportPosition` | `boolean` | `false` | If `true`, the column export position will be disabled. |
| `disableExportPosition` | `boolean` | `false` | 如果为 `true`，则列导出位置将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_65_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportTop` | `boolean` | `false` | If `true`, the column export top will be disabled. |
| `disableExportTop` | `boolean` | `false` | 如果为 `true`，则列导出顶部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_66_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportRight` | `boolean` | `false` | If `true`, the column export right will be disabled. |
| `disableExportRight` | `boolean` | `false` | 如果为 `true`，则列导出右侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_67_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportBottom` | `boolean` | `false` | If `true`, the column export bottom will be disabled. |
| `disableExportBottom` | `boolean` | `false` | 如果为 `true`，则列导出底部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_68_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportLeft` | `boolean` | `false` | If `true`, the column export left will be disabled. |
| `disableExportLeft` | `boolean` | `false` | 如果为 `true`，则列导出左侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_69_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportZIndex` | `boolean` | `false` | If `true`, the column export z-index will be disabled. |
| `disableExportZIndex` | `boolean` | `false` | 如果为 `true`，则列导出 z-index 将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_70_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportOverflow` | `boolean` | `false` | If `true`, the column export overflow will be disabled. |
| `disableExportOverflow` | `boolean` | `false` | 如果为 `true`，则列导出溢出将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_71_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportCursor` | `boolean` | `false` | If `true`, the column export cursor will be disabled. |
| `disableExportCursor` | `boolean` | `false` | 如果为 `true`，则列导出光标将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_72_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportPointerEvents` | `boolean` | `false` | If `true`, the column export pointer events will be disabled. |
| `disableExportPointerEvents` | `boolean` | `false` | 如果为 `true`，则列导出指针事件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_73_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportResize` | `boolean` | `false` | If `true`, the column export resize will be disabled. |
| `disableExportResize` | `boolean` | `false` | 如果为 `true`，则列导出大小调整将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_74_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportTransform` | `boolean` | `false` | If `true`, the column export transform will be disabled. |
| `disableExportTransform` | `boolean` | `false` | 如果为 `true`，则列导出变换将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_75_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportTransition` | `boolean` | `false` | If `true`, the column export transition will be disabled. |
| `disableExportTransition` | `boolean` | `false` | 如果为 `true`，则列导出过渡将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_76_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportAnimation` | `boolean` | `false` | If `true`, the column export animation will be disabled. |
| `disableExportAnimation` | `boolean` | `false` | 如果为 `true`，则列导出动画将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_77_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportFilter` | `boolean` | `false` | If `true`, the column export filter will be disabled. |
| `disableExportFilter` | `boolean` | `false` | 如果为 `true`，则列导出滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_78_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportBackdropFilter` | `boolean` | `false` | If `true`, the column export backdrop filter will be disabled. |
| `disableExportBackdropFilter` | `boolean` | `false` | 如果为 `true`，则列导出背景滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_79_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportWebkitFilter` | `boolean` | `false` | If `true`, the column export webkit filter will be disabled. |
| `disableExportWebkitFilter` | `boolean` | `false` | 如果为 `true`，则列导出 webkit 滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_80_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportWebkitBackdropFilter` | `boolean` | `false` | If `true`, the column export webkit backdrop filter will be disabled. |
| `disableExportWebkitBackdropFilter` | `boolean` | `false` | 如果为 `true`，则列导出 webkit 背景滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_81_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarGutter` | `boolean` | `false` | If `true`, the column export scrollbar gutter will be disabled. |
| `disableExportScrollbarGutter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条凹槽将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_82_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarWidth` | `boolean` | `false` | If `true`, the column export scrollbar width will be disabled. |
| `disableExportScrollbarWidth` | `boolean` | `false` | 如果为 `true`，则列导出滚动条宽度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_83_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarColor` | `boolean` | `false` | If `true`, the column export scrollbar color will be disabled. |
| `disableExportScrollbarColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_84_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarTrackColor` | `boolean` | `false` | If `true`, the column export scrollbar track color will be disabled. |
| `disableExportScrollbarTrackColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条轨道颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_85_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarThumbColor` | `boolean` | `false` | If `true`, the column export scrollbar thumb color will be disabled. |
| `disableExportScrollbarThumbColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滑块颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_86_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarTrackBorderColor` | `boolean` | `false` | If `true`, the column export scrollbar track border color will be disabled. |
| `disableExportScrollbarTrackBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条轨道边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_87_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarThumbBorderColor` | `boolean` | `false` | If `true`, the column export scrollbar thumb border color will be disabled. |
| `disableExportScrollbarThumbBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滑块边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_88_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarBorderRadius` | `boolean` | `false` | If `true`, the column export scrollbar border radius will be disabled. |
| `disableExportScrollbarBorderRadius` | `boolean` | `false` | 如果为 `true`，则列导出滚动条边框半径将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_89_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarPadding` | `boolean` | `false` | If `true`, the column export scrollbar padding will be disabled. |
| `disableExportScrollbarPadding` | `boolean` | `false` | 如果为 `true`，则列导出滚动条内边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_90_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarMargin` | `boolean` | `false` | If `true`, the column export scrollbar margin will be disabled. |
| `disableExportScrollbarMargin` | `boolean` | `false` | 如果为 `true`，则列导出滚动条外边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_91_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarBoxShadow` | `boolean` | `false` | If `true`, the column export scrollbar box shadow will be disabled. |
| `disableExportScrollbarBoxShadow` | `boolean` | `false` | 如果为 `true`，则列导出滚动条阴影将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_92_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarOpacity` | `boolean` | `false` | If `true`, the column export scrollbar opacity will be disabled. |
| `disableExportScrollbarOpacity` | `boolean` | `false` | 如果为 `true`，则列导出滚动条不透明度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_93_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarVisibility` | `boolean` | `false` | If `true`, the column export scrollbar visibility will be disabled. |
| `disableExportScrollbarVisibility` | `boolean` | `false` | 如果为 `true`，则列导出滚动条可见性将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_94_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarDisplay` | `boolean` | `false` | If `true`, the column export scrollbar display will be disabled. |
| `disableExportScrollbarDisplay` | `boolean` | `false` | 如果为 `true`，则列导出滚动条显示将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_95_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarPosition` | `boolean` | `false` | If `true`, the column export scrollbar position will be disabled. |
| `disableExportScrollbarPosition` | `boolean` | `false` | 如果为 `true`，则列导出滚动条位置将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_96_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarTop` | `boolean` | `false` | If `true`, the column export scrollbar top will be disabled. |
| `disableExportScrollbarTop` | `boolean` | `false` | 如果为 `true`，则列导出滚动条顶部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_97_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarRight` | `boolean` | `false` | If `true`, the column export scrollbar right will be disabled. |
| `disableExportScrollbarRight` | `boolean` | `false` | 如果为 `true`，则列导出滚动条右侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_98_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarBottom` | `boolean` | `false` | If `true`, the column export scrollbar bottom will be disabled. |
| `disableExportScrollbarBottom` | `boolean` | `false` | 如果为 `true`，则列导出滚动条底部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_99_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarLeft` | `boolean` | `false` | If `true`, the column export scrollbar left will be disabled. |
| `disableExportScrollbarLeft` | `boolean` | `false` | 如果为 `true`，则列导出滚动条左侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_100_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarZIndex` | `boolean` | `false` | If `true`, the column export scrollbar z-index will be disabled. |
| `disableExportScrollbarZIndex` | `boolean` | `false` | 如果为 `true`，则列导出滚动条 z-index 将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_101_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarOverflow` | `boolean` | `false` | If `true`, the column export scrollbar overflow will be disabled. |
| `disableExportScrollbarOverflow` | `boolean` | `false` | 如果为 `true`，则列导出滚动条溢出将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_102_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarCursor` | `boolean` | `false` | If `true`, the column export scrollbar cursor will be disabled. |
| `disableExportScrollbarCursor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条光标将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_103_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarPointerEvents` | `boolean` | `false` | If `true`, the column export scrollbar pointer events will be disabled. |
| `disableExportScrollbarPointerEvents` | `boolean` | `false` | 如果为 `true`，则列导出滚动条指针事件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_104_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarResize` | `boolean` | `false` | If `true`, the column export scrollbar resize will be disabled. |
| `disableExportScrollbarResize` | `boolean` | `false` | 如果为 `true`，则列导出滚动条大小调整将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_105_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarTransform` | `boolean` | `false` | If `true`, the column export scrollbar transform will be disabled. |
| `disableExportScrollbarTransform` | `boolean` | `false` | 如果为 `true`，则列导出滚动条变换将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_106_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarTransition` | `boolean` | `false` | If `true`, the column export scrollbar transition will be disabled. |
| `disableExportScrollbarTransition` | `boolean` | `false` | 如果为 `true`，则列导出滚动条过渡将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_107_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarAnimation` | `boolean` | `false` | If `true`, the column export scrollbar animation will be disabled. |
| `disableExportScrollbarAnimation` | `boolean` | `false` | 如果为 `true`，则列导出滚动条动画将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_108_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarFilter` | `boolean` | `false` | If `true`, the column export scrollbar filter will be disabled. |
| `disableExportScrollbarFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_109_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarWebkitFilter` | `boolean` | `false` | If `true`, the column export scrollbar webkit filter will be disabled. |
| `disableExportScrollbarWebkitFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条 webkit 滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_110_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarWebkitBackdropFilter` | `boolean` | `false` | If `true`, the column export scrollbar webkit backdrop filter will be disabled. |
| `disableExportScrollbarWebkitBackdropFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条 webkit 背景滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_111_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarGutter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar gutter will be disabled. |
| `disableExportScrollbarScrollbarGutter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条凹槽将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_112_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarWidth` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar width will be disabled. |
| `disableExportScrollbarScrollbarWidth` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条宽度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_113_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar color will be disabled. |
| `disableExportScrollbarScrollbarColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_114_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarTrackColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar track color will be disabled. |
| `disableExportScrollbarScrollbarTrackColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条轨道颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_115_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarThumbColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar thumb color will be disabled. |
| `disableExportScrollbarScrollbarThumbColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滑块颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_116_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarTrackBorderColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar track border color will be disabled. |
| `disableExportScrollbarScrollbarTrackBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条轨道边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_117_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarThumbBorderColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar thumb border color will be disabled. |
| `disableExportScrollbarScrollbarThumbBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滑块边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_118_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarBorderRadius` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar border radius will be disabled. |
| `disableExportScrollbarScrollbarBorderRadius` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条边框半径将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_119_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarPadding` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar padding will be disabled. |
| `disableExportScrollbarScrollbarPadding` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条内边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_120_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarMargin` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar margin will be disabled. |
| `disableExportScrollbarScrollbarMargin` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条外边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_121_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarBoxShadow` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar box shadow will be disabled. |
| `disableExportScrollbarScrollbarBoxShadow` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条阴影将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_122_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarOpacity` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar opacity will be disabled. |
| `disableExportScrollbarScrollbarOpacity` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条不透明度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_123_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarVisibility` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar visibility will be disabled. |
| `disableExportScrollbarScrollbarVisibility` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条可见性将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_124_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarDisplay` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar display will be disabled. |
| `disableExportScrollbarScrollbarDisplay` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条显示将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_125_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarPosition` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar position will be disabled. |
| `disableExportScrollbarScrollbarPosition` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条位置将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_126_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarTop` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar top will be disabled. |
| `disableExportScrollbarScrollbarTop` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条顶部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_127_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarRight` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar right will be disabled. |
| `disableExportScrollbarScrollbarRight` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条右侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_128_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarBottom` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar bottom will be disabled. |
| `disableExportScrollbarScrollbarBottom` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条底部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_129_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarLeft` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar left will be disabled. |
| `disableExportScrollbarScrollbarLeft` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条左侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_130_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarZIndex` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar z-index will be disabled. |
| `disableExportScrollbarScrollbarZIndex` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条 z-index 将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_131_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarOverflow` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar overflow will be disabled. |
| `disableExportScrollbarScrollbarOverflow` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条溢出将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_132_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarCursor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar cursor will be disabled. |
| `disableExportScrollbarScrollbarCursor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条光标将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_133_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarPointerEvents` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar pointer events will be disabled. |
| `disableExportScrollbarScrollbarPointerEvents` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条指针事件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_134_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarResize` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar resize will be disabled. |
| `disableExportScrollbarScrollbarResize` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条大小调整将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_135_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarTransform` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar transform will be disabled. |
| `disableExportScrollbarScrollbarTransform` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条变换将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_136_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarTransition` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar transition will be disabled. |
| `disableExportScrollbarScrollbarTransition` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条过渡将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_137_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarAnimation` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar animation will be disabled. |
| `disableExportScrollbarScrollbarAnimation` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条动画将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_138_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar filter will be disabled. |
| `disableExportScrollbarScrollbarFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_139_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarWebkitFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar webkit filter will be disabled. |
| `disableExportScrollbarScrollbarWebkitFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条 webkit 滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_140_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarWebkitBackdropFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar webkit backdrop filter will be disabled. |
| `disableExportScrollbarScrollbarWebkitBackdropFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条 webkit 背景滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_141_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarGutter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar gutter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarGutter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条凹槽将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_142_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarWidth` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar width will be disabled. |
| `disableExportScrollbarScrollbarScrollbarWidth` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条宽度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_143_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_144_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarTrackColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar track color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarTrackColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条轨道颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_145_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarThumbColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar thumb color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarThumbColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滑块颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_146_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarTrackBorderColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar track border color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarTrackBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条轨道边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_147_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarThumbBorderColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar thumb border color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarThumbBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滑块边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_148_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarBorderRadius` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar border radius will be disabled. |
| `disableExportScrollbarScrollbarScrollbarBorderRadius` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条边框半径将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_149_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarPadding` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar padding will be disabled. |
| `disableExportScrollbarScrollbarScrollbarPadding` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条内边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_150_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarMargin` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar margin will be disabled. |
| `disableExportScrollbarScrollbarScrollbarMargin` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条外边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_151_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarBoxShadow` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar box shadow will be disabled. |
| `disableExportScrollbarScrollbarScrollbarBoxShadow` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条阴影将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_152_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarOpacity` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar opacity will be disabled. |
| `disableExportScrollbarScrollbarScrollbarOpacity` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条不透明度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_153_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarVisibility` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar visibility will be disabled. |
| `disableExportScrollbarScrollbarScrollbarVisibility` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条可见性将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_154_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarDisplay` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar display will be disabled. |
| `disableExportScrollbarScrollbarScrollbarDisplay` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条显示将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_155_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarPosition` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar position will be disabled. |
| `disableExportScrollbarScrollbarScrollbarPosition` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条位置将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_156_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarTop` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar top will be disabled. |
| `disableExportScrollbarScrollbarScrollbarTop` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条顶部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_157_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarRight` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar right will be disabled. |
| `disableExportScrollbarScrollbarScrollbarRight` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条右侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_158_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarBottom` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar bottom will be disabled. |
| `disableExportScrollbarScrollbarScrollbarBottom` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条底部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_159_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarLeft` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar left will be disabled. |
| `disableExportScrollbarScrollbarScrollbarLeft` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条左侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_160_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarZIndex` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar z-index will be disabled. |
| `disableExportScrollbarScrollbarScrollbarZIndex` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条 z-index 将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_161_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarOverflow` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar overflow will be disabled. |
| `disableExportScrollbarScrollbarScrollbarOverflow` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条溢出将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_162_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarCursor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar cursor will be disabled. |
| `disableExportScrollbarScrollbarScrollbarCursor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条光标将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_163_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarPointerEvents` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar pointer events will be disabled. |
| `disableExportScrollbarScrollbarScrollbarPointerEvents` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条指针事件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_164_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarResize` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar resize will be disabled. |
| `disableExportScrollbarScrollbarScrollbarResize` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条大小调整将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_165_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarTransform` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar transform will be disabled. |
| `disableExportScrollbarScrollbarScrollbarTransform` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条变换将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_166_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarTransition` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar transition will be disabled. |
| `disableExportScrollbarScrollbarScrollbarTransition` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条过渡将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_167_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarAnimation` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar animation will be disabled. |
| `disableExportScrollbarScrollbarScrollbarAnimation` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条动画将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_168_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_169_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarWebkitFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar webkit filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarWebkitFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条 webkit 滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_170_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarWebkitBackdropFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar webkit backdrop filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarWebkitBackdropFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条 webkit 背景滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_171_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarGutter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar gutter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarGutter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条凹槽将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_172_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarWidth` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar width will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarWidth` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条宽度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_173_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_174_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarTrackColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar track color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarTrackColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条轨道颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_175_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarThumbColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar thumb color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarThumbColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滑块颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_176_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarTrackBorderColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar track border color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarTrackBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条轨道边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_177_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarThumbBorderColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar thumb border color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarThumbBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滑块边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_178_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarBorderRadius` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar border radius will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarBorderRadius` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条边框半径将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_179_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarPadding` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar padding will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarPadding` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条内边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_180_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarMargin` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar margin will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarMargin` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条外边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_181_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarBoxShadow` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar box shadow will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarBoxShadow` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条阴影将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_182_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarOpacity` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar opacity will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarOpacity` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条不透明度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_183_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarVisibility` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar visibility will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarVisibility` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条可见性将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_184_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarDisplay` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar display will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarDisplay` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条显示将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_185_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarPosition` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar position will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarPosition` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条位置将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_186_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarTop` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar top will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarTop` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条顶部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_187_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarRight` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar right will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarRight` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条右侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_188_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarBottom` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar bottom will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarBottom` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条底部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_189_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarLeft` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar left will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarLeft` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条左侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_190_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarZIndex` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar z-index will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarZIndex` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条 z-index 将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_191_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarOverflow` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar overflow will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarOverflow` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条溢出将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_192_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarCursor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar cursor will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarCursor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条光标将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_193_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarPointerEvents` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar pointer events will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarPointerEvents` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条指针事件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_194_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarResize` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar resize will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarResize` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条大小调整将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_195_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarTransform` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar transform will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarTransform` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条变换将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_196_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarTransition` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar transition will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarTransition` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条过渡将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_197_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarAnimation` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar animation will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarAnimation` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条动画将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_198_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_199_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarWebkitFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar webkit filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarWebkitFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条 webkit 滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_200_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarWebkitBackdropFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar webkit backdrop filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarWebkitBackdropFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条 webkit 背景滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_201_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarGutter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar gutter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarGutter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条凹槽将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_202_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarWidth` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar width will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarWidth` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条宽度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_203_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_204_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarTrackColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar track color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarTrackColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条轨道颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_205_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarThumbColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar thumb color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarThumbColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滑块颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_206_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarTrackBorderColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar track border color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarTrackBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条轨道边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_207_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarThumbBorderColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar thumb border color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarThumbBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滑块边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_208_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarBorderRadius` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar border radius will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarBorderRadius` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条边框半径将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_209_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarPadding` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar padding will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarPadding` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条内边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_210_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarMargin` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar margin will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarMargin` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条外边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_211_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarBoxShadow` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar box shadow will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarBoxShadow` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条阴影将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_212_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarOpacity` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar opacity will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarOpacity` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条不透明度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_213_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarVisibility` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar visibility will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarVisibility` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条可见性将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_214_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarDisplay` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar display will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarDisplay` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条显示将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_215_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarPosition` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar position will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarPosition` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条位置将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_216_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarTop` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar top will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarTop` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条顶部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_217_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarRight` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar right will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarRight` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条右侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_218_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarBottom` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar bottom will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarBottom` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条底部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_219_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarLeft` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar left will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarLeft` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条左侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_220_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarZIndex` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar z-index will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarZIndex` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条 z-index 将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_221_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarOverflow` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar overflow will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarOverflow` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条溢出将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_222_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarCursor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar cursor will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarCursor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条光标将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_223_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarPointerEvents` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar pointer events will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarPointerEvents` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条指针事件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_224_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarResize` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar resize will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarResize` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条大小调整将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_225_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarTransform` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar transform will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarTransform` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条变换将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_226_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarTransition` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar transition will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarTransition` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条过渡将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_227_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarAnimation` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar animation will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarAnimation` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条动画将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_228_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_229_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarWebkitFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar webkit filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarWebkitFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条 webkit 滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_230_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarWebkitBackdropFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar webkit backdrop filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarWebkitBackdropFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条 webkit 背景滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_231_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarGutter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar gutter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarGutter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条凹槽将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_232_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWidth` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar width will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWidth` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条宽度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_233_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_234_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar track color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条轨道颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_235_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar thumb color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滑块颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_236_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackBorderColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar track border color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条轨道边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_237_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbBorderColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar thumb border color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滑块边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_238_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBorderRadius` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar border radius will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBorderRadius` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条边框半径将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_239_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPadding` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar padding will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPadding` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条内边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_240_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarMargin` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar margin will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarMargin` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条外边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_241_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBoxShadow` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar box shadow will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBoxShadow` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条阴影将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_242_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOpacity` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar opacity will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOpacity` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条不透明度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_243_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarVisibility` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar visibility will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarVisibility` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条可见性将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_244_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarDisplay` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar display will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarDisplay` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条显示将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_245_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPosition` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar position will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPosition` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条位置将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_246_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTop` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar top will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTop` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条顶部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_247_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarRight` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar right will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarRight` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条右侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_248_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBottom` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar bottom will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBottom` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条底部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_249_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarLeft` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar left will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarLeft` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条左侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_250_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarZIndex` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar z-index will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarZIndex` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条 z-index 将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_251_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOverflow` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar overflow will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOverflow` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条溢出将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_252_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarCursor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar cursor will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarCursor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条光标将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_253_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPointerEvents` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar pointer events will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPointerEvents` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条指针事件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_254_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarResize` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar resize will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarResize` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条大小调整将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_255_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransform` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar transform will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransform` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条变换将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_256_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransition` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar transition will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransition` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条过渡将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_257_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarAnimation` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar animation will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarAnimation` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条动画将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_258_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_259_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar webkit filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条 webkit 滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_260_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitBackdropFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar webkit backdrop filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitBackdropFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条 webkit 背景滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_261_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarGutter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar gutter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarGutter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条凹槽将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_262_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWidth` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar width will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWidth` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条宽度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_263_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_264_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar track color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条轨道颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_265_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar thumb color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滑块颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_266_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackBorderColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar track border color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条轨道边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_267_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbBorderColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar thumb border color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滑块边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_268_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBorderRadius` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar border radius will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBorderRadius` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条边框半径将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_269_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPadding` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar padding will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPadding` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条内边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_270_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarMargin` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar margin will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarMargin` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条外边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_271_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBoxShadow` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar box shadow will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBoxShadow` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条阴影将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_272_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOpacity` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar opacity will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOpacity` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条不透明度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_273_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarVisibility` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar visibility will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarVisibility` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条可见性将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_274_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarDisplay` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar display will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarDisplay` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条显示将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_275_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPosition` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar position will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPosition` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条位置将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_276_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTop` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar top will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTop` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条顶部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_277_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarRight` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar right will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarRight` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条右侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_278_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBottom` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar bottom will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBottom` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条底部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_279_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarLeft` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar left will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarLeft` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条左侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_280_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarZIndex` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar z-index will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarZIndex` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条 z-index 将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_281_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOverflow` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar overflow will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOverflow` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条溢出将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_282_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarCursor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar cursor will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarCursor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条光标将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_283_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPointerEvents` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar pointer events will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPointerEvents` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条指针事件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_284_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarResize` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar resize will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarResize` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条大小调整将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_285_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransform` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar transform will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransform` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条变换将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_286_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransition` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar transition will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransition` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条过渡将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_287_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarAnimation` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar animation will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarAnimation` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条动画将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_288_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_289_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar webkit filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条 webkit 滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_290_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitBackdropFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar webkit backdrop filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitBackdropFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条 webkit 背景滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_291_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarGutter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar gutter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarGutter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条凹槽将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_292_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWidth` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar width will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWidth` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条宽度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_293_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_294_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar track color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条轨道颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_295_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar thumb color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滑块颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_296_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackBorderColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar track border color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条轨道边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_297_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbBorderColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar thumb border color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滑块边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_298_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBorderRadius` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar border radius will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBorderRadius` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条边框半径将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_299_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPadding` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar padding will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPadding` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条内边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_300_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarMargin` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar margin will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarMargin` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条外边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_301_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBoxShadow` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar box shadow will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBoxShadow` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条阴影将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_302_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOpacity` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar opacity will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOpacity` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条不透明度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_303_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarVisibility` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar visibility will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarVisibility` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条可见性将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_304_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarDisplay` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar display will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarDisplay` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条显示将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_305_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPosition` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar position will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPosition` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条位置将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_306_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTop` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar top will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTop` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条顶部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_307_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarRight` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar right will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarRight` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条右侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_308_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBottom` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar bottom will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBottom` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条底部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_309_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarLeft` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar left will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarLeft` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条左侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_310_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarZIndex` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar z-index will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarZIndex` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条 z-index 将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_311_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOverflow` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar overflow will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOverflow` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条溢出将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_312_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarCursor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar cursor will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarCursor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条光标将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_313_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPointerEvents` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar pointer events will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPointerEvents` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条指针事件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_314_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarResize` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar resize will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarResize` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条大小调整将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_315_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransform` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar transform will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransform` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条变换将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_316_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransition` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar transition will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransition` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条过渡将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_317_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarAnimation` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar animation will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarAnimation` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条动画将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_318_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_319_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar webkit filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条 webkit 滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_320_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitBackdropFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar webkit backdrop filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitBackdropFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条 webkit 背景滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_321_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarGutter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar gutter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarGutter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条凹槽将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_322_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWidth` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar width will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWidth` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条宽度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_323_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_324_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar track color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条轨道颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_325_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar thumb color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滑块颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_326_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackBorderColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar track border color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条轨道边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_327_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbBorderColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar thumb border color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滑块边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_328_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBorderRadius` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar border radius will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBorderRadius` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条边框半径将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_329_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPadding` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar padding will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPadding` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条内边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_330_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarMargin` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar margin will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarMargin` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条外边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_331_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBoxShadow` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar box shadow will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBoxShadow` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条阴影将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_332_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOpacity` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar opacity will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOpacity` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条不透明度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_333_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarVisibility` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar visibility will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarVisibility` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条可见性将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_334_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarDisplay` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar display will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarDisplay` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条显示将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_335_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPosition` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar position will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPosition` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条位置将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_336_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTop` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar top will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTop` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条顶部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_337_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarRight` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar right will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarRight` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条右侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_338_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBottom` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar bottom will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBottom` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条底部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_339_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarLeft` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar left will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarLeft` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条左侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_340_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarZIndex` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar z-index will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarZIndex` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条 z-index 将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_341_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOverflow` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar overflow will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOverflow` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条溢出将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_342_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarCursor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar cursor will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarCursor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条光标将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_343_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPointerEvents` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar pointer events will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPointerEvents` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条指针事件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_344_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarResize` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar resize will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarResize` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条大小调整将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_345_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransform` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar transform will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransform` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条变换将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_346_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransition` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar transition will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransition` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条过渡将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_347_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarAnimation` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar animation will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarAnimation` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条动画将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_348_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_349_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar webkit filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条 webkit 滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_350_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitBackdropFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar webkit backdrop filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitBackdropFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条 webkit 背景滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_351_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarGutter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar gutter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarGutter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条凹槽将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_352_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWidth` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar width will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWidth` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条宽度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_353_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_354_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar track color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条轨道颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_355_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar thumb color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滑块颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_356_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackBorderColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar track border color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条轨道边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_357_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbBorderColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar thumb border color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滑块边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_358_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBorderRadius` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar border radius will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBorderRadius` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条边框半径将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_359_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPadding` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar padding will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPadding` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条内边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_360_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarMargin` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar margin will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarMargin` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条外边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_361_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBoxShadow` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar box shadow will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBoxShadow` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条阴影将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_362_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOpacity` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar opacity will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOpacity` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条不透明度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_363_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarVisibility` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar visibility will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarVisibility` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条可见性将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_364_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarDisplay` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar display will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarDisplay` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条显示将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_365_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPosition` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar position will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPosition` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条位置将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_366_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTop` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar top will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTop` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条顶部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_367_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarRight` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar right will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarRight` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条右侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_368_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBottom` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar bottom will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBottom` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条底部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_369_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarLeft` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar left will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarLeft` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条左侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_370_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarZIndex` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar z-index will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarZIndex` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条 z-index 将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_371_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOverflow` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar overflow will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOverflow` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条溢出将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_372_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarCursor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar cursor will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarCursor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条光标将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_373_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPointerEvents` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar pointer events will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPointerEvents` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条指针事件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_374_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarResize` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar resize will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarResize` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条大小调整将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_375_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransform` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar transform will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransform` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条变换将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_376_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransition` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar transition will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransition` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条过渡将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_377_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarAnimation` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar animation will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarAnimation` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条动画将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_378_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_379_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar webkit filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条 webkit 滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_380_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitBackdropFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar webkit backdrop filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitBackdropFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条 webkit 背景滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_381_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarGutter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar gutter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarGutter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条凹槽将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_382_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWidth` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar width will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWidth` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条宽度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_383_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_384_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar track color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条轨道颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_385_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar thumb color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滑块颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_386_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackBorderColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar track border color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条轨道边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_387_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbBorderColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar thumb border color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滑块边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_388_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBorderRadius` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar border radius will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBorderRadius` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条边框半径将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_389_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPadding` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar padding will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPadding` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条内边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_390_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarMargin` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar margin will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarMargin` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条外边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_391_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBoxShadow` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar box shadow will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBoxShadow` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条阴影将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_392_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOpacity` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar opacity will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOpacity` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条不透明度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_393_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarVisibility` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar visibility will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarVisibility` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条可见性将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_394_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarDisplay` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar display will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarDisplay` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条显示将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_395_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPosition` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar position will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPosition` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条位置将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_396_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTop` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar top will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTop` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条顶部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_397_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarRight` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar right will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarRight` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条右侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_398_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBottom` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar bottom will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBottom` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条底部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_399_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarLeft` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar left will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarLeft` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条左侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_400_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarZIndex` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar z-index will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarZIndex` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条 z-index 将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_401_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOverflow` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar overflow will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOverflow` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条溢出将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_402_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarCursor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar cursor will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarCursor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条光标将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_403_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPointerEvents` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar pointer events will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPointerEvents` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条指针事件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_404_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarResize` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar resize will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarResize` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条大小调整将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_405_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransform` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar transform will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransform` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条变换将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_406_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransition` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar transition will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransition` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条过渡将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_407_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarAnimation` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar animation will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarAnimation` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条动画将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_408_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_409_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar webkit filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条 webkit 滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_410_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitBackdropFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar webkit backdrop filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitBackdropFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条 webkit 背景滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_411_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarGutter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar gutter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarGutter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条凹槽将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_412_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWidth` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar width will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWidth` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条宽度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_413_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_414_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar track color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条轨道颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_415_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar thumb color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滑块颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_416_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackBorderColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar track border color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条轨道边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_417_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbBorderColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar thumb border color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滑块边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_418_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBorderRadius` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar border radius will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBorderRadius` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条边框半径将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_419_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPadding` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar padding will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPadding` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条内边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_420_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarMargin` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar margin will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarMargin` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条外边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_421_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBoxShadow` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar box shadow will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBoxShadow` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条阴影将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_422_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOpacity` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar opacity will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOpacity` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条不透明度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_423_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarVisibility` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar visibility will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarVisibility` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条可见性将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_424_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarDisplay` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar display will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarDisplay` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条显示将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_425_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPosition` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar position will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPosition` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条位置将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_426_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTop` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar top will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTop` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条顶部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_427_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarRight` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar right will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarRight` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条右侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_428_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBottom` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar bottom will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBottom` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条底部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_429_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarLeft` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar left will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarLeft` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条左侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_430_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarZIndex` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar z-index will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarZIndex` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条 z-index 将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_431_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOverflow` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar overflow will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOverflow` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条溢出将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_432_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarCursor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar cursor will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarCursor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条光标将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_433_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPointerEvents` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar pointer events will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPointerEvents` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条指针事件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_434_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarResize` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar resize will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarResize` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条大小调整将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_435_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransform` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar transform will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransform` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条变换将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_436_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransition` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar transition will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransition` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条过渡将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_437_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarAnimation` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar animation will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarAnimation` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条动画将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_438_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_439_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar webkit filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条 webkit 滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_440_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitBackdropFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar webkit backdrop filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitBackdropFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条 webkit 背景滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_441_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarGutter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar gutter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarGutter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条凹槽将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_442_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWidth` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar width will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWidth` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条宽度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_443_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_444_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar track color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条轨道颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_445_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar thumb color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滑块颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_446_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackBorderColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar track border color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条轨道边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_447_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbBorderColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar thumb border color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbBorderColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滑块边框颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_448_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBorderRadius` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar border radius will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBorderRadius` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条边框半径将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_449_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPadding` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar padding will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPadding` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条内边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_450_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarMargin` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar margin will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarMargin` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条外边距将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_451_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBoxShadow` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar box shadow will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBoxShadow` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条阴影将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_452_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOpacity` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar opacity will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOpacity` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条不透明度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_453_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarVisibility` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar visibility will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarVisibility` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条可见性将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_454_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarDisplay` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar display will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarDisplay` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条显示将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_455_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPosition` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar position will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPosition` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条位置将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_456_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTop` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar top will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTop` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条顶部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_457_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarRight` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar right will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarRight` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条右侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_458_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBottom` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar bottom will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarBottom` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条底部将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_459_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarLeft` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar left will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarLeft` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条左侧将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_460_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarZIndex` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar z-index will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarZIndex` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条 z-index 将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_461_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOverflow` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar overflow will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarOverflow` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条溢出将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_462_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarCursor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar cursor will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarCursor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条光标将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_463_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPointerEvents` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar pointer events will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarPointerEvents` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条指针事件将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_464_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarResize` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar resize will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarResize` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条大小调整将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_465_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransform` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar transform will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransform` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条变换将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_466_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransition` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar transition will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTransition` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条过渡将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_467_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarAnimation` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar animation will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarAnimation` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条动画将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_468_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_469_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar webkit filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条 webkit 滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_470_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitBackdropFilter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar webkit backdrop filter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWebkitBackdropFilter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条 webkit 背景滤镜将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_471_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarGutter` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar gutter will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarGutter` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条凹槽将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_472_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWidth` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar width will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarWidth` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条宽度将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_473_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_474_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar track color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarTrackColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条滚动条轨道颜色将被禁用。 |
GRAVITY_TRANSLATION_BLOCK_475_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbColor` | `boolean` | `false` | If `true`, the column export scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar scrollbar thumb color will be disabled. |
| `disableExportScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarScrollbarThumbColor` | `boolean` | `false` | 如果为 `true`，则列导出滚动条滚动条滚动条滚动条滚动