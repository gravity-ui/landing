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
| `--g-list-item-view-description-color`      | 説明文の色        |

これらの変数は、あらゆるサイズの行に適用されます。`size` は、設定されていない変数のデフォルトのジオメトリ（最小高さ、半径、パディング、コントロール）を提供するだけです。デフォルトのブロックパディングは、最小高さと行の高さに従います。`--g-list-item-view-padding-block` で固定されます。リストのセクションヘッダー（`List.SectionHeader`）は、同じ最小高さとインラインパディング、および含まれる変数に従うため、リストの行とヘッダーは 1 つの端を維持します。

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
| hovered          | ホバーハイライト（プロップによって強制されます）（`:hover` を抑制します）             |               `boolean`                |         |
| disabled         | 行が無効かどうか                                                                     |               `boolean`                |         |
| selected         | 行が選択されているかどうか                                                           |               `boolean`                |         |
| selectionStyle   | 選択された行の表示方法                                                               |    `'highlight'` `'check'` `'none'`    |         |
| collapsible      | 行にブランチのトグルがあるかどうか                                                   |               `boolean`                |         |
| collapsed        | 行のブランチが折りたたまれているかどうか                                             |               `boolean`                |         |
| onCollapseChange | トグルのハンドラー（`onClick` がない行をクリックすると、ブランチも切り替わります） |     `(collapsed: boolean) => void`     |         |
| nestedLevel      | ツリー内の行の深さ：前のインデント                                                   |                `number`                |   `0`   |
| onClick          | 行のクリックハンドラー（フォーカス可能な子孫のクリックは含まれません）               | `React.MouseEventHandler<HTMLElement>` |         |
| component        | 行がレンダリングされる要素                                                           |          `React.ElementType`           | `'div'` |
| componentProps   | その要素のプロップ                                                                   |   `React.ComponentProps<component>`    |         |
| isContainer      | 子要素をスロットのレイアウトなしでそのままレンダリングします                         |               `boolean`                | `false` |
| className        | 行のCSSクラス                                                                        |                `string`                |         |
| style            | 行のインラインスタイル                                                               |         `React.CSSProperties`          |         |

行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。

GRAVITY_TRANSLATION_BLOCK_1_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_2_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_3_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_4_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_5_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_6_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_7_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_8_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_9_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_10_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_11_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_12_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_13_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_14_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_15_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_16_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_17_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_18_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_19_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_20_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_21_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_22_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_23_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_24_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_25_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_26_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_27_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_28_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_29_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_30_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_31_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_32_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_33_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_34_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_35_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_36_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_37_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_38_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_39_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_40_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_41_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_42_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_43_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_44_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_45_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_46_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_47_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_48_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_49_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_50_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_51_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_52_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_53_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_54_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_55_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_56_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_57_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_58_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_59_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_60_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_61_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_62_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_63_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_64_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_65_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_66_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_67_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_68_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_69_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_70_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_71_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_72_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_73_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_74_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_75_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_76_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_77_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_78_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_79_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_80_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_81_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_82_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_83_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_84_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_85_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_86_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_87_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_88_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_89_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_90_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_91_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_92_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_93_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_94_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_95_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_96_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_97_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_98_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_99_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_100_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_101_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_102_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_103_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_104_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_105_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_106_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_107_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_108_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_109_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_110_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_111_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_112_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_113_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_114_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_115_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_116_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_117_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_118_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_119_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_120_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_121_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_122_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_123_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_124_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_125_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_126_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_127_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_128_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_129_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_130_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_131_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_132_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_133_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_134_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_135_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_136_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_137_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_138_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_139_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_140_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_141_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_142_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_143_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_144_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_145_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_146_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_147_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_148_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_149_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_150_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_151_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_152_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_153_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_154_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_155_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_156_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_157_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_158_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_159_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_160_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_161_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_162_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_163_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_164_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_165_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_166_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_167_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_168_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_169_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_170_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_171_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_172_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_173_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_174_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_175_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_176_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_177_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_178_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_179_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_180_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_181_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_182_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_183_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_184_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_185_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_186_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_187_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_188_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_189_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_190_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_191_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_192_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_193_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_194_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_195_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_196_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_197_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_198_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_199_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_200_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_201_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_202_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_203_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_204_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_205_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_206_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_207_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_208_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_209_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_210_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_211_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_212_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_213_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_214_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_215_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_216_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_217_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_218_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_219_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_220_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_221_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_222_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_223_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_224_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_225_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_226_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_227_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_228_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_229_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_230_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_231_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_232_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_233_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_234_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_235_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_236_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_237_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_238_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_239_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_240_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_241_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_242_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_243_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_244_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_245_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_246_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_247_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_248_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_249_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_250_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_251_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_252_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_253_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_254_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_255_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_256_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_257_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_258_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_259_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_260_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_261_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_262_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_263_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_264_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_265_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_266_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_267_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_268_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_269_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_270_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_271_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_272_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_273_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_274_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_275_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_276_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_277_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_278_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_279_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_280_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_281_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_282_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_283_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_284_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_285_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_286_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_287_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_288_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_289_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_290_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_291_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_292_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_293_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_294_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_295_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_296_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_297_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_298_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_299_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_300_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_301_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_302_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_303_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_304_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_305_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_306_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_307_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_308_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_309_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_310_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_311_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_312_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_313_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_314_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_315_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_316_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_317_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_318_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_319_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_320_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_321_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_322_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_323_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_324_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_325_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_326_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_327_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_328_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_329_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_330_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_331_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_332_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_333_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_334_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_335_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_336_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_337_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_338_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_339_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_340_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_341_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_342_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_343_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_344_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_345_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_346_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_347_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_348_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_349_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_350_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_351_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_352_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_353_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_354_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_355_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_356_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_357_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_358_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_359_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_360_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_361_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_362_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_363_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_364_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_365_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_366_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_367_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_368_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_369_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_370_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_371_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_372_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_373_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_374_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_375_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_376_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_377_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_378_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_379_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_380_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_381_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_382_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_383_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_384_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_385_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_386_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_387_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_388_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_389_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_390_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_391_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_392_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_393_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_394_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_395_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_396_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_397_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_398_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_399_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_400_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_401_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_402_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_403_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_404_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_405_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_406_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_407_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_408_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_409_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_410_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_411_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_412_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_413_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_414_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_415_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_416_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_417_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_418_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_419_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_420_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_421_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_422_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_423_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_424_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_425_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_426_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_427_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_428_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_429_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_430_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_431_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_432_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_433_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_434_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_435_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_436_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_437_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_438_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_439_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_440_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_441_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_442_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_443_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_444_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_445_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_446_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_447_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_448_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_449_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_450_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_451_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_452_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_453_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_454_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_455_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_456_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_457_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_458_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_459_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_460_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_461_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_462_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 行の内容。 |
| `className` | `string` | - | 行に適用する追加の CSS クラス。 |
| `style` | `React.CSSProperties` | - | 行に適用するインラインスタイル。 |

GRAVITY_TRANSLATION_BLOCK_463_END

The `Row` component is a wrapper for a single row in a `Table`. It accepts all props that a standard HTML `div` element accepts, in addition to the following props:

`Row` コンポーネントは、`Table` の単一の行のラッパーです。標準の HTML `div` 要素が受け入れるすべてのプロップに加えて、次のプロップを受け入れます。

GRAVITY_TRANSLATION_BLOCK_464_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the row. |
| `className` | `string` | - | Additional CSS classes to apply to the row. |
| `style` | `React.CSSProperties` | - | Inline styles to apply to the row. |

| プロップ | タイプ | デフォルト | 説明 |
|---|---|---|---|
| `children` | `React.