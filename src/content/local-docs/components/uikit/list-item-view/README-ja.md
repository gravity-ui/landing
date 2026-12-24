`ListItemView` はリストの行のビューです。行の内容（アイコン、説明、末尾のコンテンツ）を配置し、所有者が渡した状態を描画します。

```tsx
import {ListItemView} from '@gravity-ui/uikit';
```

[List](../List/README.md) はこのビューでその行を描画し、レイアウトのプロパティのみを持つ `List.ItemView` として公開します。リストの外側で独自のメニューの行、ツリーの項目を作成する場合、またはリストが渡さないネストや折りたたみプロパティが必要な行を作成する場合は、`ListItemView` 自体を使用してください。

- [基本的な使い方](#basic-usage)
- [サイズ](#sizes)
- [スロット](#slots)
- [状態](#states)
- [選択](#selection)
- [ネストと折りたたみ](#nesting-and-collapsing)
- [ドラッグハンドル](#drag-handle)
- [別の要素](#another-element)
- [CSS API](#css-api)
- [プロパティ](#properties)

## 基本的な使い方

このビューはブロック要素で、コンテナと同じ幅になります。行の幅は、周囲のリストの幅と同じです。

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

このビューは独自の ARIA ロールを持ちません。行は、それが属するリスト（リストボックスの場合は `option`、グリッドの場合は `row`）からロールを取得します。`role` は、他の DOM プロパティとともに、渡されたとおりにルート要素に到達します。`<List>` の内部では、プロパティは `getItemProps()` から準備された状態で渡されます。

## サイズ

`size` プロパティは、行の密度を設定します。`s`、`m`、`l`、または `xl` です。これは最小の高​​さ、パディング、角の半径、および行のコントロールのサイズを決定します。`xl` はテキストを `body-2` に切り替えます。高​​さはコントロールの高​​さ（24、28、36、44px）であり、コントロールと同様に、ブロックのパディングは高​​さから取得されます。単一行は行を正確に埋め、次の各行は行の高​​さを追加します。インラインパディングはサイズとともに増加します（8、12、16、16px）。`size` のない行は、`m` の高​​さ、パディング、半径を持ち、ベースビューのコントロールを使用します。`<List>` の内部では、各行はリストのサイズを取得します。

<ListItemViewSizes />

## スロット

行の内容は子要素であり、残りはプロパティにあります。`startContent` は先頭のアイコンやアバター用、`description` は 2 行目用、`endContent` は行を閉じるもの（ラベル、ショートカット、アクション）用です。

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

## 状態

行は 4 つの状態を示し、それぞれがプロパティです。ビューは独自のステートを持ちません。

- `active` — キーボードカーソル：リストは矢印キーで移動します。
- `hovered` — プロパティによって強制されるホバーハイライト。プロパティがない場合、行は `:hover` で自身をハイライトします。`hovered={false}` はそれを抑制します。これは、ドラッグ中にリストが行うことです。
- `disabled` — 行は暗くなり、ポインターへの反応を停止します。独自の `onClick` も含まれます。
- `selected` — [選択](#selection) を参照してください。

<ListItemViewStates />

## 選択

`selectionStyle` は、選択された行がどのように表示されるかを示します。`highlight` は行を色付けし、`check` はコンテンツの前にチェックマーク用のスロットを保持し、`none` は何も表示しません。これは、行自体がコンテンツで選択を示す場合に使用します。このプロパティにはデフォルトはありません。`selected` の行でプロパティがない場合、他の行と同じように見えます。`<List>` の内部では、リストはスタイルを自分で選択します。複数選択の場合は `check`、単一選択の場合は `highlight` です。

<ListItemViewSelection />

チェックマークのスロットは、選択されているかどうかにかかわらず、リストのすべての行に対して保持されるため、選択が変更されても行のコンテンツがジャンプしません。

## ネストと折りたたみ

`nestedLevel` は、ツリーの深さに応じて行をインデントし、`collapsible` は行にブランチのトグルを提供します。`collapsed` はその状態であり、`onCollapseChange` はそのハンドラーです。行自体をクリックすると、行に独自の `onClick` がない限り、ブランチもトグルされます。

トグルは装飾です。`aria-hidden` を持ち、タブオーダーから外れているため、行自体がブランチへの唯一の方法です。行の `aria-expanded` はあなたが設定します。

<ListItemViewNesting />

## ドラッグハンドル

`dragHandle` は行の最も外側のスロットを埋め、インデント、折りたたみトグル、チェックマークの前に配置されます。これにより、並べ替え可能なリストのハンドルは、行が他に何を表示していても、行の端に留まります。このビューはドラッグアンドドロップについて何も知りません。ライブラリのプロパティは、渡された要素にあります。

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

## 別の要素

`component` は行をリンクやボタンなどの別の要素としてレンダリングし、`componentProps` はその要素のプロパティ（`href`、`type`、ハンドラー）です。`isContainer` を使用すると、ビューは何もレイアウトせず、行のマークアップをあなたに任せ、状態と要素を保持します。

<ListItemViewCustomElement />

## CSS API

| 名前                                        | 説明                          |
| :------------------------------------------ | :----------------------------------- |
| `--g-list-item-view-min-height`             | 行の最小高さ          |
| `--g-list-item-view-border-radius`          | 角の半径                    |
| `--g-list-item-view-padding-inline`         | インラインパディング                   |
| `--g-list-item-view-padding-block`          | ブロックパディング                    |
| `--g-list-item-view-line-height`            | コンテンツの行の高さ       |
| `--g-list-item-view-controls-gap`           | スロット間のギャップ            |
| `--g-list-item-view-controls-size`          | 行のコントロールのサイズ    |
| `--g-list-item-view-controls-border-radius` | コントロールの角の半径    |
| `--g-list-item-view-controls-icon-size`     | コントロールのアイコンのサイズ |
| `--g-list-item-view-spacer-size`            | ネストレベルのインデント      |
| `--g-list-item-view-background-color`       | 行の背景              |
| `--g-list-item-view-background-color-hover` | ホバー時の行の背景      |
| `--g-list-item-view-text-color`             | コンテンツの色            |
| `--g-list-item-view-description-color`      | 説明の色        |

これらの変数は、あらゆるサイズの行に適用されます。`size` は、設定されていない変数のデフォルトのジオメトリ（最小高さ、半径、パディング、コントロール）を提供するだけです。デフォルトのブロックパディングは、最小高さと行の高さに従います。`--g-list-item-view-padding-block` で固定されます。リストのセクションヘッダー (`List.SectionHeader`) は、同じ最小高さとインラインパディング、および含まれる変数に従うため、リストの行とヘッダーは 1 つの端を維持します。

## プロパティ

| 名前             | 説明                                                                                 |                  タイプ                  | デフォルト |
| :--------------- | :----------------------------------------------------------------------------------- | :------------------------------------: | :-----: |
| children         | 行の内容                                                                             |           `React.ReactNode`            |         |
| size             | 行の密度                                                                             |        `'s'` `'m'` `'l'` `'xl'`        |         |
| startContent     | 先頭のコンテンツ：アイコン、アバター                                                 |           `React.ReactNode`            |         |
| description      | 行の2行目                                                                            |           `React.ReactNode`            |         |
| endContent       | 末尾のコンテンツ：ラベル、ショートカット、アクション                               |           `React.ReactNode`            |         |
| dragHandle       | 最外側のスロットのコンテンツ：並べ替え可能な行のドラッグハンドル                     |           `React.ReactNode`            |         |
| active           | 行上のキーボードカーソル                                                             |               `boolean`                |         |
| hovered          | ホバーハイライト、プロップによって強制される（`false`は行の`:hover`を抑制します）     |               `boolean`                |         |
| disabled         | 行が無効かどうか                                                                     |               `boolean`                |         |
| selected         | 行が選択されているかどうか                                                           |               `boolean`                |         |
| selectionStyle   | 選択された行の表示方法                                                               |    `'highlight'` `'check'` `'none'`    |         |
| collapsible      | 行がブランチのトグルを持っているかどうか                                             |               `boolean`                |         |
| collapsed        | 行のブランチが折りたたまれているかどうか                                             |               `boolean`                |         |
| onCollapseChange | トグルのハンドラー（`onClick`のない行をクリックすると、ブランチも切り替わります）     |     `(collapsed: boolean) => void`     |         |
| nestedLevel      | ツリー内の行の深さ：その前のインデント                                               |                `number`                |   `0`   |
| onClick          | 行のクリックハンドラー（フォーカス可能な子孫のクリックは含まれません）               | `React.MouseEventHandler<HTMLElement>` |         |
| component        | 行がレンダリングされる要素                                                           |          `React.ElementType`           | `'div'` |
| componentProps   | その要素のプロップ                                                                   |   `React.ComponentProps<component>`    |         |
| isContainer      | 子要素をスロットのレイアウトなしでそのままレンダリングします                         |               `boolean`                | `false` |
| className        | 行のCSSクラス                                                                        |                `string`                |         |
| style            | 行のインラインスタイル                                                               |         `React.CSSProperties`          |         |

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

---

## Table

The `Table` component renders a `<table>` element.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the table. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Table` component. |
| `variant` | `'contained' \| 'outlined'` | `'contained'` | The variant to use. |

---

## TableBody

The `TableBody` component renders a `<tbody>` element.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the table body. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `TableBody` component. |

---

## TableCell

The `TableCell` component renders a `<td>` or `<th>` element.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the table cell. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `TableCell` component. |
| `variant` | `'body' \| 'footer' \| 'head'` | `'body'` | The variant to use. |

---

## TableContainer

The `TableContainer` component renders a `<div>` element.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the table container. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `TableContainer` component. |

---

## TableFooter

The `TableFooter` component renders a `<tfoot>` element.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the table footer. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `TableFooter` component. |

---

## TableHead

The `TableHead` component renders a `<thead>` element.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the table head. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `TableHead` component. |

---

## TablePagination

The `TablePagination` component renders a `<div>` element.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of items. |
| `labelDisplayedRows` | `({ from, to, count, page }) => ReactNode` | `({ from, to, count }) => `${from}-${to} of ${count || '-'}` ` | Customize the label displayed in rows per page. |
| `labelRowsPerPage` | `ReactNode` | `'Rows per page:'` | Customize the rows per page label. |
| `onPageChange` | `(event: ChangeEvent, page: number) => void` | - | Callback fired when the page is changed. |
| `onRowsPerPageChange` | `(event: ChangeEvent<HTMLInputElement>) => void` | - | Callback fired when the number of rows per page is changed. |
| `page` | `number` | `0` | The zero-based page index. |
| `rowsPerPage` | `number` | `10` | The number of rows per page. |
| `rowsPerPageOptions` | `Array<{ label: ReactNode, value: number }>` | `[10, 25, 100]` | Customizes the options of the rows per page. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `TablePagination` component. |

---

## TableRow

The `TableRow` component renders a `<tr>` element.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the table row. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `TableRow` component. |

GRAVITY_TRANSLATION_BLOCK_1_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

---

## TreeView

The `TreeView` component renders a `<div>` element.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the tree view. |
| `defaultCollapseIcon` | `ReactNode` | - | The icon to display when the node is collapsed. |
| `defaultEndIcon` | `ReactNode` | - | The icon to display when the node is an end node. |
| `defaultExpandIcon` | `ReactNode` | - | The icon to display when the node is expanded. |
| `defaultGroupExpandIcon` | `ReactNode` | - | The icon to display when the group is expanded. |
| `disabledItemsFocusable` | `boolean` | `false` | If `true`, all `TreeItem` elements will be focusable. |
| `disableSelection` | `boolean` | `false` | If `true`, the selection will be disabled. |
| `expandedItems` | `Array<string>` | - | The array of the ids of the expanded items. |
| `icon` | `ReactNode` | - | The icon to display next to the tree item label. |
| `id` | `string` | - | The id of the tree view. |
| `multiSelect` | `boolean` | `false` | If `true`, the user can select multiple items. |
| `onNodeBlur` | `(event: FocusEvent, nodeIds: string[]) => void` | - | Callback fired when the node is blurred. |
| `onNodeFocus` | `(event: FocusEvent, nodeIds: string[]) => void` | - | Callback fired when the node is focused. |
| `onNodeSelect` | `(event: ChangeEvent, nodeIds: string[]) => void` | - | Callback fired when the node is selected. |
| `onNodesExpand` | `(event: ChangeEvent, nodeIds: string[]) => void` | - | Callback fired when the nodes are expanded. |
| `onNodesCollapse` | `(event: ChangeEvent, nodeIds: string[]) => void` | - | Callback fired when the nodes are collapsed. |
| `selectedItems` | `string \| Array<string>` | - | The id(s) of the selected items. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `TreeView` component. |

---

## TreeItem

The `TreeItem` component renders a `<div>` element.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the tree item. |
| `collapseIcon` | `ReactNode` | - | The icon to display when the node is collapsed. |
| `endIcon` | `ReactNode` | - | The icon to display when the node is an end node. |
| `expandIcon` | `ReactNode` | - | The icon to display when the node is expanded. |
| `icon` | `ReactNode` | - | The icon to display next to the tree item label. |
| `id` | `string` | - | The id of the tree item. |
| `label` | `ReactNode` | - | The label of the tree item. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `TreeItem` component. |

GRAVITY_TRANSLATION_BLOCK_2_END

The rest of the props reach the root element of the item: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

---

## Unstable_Grid

The `Unstable_Grid` component renders a `<div>` element.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the grid. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Unstable_Grid` component. |

---

## Unstable_Panel

The `Unstable_Panel` component renders a `<div>` element.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the panel. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Unstable_Panel` component. |

---

## Unstable_TabsContext

This component is used to provide the tabs context to the tabs.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the tabs context. |
| `value` | `string \| number` | - | The value of the tabs. |

---

## Unstable_TabPanel

The `Unstable_TabPanel` component renders a `<div>` element.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the tab panel. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Unstable_TabPanel` component. |
| `value` | `string \| number` | - | The value of the tab panel. |

---

## Unstable_Tabs

The `Unstable_Tabs` component renders a `<div>` element.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the tabs. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Unstable_Tabs` component. |
| `value` | `string \| number` | - | The value of the tabs. |

---

## Unstable_Tab

The `Unstable_Tab` component renders a `<div>` element.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the tab. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Unstable_Tab` component. |
| `value` | `string \| number` | - | The value of the tab. |

---

## Unstable_Tooltip

The `Unstable_Tooltip` component renders a `<div>` element.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the tooltip. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Unstable_Tooltip` component. |
| `title` | `ReactNode` | - | The title of the tooltip. |

---

## Unstable_Typography

The `Unstable_Typography` component renders a `<span>` element.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the typography. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Unstable_Typography` component. |
| `variant` | `'body1' \| 'body2' \| 'button' \| 'caption' \| 'h1' \| 'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6' \| 'inherit' \| 'overline' \| 'subtitle1' \| 'subtitle2'` | `'body1'` | The variant to use. |

---

## Unstable_useTransition

This hook is used to manage the transition of components.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `in` | `boolean` | - | Whether the component is in the transition. |
| `timeout` | `number \| { enter?: number, exit?: number }` | - | The timeout for the transition. |

### Returns

| Type | Description |
|---|---|
| `[display, setDisplay]` | `[boolean, (value: boolean) => void]` | The display state of the component. |

---

## UseAutocomplete

This hook is used to manage the state of the autocomplete component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `options` | `Array<any>` | - | The options for the autocomplete. |
| `value` | `any` | - | The current value of the autocomplete. |

### Returns

| Type | Description |
|---|---|
| `[value, setValue]` | `[any, (value: any) => void]` | The current value of the autocomplete. |
| `[inputValue, setInputValue]` | `[string, (value: string) => void]` | The current input value of the autocomplete. |
| `[open, setOpen]` | `[boolean, (value: boolean) => void]` | Whether the autocomplete is open. |
| `[options, setOptions]` | `[Array<any>, (value: Array<any>) => void]` | The options for the autocomplete. |

---

## UseBadge

This hook is used to manage the state of the badge component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `color` | `'primary' \| 'secondary' \| 'error' \| 'info' \| 'success' \| 'warning'` | `'primary'` | The color of the badge. |
| `max` | `number` | `99` | The maximum value of the badge. |
| `overlap` | `'circular' \| 'rectangular'` | `'circular'` | The overlap of the badge. |
| `variant` | `'standard' \| 'dot'` | `'standard'` | The variant of the badge. |

### Returns

| Type | Description |
|---|---|
| `badgeContent` | `ReactNode` | The content of the badge. |
| `invisible` | `boolean` | Whether the badge is invisible. |

---

## UseBreadcrumbs

This hook is used to manage the state of the breadcrumbs component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the breadcrumbs. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Breadcrumbs` component. |

---

## UseButton

This hook is used to manage the state of the button component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the button. |
| `color` | `'primary' \| 'secondary' \| 'error' \| 'info' \| 'success' \| 'warning'` | `'primary'` | The color of the button. |
| `disabled` | `boolean` | `false` | Whether the button is disabled. |
| `endIcon` | `ReactNode` | - | The icon to display at the end of the button. |
| `fullWidth` | `boolean` | `false` | Whether the button should take up the full width of its container. |
| `href` | `string` | - | The URL to link to. |
| `onClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | - | Callback fired when the button is clicked. |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | The size of the button. |
| `startIcon` | `ReactNode` | - | The icon to display at the start of the button. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Button` component. |
| `variant` | `'contained' \| 'outlined' \| 'text'` | `'text'` | The variant of the button. |

---

## UseCard

This hook is used to manage the state of the card component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the card. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Card` component. |

---

## UseCheckbox

This hook is used to manage the state of the checkbox component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `checked` | `boolean` | `false` | Whether the checkbox is checked. |
| `disabled` | `boolean` | `false` | Whether the checkbox is disabled. |
| `onChange` | `(event: ChangeEvent<HTMLInputElement>) => void` | - | Callback fired when the checkbox is changed. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Checkbox` component. |

---

## UseChip

This hook is used to manage the state of the chip component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `avatar` | `ReactNode` | - | The avatar to display in the chip. |
| `clickable` | `boolean` | `false` | Whether the chip is clickable. |
| `color` | `'primary' \| 'secondary' \| 'error' \| 'info' \| 'success' \| 'warning'` | `'primary'` | The color of the chip. |
| `deleteIcon` | `ReactNode` | - | The icon to display when deleting the chip. |
| `disabled` | `boolean` | `false` | Whether the chip is disabled. |
| `icon` | `ReactNode` | - | The icon to display in the chip. |
| `label` | `ReactNode` | - | The label of the chip. |
| `onDelete` | `(event: MouseEvent<HTMLButtonElement>) => void` | - | Callback fired when the chip is deleted. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Chip` component. |
| `variant` | `'filled' \| 'outlined'` | `'filled'` | The variant of the chip. |

---

## UseCircularProgress

This hook is used to manage the state of the circular progress component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `color` | `'primary' \| 'secondary' \| 'error' \| 'info' \| 'success' \| 'warning'` | `'primary'` | The color of the circular progress. |
| `disableShrink` | `boolean` | `false` | Whether to disable the shrink animation. |
| `size` | `number \| 'small' \| 'medium' \| 'large'` | `'medium'` | The size of the circular progress. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `CircularProgress` component. |
| `thickness` | `number` | `3.6` | The thickness of the circular progress. |
| `value` | `number` | - | The value of the circular progress. |
| `variant` | `'determinate' \| 'indeterminate'` | `'indeterminate'` | The variant of the circular progress. |

---

## UseCollapse

This hook is used to manage the state of the collapse component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the collapse. |
| `collapsedSize` | `string \| number` | `'0px'` | The size of the collapse when collapsed. |
| `in` | `boolean` | `false` | Whether the collapse is in. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Collapse` component. |
| `timeout` | `number \| { enter?: number, exit?: number }` | `600` | The timeout for the collapse. |

---

## UseContainer

This hook is used to manage the state of the container component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the container. |
| `disableGutters` | `boolean` | `false` | Whether to disable the gutters. |
| `fixed` | `boolean` | `false` | Whether the container should be fixed. |
| `maxWidth` | `false \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'lg'` | The maximum width of the container. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Container` component. |

---

## UseCssBaseline

This hook is used to apply the CSS baseline to the application.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the CSS baseline. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `CssBaseline` component. |

---

## UseDialog

This hook is used to manage the state of the dialog component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the dialog. |
| `fullScreen` | `boolean` | `false` | Whether the dialog should be full screen. |
| `fullWidth` | `boolean` | `false` | Whether the dialog should be full width. |
| `maxWidth` | `false \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'sm'` | The maximum width of the dialog. |
| `onClose` | `(event: {}, reason: 'backdropClick' \| 'escapeKeyDown') => void` | - | Callback fired when the dialog is closed. |
| `open` | `boolean` | `false` | Whether the dialog is open. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Dialog` component. |
| `transitionDuration` | `number \| { enter?: number, exit?: number }` | `300` | The duration of the transition. |

---

## UseDialogActions

This hook is used to manage the state of the dialog actions component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the dialog actions. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `DialogActions` component. |

---

## UseDialogContent

This hook is used to manage the state of the dialog content component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the dialog content. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `DialogContent` component. |

---

## UseDialogContentText

This hook is used to manage the state of the dialog content text component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the dialog content text. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `DialogContentText` component. |

---

## UseDialogTitle

This hook is used to manage the state of the dialog title component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the dialog title. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `DialogTitle` component. |

---

## UseDivider

This hook is used to manage the state of the divider component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the divider. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Divider` component. |
| `textAlign` | `'left' \| 'right' \| 'center'` | `'center'` | The text alignment of the divider. |
| `variant` | `'fullWidth' \| 'inset' \| 'middle'` | `'fullWidth'` | The variant of the divider. |

---

## UseDrawer

This hook is used to manage the state of the drawer component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the drawer. |
| `anchor` | `'bottom' \| 'left' \| 'right' \| 'top'` | `'left'` | The anchor of the drawer. |
| `disableEscapeKeyDown` | `boolean` | `false` | Whether to disable the escape key down event. |
| `disablePortal` | `boolean` | `false` | Whether to disable the portal. |
| `hideBackdrop` | `boolean` | `false` | Whether to hide the backdrop. |
| `ModalProps` | `object` | - | The props to pass to the modal component. |
| `onClose` | `(event: {}, reason: 'backdropClick' \| 'escapeKeyDown') => void` | - | Callback fired when the drawer is closed. |
| `open` | `boolean` | `false` | Whether the drawer is open. |
| `PaperProps` | `object` | - | The props to pass to the paper component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Drawer` component. |
| `transitionDuration` | `number \| { enter?: number, exit?: number }` | `300` | The duration of the transition. |
| `variant` | `'permanent' \| 'persistent' \| 'temporary'` | `'temporary'` | The variant of the drawer. |

---

## UseFormGroup

This hook is used to manage the state of the form group component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the form group. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `FormGroup` component. |

---

## UseFormControl

This hook is used to manage the state of the form control component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the form control. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `FormControl` component. |

---

## UseFormControlLabel

This hook is used to manage the state of the form control label component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the form control label. |
| `control` | `ReactElement` | - | The control to display. |
| `disabled` | `boolean` | `false` | Whether the form control label is disabled. |
| `label` | `ReactNode` | - | The label of the form control label. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `FormControlLabel` component. |

---

## UseFormHelperText

This hook is used to manage the state of the form helper text component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the form helper text. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `FormHelperText` component. |

---

## UseFormLabel

This hook is used to manage the state of the form label component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the form label. |
| `disabled` | `boolean` | `false` | Whether the form label is disabled. |
| `error` | `boolean` | `false` | Whether the form label is an error. |
| `focused` | `boolean` | `false` | Whether the form label is focused. |
| `required` | `boolean` | `false` | Whether the form label is required. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `FormLabel` component. |

---

## UseGrid

This hook is used to manage the state of the grid component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the grid. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Grid` component. |

---

## UseIcon

This hook is used to manage the state of the icon component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the icon. |
| `color` | `'primary' \| 'secondary' \| 'error' \| 'info' \| 'success' \| 'warning'` | `'inherit'` | The color of the icon. |
| `fontSize` | `'small' \| 'medium' \| 'large'` | `'medium'` | The font size of the icon. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Icon` component. |

---

## UseIconButton

This hook is used to manage the state of the icon button component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the icon button. |
| `color` | `'primary' \| 'secondary' \| 'error' \| 'info' \| 'success' \| 'warning'` | `'inherit'` | The color of the icon button. |
| `disabled` | `boolean` | `false` | Whether the icon button is disabled. |
| `edge` | `'end' \| 'start' \| false` | `false` | The edge of the icon button. |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | The size of the icon button. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `IconButton` component. |

---

## UseImage

This hook is used to manage the state of the image component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `alt` | `string` | - | The alt text of the image. |
| `children` | `ReactNode` | - | The content of the image. |
| `src` | `string` | - | The source of the image. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Image` component. |

---

## UseInput

This hook is used to manage the state of the input component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `disabled` | `boolean` | `false` | Whether the input is disabled. |
| `endAdornment` | `ReactNode` | - | The adornment to display at the end of the input. |
| `error` | `boolean` | `false` | Whether the input is an error. |
| `fullWidth` | `boolean` | `false` | Whether the input should take up the full width of its container. |
| `hiddenLabel` | `boolean` | `false` | Whether the label should be hidden. |
| `id` | `string` | - | The id of the input. |
| `inputProps` | `object` | - | The props to pass to the input element. |
| `label` | `ReactNode` | - | The label of the input. |
| `multiline` | `boolean` | `false` | Whether the input is multiline. |
| `required` | `boolean` | `false` | Whether the input is required. |
| `rows` | `number` | - | The number of rows for a multiline input. |
| `size` | `'small' \| 'medium'` | `'medium'` | The size of the input. |
| `slotProps` | `object` | - | The props to pass to the slots. |
| `slots` | `object` | - | The slots to use. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Input` component. |
| `type` | `string` | `'text'` | The type of the input. |
| `value` | `string \| number` | - | The value of the input. |

---

## UseInputAdornment

This hook is used to manage the state of the input adornment component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the input adornment. |
| `disablePointerEvents` | `boolean` | `false` | Whether to disable pointer events. |
| `position` | `'end' \| 'start'` | - | The position of the input adornment. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `InputAdornment` component. |

---

## UseInputBase

This hook is used to manage the state of the input base component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `aria-describedby` | `string` | - | The aria-describedby attribute of the input base. |
| `autoComplete` | `string` | - | The autocomplete attribute of the input base. |
| `autoFocus` | `boolean` | `false` | Whether the input base should autofocus. |
| `children` | `ReactNode` | - | The content of the input base. |
| `className` | `string` | - | The class name of the input base. |
| `defaultValue` | `string \| number` | - | The default value of the input base. |
| `disabled` | `boolean` | `false` | Whether the input base is disabled. |
| `endAdornment` | `ReactNode` | - | The adornment to display at the end of the input base. |
| `error` | `boolean` | `false` | Whether the input base is an error. |
| `fullWidth` | `boolean` | `false` | Whether the input base should take up the full width of its container. |
| `hiddenLabel` | `boolean` | `false` | Whether the label should be hidden. |
| `id` | `string` | - | The id of the input base. |
| `inputComponent` | `elementType` | - | The component to use for the input. |
| `inputProps` | `object` | - | The props to pass to the input element. |
| `label` | `ReactNode` | - | The label of the input base. |
| `margin` | `'dense' \| 'normal'` | - | The margin of the input base. |
| `max` | `number` | - | The max attribute of the input base. |
| `maxRows` | `number` | - | The max rows for a multiline input base. |
| `min` | `number` | - | The min attribute of the input base. |
| `minRows` | `number` | - | The min rows for a multiline input base. |
| `multiline` | `boolean` | `false` | Whether the input base is multiline. |
| `name` | `string` | - | The name attribute of the input base. |
| `notchedOutline` | `boolean` | `false` | Whether the input base has a notched outline. |
| `onChange` | `(event: ChangeEvent<HTMLInputElement>) => void` | - | Callback fired when the input base is changed. |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | - | Callback fired when the input base is focused. |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | - | Callback fired when the input base is blurred. |
| `placeholder` | `string` | - | The placeholder of the input base. |
| `readOnly` | `boolean` | `false` | Whether the input base is read only. |
| `required` | `boolean` | `false` | Whether the input base is required. |
| `rows` | `number` | - | The number of rows for a multiline input base. |
| `slotProps` | `object` | - | The props to pass to the slots. |
| `slots` | `object` | - | The slots to use. |
| `startAdornment` | `ReactNode` | - | The adornment to display at the start of the input base. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `InputBase` component. |
| `type` | `string` | `'text'` | The type of the input base. |
| `value` | `string \| number` | - | The value of the input base. |

---

## UseInputLabel

This hook is used to manage the state of the input label component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the input label. |
| `disableAnimation` | `boolean` | `false` | Whether to disable the animation. |
| `error` | `boolean` | `false` | Whether the input label is an error. |
| `focused` | `boolean` | `false` | Whether the input label is focused. |
| `shrink` | `boolean` | `false` | Whether the input label should shrink. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `InputLabel` component. |

---

## UseLinearProgress

This hook is used to manage the state of the linear progress component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `color` | `'primary' \| 'secondary' \| 'error' \| 'info' \| 'success' \| 'warning'` | `'primary'` | The color of the linear progress. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `LinearProgress` component. |
| `value` | `number` | - | The value of the linear progress. |
| `variant` | `'buffer' \| 'determinate' \| 'indeterminate' \| 'query'` | `'indeterminate'` | The variant of the linear progress. |

---

## UseLink

This hook is used to manage the state of the link component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the link. |
| `color` | `'primary' \| 'secondary' \| 'error' \| 'info' \| 'success' \| 'warning'` | `'primary'` | The color of the link. |
| `component` | `elementType` | `'a'` | The component to use for the link. |
| `disabled` | `boolean` | `false` | Whether the link is disabled. |
| `href` | `string` | - | The URL to link to. |
| `underline` | `'none' \| 'hover' \| 'always'` | `'hover'` | The underline of the link. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Link` component. |

---

## UseList

This hook is used to manage the state of the list component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the list. |
| `dense` | `boolean` | `false` | Whether the list is dense. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `List` component. |

---

## UseListItem

This hook is used to manage the state of the list item component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the list item. |
| `dense` | `boolean` | `false` | Whether the list item is dense. |
| `disabled` | `boolean` | `false` | Whether the list item is disabled. |
| `disablePadding` | `boolean` | `false` | Whether the list item has disabled padding. |
| `icon` | `ReactNode` | - | The icon to display in the list item. |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | - | Callback fired when the list item is clicked. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `ListItem` component. |
| `secondaryAction` | `ReactNode` | - | The secondary action of the list item. |
| `selected` | `boolean` | `false` | Whether the list item is selected. |

---

## UseListItemAvatar

This hook is used to manage the state of the list item avatar component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the list item avatar. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `ListItemAvatar` component. |

---

## UseListItemButton

This hook is used to manage the state of the list item button component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the list item button. |
| `dense` | `boolean` | `false` | Whether the list item button is dense. |
| `disabled` | `boolean` | `false` | Whether the list item button is disabled. |
| `disablePadding` | `boolean` | `false` | Whether the list item button has disabled padding. |
| `icon` | `ReactNode` | - | The icon to display in the list item button. |
| `onClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | - | Callback fired when the list item button is clicked. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `ListItemButton` component. |
| `secondaryAction` | `ReactNode` | - | The secondary action of the list item button. |
| `selected` | `boolean` | `false` | Whether the list item button is selected. |

---

## UseListItemSecondaryAction

This hook is used to manage the state of the list item secondary action component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the list item secondary action. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `ListItemSecondaryAction` component. |

---

## UseListItemText

This hook is used to manage the state of the list item text component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the list item text. |
| `primary` | `ReactNode` | - | The primary text of the list item text. |
| `secondary` | `ReactNode` | - | The secondary text of the list item text. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `ListItemText` component. |

---

## UseListSubheader

This hook is used to manage the state of the list subheader component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the list subheader. |
| `color` | `'primary' \| 'inherit'` | `'inherit'` | The color of the list subheader. |
| `disableGutters` | `boolean` | `false` | Whether to disable the gutters. |
| `inset` | `boolean` | `false` | Whether the list subheader is inset. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `ListSubheader` component. |

---

## UseMenu

This hook is used to manage the state of the menu component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the menu. |
| `anchorEl` | `null \| HTMLElement` | - | The anchor element of the menu. |
| `MenuListProps` | `object` | - | The props to pass to the menu list component. |
| `onClose` | `(event: {}, reason: 'backdropClick' \| 'escapeKeyDown') => void` | - | Callback fired when the menu is closed. |
| `open` | `boolean` | `false` | Whether the menu is open. |
| `PaperProps` | `object` | - | The props to pass to the paper component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Menu` component. |
| `transitionDuration` | `number \| { enter?: number, exit?: number }` | `300` | The duration of the transition. |

---

## UseMenuItem

This hook is used to manage the state of the menu item component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the menu item. |
| `dense` | `boolean` | `false` | Whether the menu item is dense. |
| `disabled` | `boolean` | `false` | Whether the menu item is disabled. |
| `disableRipple` | `boolean` | `false` | Whether to disable the ripple effect. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `MenuItem` component. |

---

## UseMenuList

This hook is used to manage the state of the menu list component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the menu list. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `MenuList` component. |

---

## UseModal

This hook is used to manage the state of the modal component.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | - | The content of the modal. |
| `BackdropComponent` | `elementType` | `Backdrop` | The component to use for the backdrop. |
| `BackdropProps` | `object` | - | The props to pass to the backdrop component. |
| `closeAfterTransition` | `boolean` | `false` | Whether to close the modal after the transition. |
| `container` | `HTMLElement` | - | The container element for the modal. |
| `disableAutoFocus` | `boolean` | `false` | Whether to disable autofocus. |
| `disableEnforceFocus` | `boolean` | `false` | Whether to disable enforce focus. |
| `disableEscapeKeyDown` | `boolean` | `false` | Whether to disable escape key down. |
| `disableRestoreFocus` | `boolean` | `false` | Whether to disable restore focus. |
| `disableScrollLock` | `boolean` | `false` | Whether to disable scroll lock. |
| `hideBackdrop` | `boolean` | `false` | Whether to hide the backdrop. |
| `keepMounted` | `boolean` | `false` | Whether to keep the modal mounted. |
| `onBackdropClick` | `(event: {}) => void` | - | Callback fired when the backdrop is clicked. |
| `onClose` | `(event: {}, reason: 'backdropClick' \| 'escapeKeyDown') => void` | - | Callback fired when the modal is closed. |
| `open` | `boolean` | `false` | Whether the modal is open. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `Modal` component. |
| `sx` | `SystemProps` | - | Allows you to override the `sx` prop of the `