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

该视图本身没有 ARIA 角色：行从其所属的列表获取角色（列表框中的 `option`，网格中的 `row`），`role` 与其余 DOM props 一起作为传递的根元素。在 `<List>` 内部，props 来自 `getItemProps()`。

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

`selectionStyle` 指示选中行如何显示：`highlight` 会给行着色，`check` 会在内容前面保留一个复选框槽，`none` 则不显示任何内容 — 用于在其自身内容中表示选择的行。该 prop 没有默认值：没有它的 `selected` 行看起来与其他行无异。在 `<List>` 内部，列表会自行选择样式 — 多选时为 `check`，单选时为 `highlight`。

<ListItemViewSelection />

复选框槽会为列表中的每一行保留，无论是否选中，这样当选择发生变化时，行的内容就不会跳动。

## 嵌套和折叠

`nestedLevel` 会根据树的深度缩进一行，`collapsible` 会给行添加其分支的切换器：`collapsed` 是其状态，`onCollapseChange` 是其处理程序。点击行本身也会切换分支，除非该行有自己的 `onClick`。

切换器是装饰性的：它带有 `aria-hidden` 并且不在标签顺序中，因此行本身是访问分支的唯一方式。行的 `aria-expanded` 由您设置。

<ListItemViewNesting />

## 拖动句柄

`dragHandle` 会填充行的最外层插槽，位于缩进、折叠切换器和复选框之前，因此可重排列表的句柄会保持在行的边缘，无论行显示什么其他内容。该视图对拖放一无所知：库的 props 位于您传入的元素上。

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
The `Row` component is a wrapper for a single row in a `Table`.
`Row` 组件是 `Table` 中单个行的包装器。
GRAVITY_TRANSLATION_BLOCK_2_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_3_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the row. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the row. |
| `id` | `string` | | The id of the row. |
| `isHeader` | `boolean` | `false` | Whether the row is a header row. |
| `isSelectable` | `boolean` | `false` | Whether the row is selectable. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when the row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when the row is selected or deselected. |
| `rowId` | `string` | | The id of the row. |
| `selected` | `boolean` | `false` | Whether the row is selected. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the row. |
| `tableRef` | `React.RefObject<HTMLDivElement>` | | A ref to the table element. |
| `variant` | `'default' | 'subtle'` | `'default'` | The variant of the row. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | 行的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | 行的密度。 |
| `id` | `string` | | 行的 id。 |
| `isHeader` | `boolean` | `false` | 该行是否为标题行。 |
| `isSelectable` | `boolean` | `false` | 该行是否可选。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rowId` | `string` | | 行的 id。 |
| `selected` | `boolean` | `false` | 该行是否被选中。 |
| `style` | `React.CSSProperties` | | 应用于行的内联样式。 |
| `tableRef` | `React.RefObject<HTMLDivElement>` | | 对 table 元素的引用。 |
| `variant` | `'default' | 'subtle'` | `'default'` | 行的变体。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_4_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_5_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_6_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_7_END
The `Column` component is a definition for a column in a `Table`.
`Column` 组件是 `Table` 中列的定义。
GRAVITY_TRANSLATION_BLOCK_8_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_9_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `align` | `'left' | 'center' | 'right'` | `'left'` | The alignment of the column content. |
| `cellRenderer` | `(row: Row, column: Column) => React.ReactNode` | | A function that renders the cell content. |
| `dataKey` | `string` | | The key to access the data for this column. |
| `disablePadding` | `boolean` | `false` | Whether to disable padding for the column. |
| `id` | `string` | | The id of the column. |
| `label` | `string` | | The label for the column header. |
| `maxWidth` | `number` | | The maximum width of the column in pixels. |
| `minWidth` | `number` | | The minimum width of the column in pixels. |
| `sortable` | `boolean` | `false` | Whether the column is sortable. |
| `width` | `number` | | The width of the column in pixels. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `align` | `'left' | 'center' | 'right'` | `'left'` | 列内容的对齐方式。 |
| `cellRenderer` | `(row: Row, column: Column) => React.ReactNode` | | 渲染单元格内容的函数。 |
| `dataKey` | `string` | | 用于访问此列数据的键。 |
| `disablePadding` | `boolean` | `false` | 是否禁用此列的内边距。 |
| `id` | `string` | | 列的 id。 |
| `label` | `string` | | 列标题的标签。 |
| `maxWidth` | `number` | | 列的最大宽度（以像素为单位）。 |
| `minWidth` | `number` | | 列的最小宽度（以像素为单位）。 |
| `sortable` | `boolean` | `false` | 该列是否可排序。 |
| `width` | `number` | | 列的宽度（以像素为单位）。 |
GRAVITY_TRANSLATION_BLOCK_10_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_11_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_12_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_13_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_14_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_15_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_16_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_17_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_18_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_19_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_20_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_21_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_22_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_23_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_24_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_25_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_26_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_27_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_28_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_29_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_30_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_31_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_32_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_33_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_34_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_35_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_36_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_37_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_38_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_39_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_40_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_41_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_42_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_43_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_44_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_45_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_46_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_47_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_48_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_49_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_50_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_51_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_52_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_53_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_54_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_55_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_56_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_57_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_58_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_59_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_60_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_61_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_62_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_63_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_64_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_65_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_66_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_67_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_68_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_69_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_70_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_71_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_72_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_73_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_74_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_75_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_76_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_77_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_78_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_79_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_80_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_81_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_82_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_83_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_84_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_85_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_86_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_87_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_88_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_89_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_90_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_91_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_92_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_93_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_94_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_95_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_96_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_97_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_98_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_99_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_100_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_101_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_102_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_103_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_104_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_105_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_106_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_107_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_108_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_109_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_110_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_111_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_112_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_113_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_114_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_115_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_116_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_117_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_118_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_119_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_120_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_121_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_122_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_123_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_124_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_125_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_126_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_127_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_128_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_129_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_130_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_131_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_132_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_133_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_134_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_135_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_136_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_137_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_138_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_139_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_140_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_141_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_142_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_143_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_144_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_145_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_146_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_147_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_148_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_149_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_150_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_151_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_152_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_153_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_154_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_155_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_156_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_157_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_158_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_159_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_160_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_161_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_162_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_163_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_164_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_165_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_166_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_167_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_168_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_169_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_170_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_171_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_172_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_173_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_174_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_175_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_176_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_177_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_178_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_179_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_180_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_181_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_182_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_183_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_184_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_185_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_186_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_187_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_188_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_189_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_190_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_191_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_192_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_193_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_194_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_195_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_196_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_197_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_198_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_199_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_200_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_201_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_202_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_203_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_204_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_205_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_206_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_207_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_208_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_209_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_210_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_211_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_212_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_213_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_214_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_215_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_216_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_217_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_218_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_219_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_220_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_221_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_222_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_223_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_224_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_225_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_226_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_227_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_228_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_229_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_230_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_231_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_232_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_233_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_234_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_235_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_236_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_237_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_238_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_239_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_240_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_241_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_242_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_243_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_244_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_245_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_246_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_247_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_248_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_249_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_250_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_251_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_252_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_253_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_254_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_255_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_256_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_257_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_258_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_259_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_260_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_261_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | The density of the table. |
| `footer` | `React.ReactNode` | | The footer of the table. |
| `header` | `React.ReactNode` | | The header of the table. |
| `id` | `string` | | The id of the table. |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | Callback fired when a row is clicked. |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | Callback fired when a row is selected or deselected. |
| `rows` | `Array<Row>` | | An array of `Row` data. |
| `selectedRows` | `Array<string>` | | An array of selected row ids. |
| `style` | `React.CSSProperties` | | Inline styles to apply to the table. |
| `visibleColumns` | `Array<Column>` | | An array of `Column` definitions that are currently visible. |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | Other props will be spread to the root element. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | table 的内容。 |
| `columns` | `Array<Column>` | | `Column` 定义的数组。 |
| `density` | `'compact' | 'comfortable'` | `'comfortable'` | table 的密度。 |
| `footer` | `React.ReactNode` | | table 的页脚。 |
| `header` | `React.ReactNode` | | table 的标题。 |
| `id` | `string` | | table 的 id。 |
| `onRowClick` | `(event: React.MouseEvent<HTMLDivElement>, rowId: string) => void` | | 点击行时触发的回调。 |
| `onSelect` | `(rowId: string, isSelected: boolean) => void` | | 选择或取消选择行时触发的回调。 |
| `rows` | `Array<Row>` | | `Row` 数据的数组。 |
| `selectedRows` | `Array<string>` | | 被选中行的 id 数组。 |
| `style` | `React.CSSProperties` | | 应用于 table 的内联样式。 |
| `visibleColumns` | `Array<Column>` | | 当前可见的 `Column` 定义的数组。 |
| `...rest` | `React.HTMLAttributes<HTMLDivElement>` | | 其他 props 将会展开到根元素上。 |
GRAVITY_TRANSLATION_BLOCK_262_END
The `Table` component is a wrapper for a table.
`Table` 组件是 table 的包装器。
GRAVITY_TRANSLATION_BLOCK_263_END
It accepts the following props:
它接受以下 props：
GRAVITY_TRANSLATION_BLOCK_264_END
| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | | The content of the table. |
| `columns` | `Array<Column>` | | An array of `Column` definitions. |
| `density` | `'compact