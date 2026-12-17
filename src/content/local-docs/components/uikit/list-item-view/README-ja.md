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

`selectionStyle` は、選択された行がどのように表示されるかを示します。`highlight` は行を色付けし、`check` はコンテンツの前にチェックマーク用のスロットを保持し、`none` は何も表示しません。これは、行自体がコンテンツで選択を示している場合に使用します。このプロパティにはデフォルト値はありません。`selected` 行でプロパティがない場合、他の行と同じように見えます。`<List>` の内部では、リストはスタイルを自分で選択します。複数選択の場合は `check`、単一選択の場合は `highlight` です。

<ListItemViewSelection />

チェックマークのスロットは、選択されているかどうかにかかわらず、リストのすべての行に対して保持されるため、選択が変更されても行のコンテンツがジャンプしません。

## ネストと折りたたみ

`nestedLevel` は、ツリーの深さに応じて行をインデントし、`collapsible` は行にブランチのトグルを提供します。`collapsed` はその状態であり、`onCollapseChange` はそのハンドラーです。行自体をクリックすると、行に独自の `onClick` がない限り、ブランチもトグルされます。

トグルは装飾です。`aria-hidden` を持ち、タブオーダーから外れているため、行自体がブランチへの唯一の方法です。行の `aria-expanded` はあなたが設定します。

<ListItemViewNesting />

## ドラッグハンドル

`dragHandle` は行の最も外側のスロットを埋め、インデント、折りたたみトグル、チェックマークの前に配置されます。これにより、並べ替え可能なリストのハンドルは、行が他のものを表示していても、行の端に留まります。このビューはドラッグアンドドロップについて何も知りません。ライブラリのプロパティは、渡された要素にあります。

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
| endContent       | 末尾のコンテンツ：ラベル、ショートカット、アクション                                 |           `React.ReactNode`            |         |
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

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_2_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_3_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_4_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_5_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_6_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_7_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_8_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_9_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_10_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_11_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_12_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_13_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_14_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_15_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_16_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_17_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_18_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_19_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_20_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_21_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_22_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_23_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_24_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_25_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_26_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_27_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_28_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_29_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_30_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_31_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_32_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_33_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_34_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_35_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_36_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_37_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_38_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_39_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_40_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_41_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_42_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_43_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_44_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_45_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_46_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_47_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_48_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_49_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_50_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_51_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_52_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_53_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_54_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_55_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_56_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_57_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_58_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_59_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_60_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_61_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_62_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_63_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_64_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_65_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_66_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_67_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_68_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_69_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_70_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_71_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_72_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_73_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_74_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_75_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_76_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_77_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_78_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_79_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_80_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_81_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_82_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_83_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_84_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_85_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_86_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_87_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_88_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_89_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_90_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_91_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_92_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_93_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_94_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_95_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_96_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_97_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_98_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_99_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_100_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_101_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_102_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_103_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_104_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_105_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_106_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_107_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_108_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_109_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_110_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_111_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_112_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_113_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_114_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_115_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_116_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_117_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_118_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_119_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_120_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_121_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_122_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_123_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_124_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_125_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_126_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_127_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_128_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_129_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_130_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_131_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_132_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_133_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_134_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_135_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_136_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_137_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_138_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_139_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_140_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_141_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_142_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_143_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_144_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_145_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_146_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_147_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_148_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_149_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_150_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_151_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_152_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_153_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_154_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_155_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_156_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_157_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_158_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_159_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_160_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_161_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_162_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_163_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_164_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_165_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_166_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_167_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_168_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_169_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_170_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_171_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_172_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_173_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_174_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_175_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_176_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_177_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_178_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_179_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_180_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_181_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_182_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_183_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_184_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_185_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_186_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_187_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_188_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_189_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_190_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_191_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_192_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_193_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_194_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_195_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_196_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_197_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_198_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_199_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_200_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_201_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_202_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_203_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_204_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_205_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_206_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_207_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_208_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_209_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_210_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_211_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_212_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_213_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_214_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_215_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_216_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_217_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_218_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_219_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_220_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_221_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_222_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_223_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_224_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_225_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_226_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_227_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_228_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_229_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_230_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_231_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_232_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_233_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_234_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_235_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_236_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_237_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_238_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_239_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_240_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_241_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_242_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_243_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_244_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_245_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_246_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_247_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_248_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_249_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_250_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_251_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_252_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_253_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_254_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_255_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_256_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_257_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_258_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_259_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_260_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_261_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_262_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_263_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_264_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_265_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_266_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_267_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_268_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_269_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_270_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_271_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_272_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_273_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_274_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_275_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_276_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_277_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_278_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_279_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_280_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_281_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_282_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_283_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_284_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_285_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_286_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_287_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_288_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_289_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_290_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_291_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_292_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_293_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_294_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_295_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_296_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_297_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_298_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_299_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_300_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_301_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_302_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_303_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_304_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_305_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_306_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_307_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_308_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_309_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_310_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_311_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_312_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_313_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_314_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_315_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_316_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_317_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_318_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_319_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_320_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_321_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_322_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_323_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_324_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_325_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_326_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_327_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_328_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_329_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_330_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_331_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_332_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_333_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_334_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_335_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_336_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_337_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_338_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_339_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_340_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_341_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_342_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_343_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_344_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_345_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_346_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_347_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_348_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_349_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_350_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_351_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_352_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_353_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_354_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_355_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_356_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_357_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_358_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_359_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_360_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_361_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_362_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_363_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_364_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_365_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_366_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_367_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_368_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_369_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_370_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_371_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_372_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_373_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_374_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_375_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_376_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_377_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_378_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_379_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_380_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_381_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_382_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_383_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_384_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_385_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_386_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_387_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_388_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_389_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_390_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_391_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_392_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_393_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_394_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_395_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_396_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_397_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_398_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_399_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_400_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_401_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_402_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_403_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_404_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_405_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_406_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_407_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_408_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_409_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_410_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_411_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_412_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_413_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_414_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_415_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_416_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_417_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_418_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_419_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_420_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_421_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_422_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_423_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_424_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_425_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_426_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_427_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_428_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_429_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_430_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_431_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_432_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_433_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_434_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_435_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_436_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_437_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_438_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_439_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_440_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_441_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_442_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_443_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_444_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_445_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_446_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_447_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_448_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_449_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_450_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_451_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_452_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_453_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_454_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_455_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_456_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_457_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_458_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_459_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_460_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_461_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_462_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_463_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_464_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_465_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_466_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_467_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_468_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_469_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_470_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_471_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_472_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_473_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_474_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_475_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_476_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_477_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_478_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_479_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_480_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_481_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_482_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_483_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_484_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_485_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_486_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_487_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_488_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_489_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_490_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_491_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_492_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_493_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_494_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_495_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_496_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_497_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_498_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_499_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_500_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_501_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_502_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_503_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_504_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_505_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_506_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_507_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_508_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_509_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_510_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_511_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_512_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_513_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_514_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_515_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_516_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_517_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_518_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_519_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_520_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_521_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_522_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_523_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_524_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_525_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_526_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_527_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_528_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_529_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_530_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_531_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_532_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_533_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_534_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_535_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_536_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_537_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_538_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_539_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_540_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_541_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_542_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_543_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_544_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_545_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_546_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_547_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_548_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_549_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_550_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_551_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_552_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_553_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_554_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_555_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_556_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_557_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_558_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_559_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_560_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_561_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_562_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_563_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_564_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_565_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_566_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_567_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_568_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_569_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_570_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_571_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_572_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_573_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_574_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_575_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_576_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_577_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_578_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_579_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_580_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_581_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_582_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_583_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_584_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_585_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_586_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_587_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_588_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_589_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_590_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_591_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_592_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_593_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_594_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_595_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_596_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_597_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_598_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_599_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_600_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_601_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_602_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_603_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_604_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_605_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_606_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_607_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_608_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_609_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_610_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_611_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_612_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_613_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_614_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_615_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_616_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_617_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_618_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_619_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_620_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_621_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_622_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_623_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_624_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_625_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_626_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_627_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_628_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_629_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_630_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_631_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_632_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_633_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_634_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_635_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_636_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_637_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_638_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_639_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_640_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_641_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_642_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_643_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_644_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_645_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_646_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_647_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_648_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_649_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_650_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_651_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_652_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_653_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_654_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_655_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_656_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_657_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_658_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_659_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_660_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_661_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_662_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_663_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_664_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_665_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_666_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_667_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_668_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_669_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_670_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_671_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_672_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_673_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_674_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_675_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_676_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_677_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_678_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_679_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_680_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_681_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_682_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_683_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_684_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_685_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_686_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_687_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_688_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_689_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_690_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_691_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_692_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_693_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_694_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_695_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_696_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_697_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_698_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_699_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_700_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_701_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_702_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_703_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_704_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_705_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_706_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_707_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_708_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_709_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_710_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_711_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_712_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_713_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_714_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_715_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_716_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_717_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_718_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_719_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_720_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_721_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_722_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_723_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_724_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_725_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of the row.

`Table` コンポーネントは、`TableHead`、`TableBody`、`TableFooter` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_726_END

The `TableHead` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableHead` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_727_END

The `TableBody` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableBody` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_728_END

The `TableFooter` component is a wrapper for the `TableRow` component. It also accepts all props that are passed to the root element of the row.

`TableFooter` コンポーネントは、`TableRow` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_729_END

The `TableRow` component is a wrapper for the `TableCell` component. It also accepts all props that are passed to the root element of the row.

`TableRow` コンポーネントは、`TableCell` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_730_END

The `TableCell` component is a wrapper for the `Typography` component. It also accepts all props that are passed to the root element of the row.

`TableCell` コンポーネントは、`Typography` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_731_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts all props that are passed to the root element of the row.

`TablePagination` コンポーネントは、`TablePaginationActions` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_732_END

The `TablePaginationActions` component is a wrapper for the `IconButton` component. It also accepts all props that are passed to the root element of the row.

`TablePaginationActions` コンポーネントは、`IconButton` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_733_END

The `TableSortLabel` component is a wrapper for the `Tooltip` component. It also accepts all props that are passed to the root element of the row.

`TableSortLabel` コンポーネントは、`Tooltip` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_734_END

The `TableContainer` component is a wrapper for the `Paper` component. It also accepts all props that are passed to the root element of the row.

`TableContainer` コンポーネントは、`Paper` コンポーネントのラッパーです。また、行のルート要素に渡されるすべてのプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_735_END

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts all props that are passed to the root element of