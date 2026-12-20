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

`size` プロパティは、行の密度を設定します。`s`、`m`、`l`、または `xl` です。これは最小の高​​さ、パディング、角の半径、および行のコントロールのサイズを決定します。`xl` はテキストを `body-2` に切り替えます。高​​さはコントロールの高​​さ（24、28、36、44px）であり、コントロールと同様に、ブロックのパディングは高​​さから派生します。単一行は行を正確に埋め、次の各行は行の高​​さを追加します。インラインパディングはサイズとともに増加します（8、12、16、16px）。`size` がない行は、`m` の高​​さ、パディング、半径を持ち、ベースビューのコントロールを備えています。`<List>` の内部では、各行はリストのサイズを取得します。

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

- `active` — キーボードカーソル。リストは矢印キーで移動します。
- `hovered` — プロパティによって強制されるホバーハイライト。プロパティがない場合、行は `:hover` で自身をハイライトします。`hovered={false}` はそれを抑制します。これは、ドラッグ中にリストが行うことです。
- `disabled` — 行は暗くなり、ポインターへの反応を停止します。独自の `onClick` も含まれます。
- `selected` — [選択](#selection) を参照してください。

<ListItemViewStates />

## 選択

`selectionStyle` は、選択された行がどのように表示されるかを示します。`highlight` は行を色付けし、`check` はコンテンツの前にチェックマーク用のスロットを保持し、`none` は何も表示しません。これは、行自体がコンテンツで選択を示す場合に使用します。このプロパティにはデフォルト値はありません。`selected` 行でプロパティがない場合、他の行と同じように見えます。`<List>` の内部では、リストはスタイルを自分で選択します。複数選択の場合は `check`、単一選択の場合は `highlight` です。

<ListItemViewSelection />

チェックマークのスロットは、選択されているかどうかにかかわらず、リストのすべての行のために保持されるため、選択が変更されても行のコンテンツがジャンプしません。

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

GRAVITY_TRANSLATION_BLOCK_1_END

The `Table` component accepts the following props:

`Table` コンポーネントは以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_2_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the table. |
| `className` | `string` | - | The class name for the table. |
| `sx` | `object` | - | The sx prop for styling the table. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | テーブルの内容。 |
| `className` | `string` | - | テーブルのクラス名。 |
| `sx` | `object` | - | テーブルのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_3_END

The `TableHead` component accepts the following props:

`TableHead` コンポーネントは以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_4_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the table head. |
| `className` | `string` | - | The class name for the table head. |
| `sx` | `object` | - | The sx prop for styling the table head. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | テーブルヘッダーの内容。 |
| `className` | `string` | - | テーブルヘッダーのクラス名。 |
| `sx` | `object` | - | テーブルヘッダーのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_5_END

The `TableBody` component accepts the following props:

`TableBody` コンポーネントは以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_6_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the table body. |
| `className` | `string` | - | The class name for the table body. |
| `sx` | `object` | - | The sx prop for styling the table body. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | テーブルボディの内容。 |
| `className` | `string` | - | テーブルボディのクラス名。 |
| `sx` | `object` | - | テーブルボディのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_7_END

The `TableRow` component accepts the following props:

`TableRow` コンポーネントは以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_8_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the table row. |
| `className` | `string` | - | The class name for the table row. |
| `sx` | `object` | - | The sx prop for styling the table row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | テーブル行の内容。 |
| `className` | `string` | - | テーブル行のクラス名。 |
| `sx` | `object` | - | テーブル行のスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_9_END

The `TableCell` component accepts the following props:

`TableCell` コンポーネントは以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_10_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the table cell. |
| `className` | `string` | - | The class name for the table cell. |
| `sx` | `object` | - | The sx prop for styling the table cell. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | テーブルセルの内容。 |
| `className` | `string` | - | テーブルセルのクラス名。 |
| `sx` | `object` | - | テーブルセルのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_11_END

The `TablePagination` component accepts the following props:

`TablePagination` コンポーネントは以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_12_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `onRowsPerPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>) => void` | - | Callback fired when the number of rows per page is changed. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination. |
| `sx` | `object` | - | The sx prop for styling the table pagination. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `onRowsPerPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>) => void` | - | ページあたりの行数が変更されたときに呼び出されるコールバック。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_13_END

The `TableSortLabel` component accepts the following props:

`TableSortLabel` コンポーネントは以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_14_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `active` | `boolean` | `false` | If `true`, the label will be displayed in the active state. |
| `direction` | `'asc' | 'desc'` | `'asc'` | The direction of the sort. |
| `children` | `React.ReactNode` | - | The content of the table sort label. |
| `className` | `string` | - | The class name for the table sort label. |
| `sx` | `object` | - | The sx prop for styling the table sort label. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `active` | `boolean` | `false` | `true` の場合、ラベルはアクティブ状態で表示されます。 |
| `direction` | `'asc' | 'desc'` | `'asc'` | ソートの方向。 |
| `children` | `React.ReactNode` | - | テーブルソートラベルの内容。 |
| `className` | `string` | - | テーブルソートラベルのクラス名。 |
| `sx` | `object` | - | テーブルソートラベルのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_15_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_16_END

The `TableContainer` component accepts the following props:

`TableContainer` コンポーネントは以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_17_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the table container. |
| `className` | `string` | - | The class name for the table container. |
| `sx` | `object` | - | The sx prop for styling the table container. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | テーブルコンテナの内容。 |
| `className` | `string` | - | テーブルコンテナのクラス名。 |
| `sx` | `object` | - | テーブルコンテナのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_18_END

The `TableFooter` component accepts the following props:

`TableFooter` コンポーネントは以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_19_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the table footer. |
| `className` | `string` | - | The class name for the table footer. |
| `sx` | `object` | - | The sx prop for styling the table footer. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | テーブルフッターの内容。 |
| `className` | `string` | - | テーブルフッターのクラス名。 |
| `sx` | `object` | - | テーブルフッターのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_20_END

The `TablePaginationActions` component accepts the following props:

`TablePaginationActions` コンポーネントは以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_21_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_22_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_23_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_24_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_25_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_26_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_27_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_28_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_29_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_30_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_31_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_32_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_33_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_34_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_35_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_36_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_37_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_38_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_39_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_40_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_41_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_42_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_43_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_44_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_45_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_46_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_47_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_48_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_49_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_50_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_51_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_52_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_53_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_54_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_55_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_56_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_57_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_58_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_59_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_60_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_61_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_62_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_63_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_64_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_65_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_66_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_67_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_68_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_69_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_70_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_71_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_72_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_73_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_74_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_75_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_76_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_77_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_78_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_79_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_80_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_81_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_82_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_83_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_84_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_85_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_86_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_87_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_88_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_89_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_90_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_91_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_92_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_93_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_94_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_95_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_96_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_97_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_98_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_99_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_100_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_101_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_102_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_103_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_104_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_105_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_106_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_107_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_108_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_109_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_110_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_111_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_112_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_113_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_114_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_115_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_116_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_117_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_118_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_119_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_120_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_121_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_122_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_123_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_124_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_125_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_126_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_127_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_128_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_129_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_130_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_131_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_132_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_133_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_134_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_135_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_136_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_137_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_138_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_139_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_140_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_141_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_142_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_143_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_144_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_145_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_146_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_147_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_148_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_149_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_150_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_151_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_152_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_153_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_154_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_155_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_156_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_157_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_158_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_159_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_160_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_161_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_162_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_163_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_164_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_165_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_166_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_167_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_168_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_169_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_170_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_171_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_172_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_173_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_174_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_175_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_176_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_177_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_178_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_179_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_180_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_181_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_182_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_183_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_184_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_185_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_186_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_187_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_188_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_189_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_190_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_191_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_192_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_193_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_194_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_195_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_196_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_197_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_198_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_199_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_200_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_201_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_202_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_203_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_204_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_205_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_206_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_207_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_208_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_209_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_210_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_211_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_212_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_213_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_214_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_215_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_216_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_217_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_218_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_219_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_220_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_221_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_222_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_223_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_224_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_225_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_226_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_227_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_228_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_229_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_230_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_231_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_232_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_233_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_234_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_235_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_236_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_237_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_238_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_239_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_240_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_241_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_242_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_243_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_244_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_245_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_246_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_247_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_248_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_249_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_250_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_251_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_252_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_253_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_254_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_255_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_256_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_257_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_258_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_259_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_260_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_261_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_262_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_263_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_264_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_265_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_266_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_267_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_268_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_269_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_270_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_271_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_272_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_273_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_274_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_275_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_276_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_277_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_278_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_279_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_280_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_281_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_282_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_283_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_284_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_285_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_286_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_287_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_288_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_289_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_290_END

The `TablePaginationActions` component is a custom component that can be used to customize the pagination actions. It accepts the following props:

`TablePaginationActions` コンポーネントは、ページネーションアクションをカスタマイズするために使用できるカスタムコンポーネントです。以下のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_291_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | - | The total number of rows. |
| `page` | `number` | - | The current page. |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | Callback fired when the page is changed. |
| `rowsPerPage` | `number` | - | The number of rows per page. |
| `labelRowsPerPage` | `string` | 'Rows per page:' | The label for the rows per page select. |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | The label for the displayed rows. |
| `className` | `string` | - | The class name for the table pagination actions. |
| `sx` | `object` | - | The sx prop for styling the table pagination actions. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `count` | `number` | - | 行の総数。 |
| `page` | `number` | - | 現在のページ。 |
| `onPageChange` | `(event: React.ChangeEvent<HTMLSelectElement>, page: number) => void` | - | ページが変更されたときに呼び出されるコールバック。 |
| `rowsPerPage` | `number` | - | ページあたりの行数。 |
| `labelRowsPerPage` | `string` | 'Rows per page:' | ページあたりの行数セレクトのラベル。 |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => string` | `({ from, to, count }) => `${from}-${to} of ${count}`` | 表示されている行のラベル。 |
| `className` | `string` | - | テーブルページネーションアクションのクラス名。 |
| `sx` | `object` | - | テーブルページネーションアクションのスタイリングのための sx プロップ。 |

GRAVITY_TRANSLATION_BLOCK_292_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`,