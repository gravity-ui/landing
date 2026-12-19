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

`selectionStyle` は、選択された行がどのように表示されるかを示します。`highlight` は行を色付けし、`check` はコンテンツの前にチェックマーク用のスロットを保持し、`none` は何も表示しません。これは、行自体がコンテンツで選択を示す場合に使用します。このプロパティにはデフォルトがなく、`selected` 行はそれなしでは他の行と同じように見えます。`<List>` の内部では、リストはスタイルを自分で選択します。複数選択の場合は `check`、単一選択の場合は `highlight` です。

<ListItemViewSelection />

リストの各行（選択されているかどうかにかかわらず）にチェックマーク用のスロットが保持されるため、選択が変更されても行のコンテンツがジャンプしません。

## ネストと折りたたみ

`nestedLevel` は、ツリーの深さに応じて行をインデントし、`collapsible` は行にブランチのトグルを提供します。`collapsed` はその状態であり、`onCollapseChange` はそのハンドラーです。行自体をクリックするとブランチもトグルされますが、行に独自の `onClick` がある場合は除きます。

トグルは装飾です。`aria-hidden` を持ち、タブオーダーから外れているため、行自体がブランチへの唯一の方法です。行の `aria-expanded` はあなたが設定します。

<ListItemViewNesting />

## ドラッグハンドル

`dragHandle` は行の最も外側のスロットを埋め、インデント、折りたたみトグル、チェックマークの前に配置されます。これにより、並べ替え可能なリストのハンドルは、行が他に何を表示していても行の端に留まります。このビューはドラッグアンドドロップについて何も知りません。ライブラリのプロパティは、渡された要素にあります。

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
| hovered          | ホバーハイライト（プロップによって強制されます）（`:hover` を抑制します）            |               `boolean`                |         |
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

---

## Table

| Prop | Type | Default | Description |
|---|---|---|---|
| `aria-label` | `string` | `undefined` | アクセシビリティのために、テーブルのラベルを指定します。 |
| `aria-labelledby` | `string` | `undefined` | アクセシビリティのために、テーブルのラベルを指定する要素のIDを参照します。 |
| `children` | `ReactNode` | `undefined` | テーブルの内容。通常は `TableHead`、`TableBody`、`TableRow` コンポーネントです。 |
| `className` | `string` | `undefined` | テーブルに適用されるCSSクラス名。 |
| `components` | `TableComponents` | `undefined` | テーブルの構造をカスタマイズするためのコンポーネントのオーバーライド。 |
| `density` | `'standard'` \| `'comfortable'` \| `'compact'` | `'standard'` | テーブルの行の高さを調整します。 |
| `footer` | `ReactNode` | `undefined` | テーブルのフッター。 |
| `getTogglableColumns` | `(columns: GridColumns) => GridColumns` | `undefined` | 列の表示/非表示を切り替えるためのカスタムロジック。 |
| `hideFooter` | `boolean` | `false` | テーブルのフッターを非表示にします。 |
| `hideHeader` | `boolean` | `false` | テーブルのヘッダーを非表示にします。 |
| `initialState` | `TableInitialState` | `undefined` | テーブルの初期状態（ソート、フィルタリング、ページネーションなど）。 |
| `isRowSelectable` | `(rowData: GridRowData) => boolean` | `undefined` | 特定の行を選択可能かどうかを決定する関数。 |
| `localeText` | `Partial<GridLocaleText>` | `undefined` | テーブルのローカライズされたテキスト。 |
| `onRowSelectionModelChange` | `(newSelection: GridRowSelectionModel) => void` | `undefined` | 行の選択モデルが変更されたときに呼び出されるコールバック。 |
| `onStateChange` | `(newState: GridState) => void` | `undefined` | テーブルの状態が変更されたときに呼び出されるコールバック。 |
| `page` | `number` | `0` | 現在のページ番号。 |
| `pageSize` | `number` | `100` | 1ページあたりの行数。 |
| `rows` | `GridRowsProp` | `[]` | テーブルに表示される行の配列。 |
| `rowsPerPageOptions` | `number[]` | `[100, 25, 10]` | ページあたりの行数を選択するためのオプション。 |
| `rowSelectionModel` | `GridRowSelectionModel` | `undefined` | 現在選択されている行のIDの配列。 |
| `selectionModel` | `GridRowSelectionModel` | `undefined` | 現在選択されている行のIDの配列。 `rowSelectionModel` のエイリアス。 |
| `sortingMode` | `'client'` \| `'server'` | `'client'` | ソートモード（クライアントサイドまたはサーバーサイド）。 |
| `sx` | `SxProps<Theme>` | `undefined` | テーブルに適用されるスタイルオブジェクト。 |
| `unstable_headerFilters` | `boolean` | `false` | ヘッダーフィルタリングを有効にします。 |
| `village` | `string` | `undefined` | テーブルの村。 |

GRAVITY_TRANSLATION_BLOCK_1_END

---

## TableBody

`TableBody` コンポーネントは、`Table` コンポーネントの行をレンダリングするために使用されます。

GRAVITY_TRANSLATION_BLOCK_2_END

---

## TableCell

`TableCell` コンポーネントは、テーブルのヘッダーまたはセルをレンダリングするために使用されます。

GRAVITY_TRANSLATION_BLOCK_3_END

---

## TableContainer

`TableContainer` コンポーネントは、テーブルのコンテナとして機能し、スクロールなどの機能を提供します。

GRAVITY_TRANSLATION_BLOCK_4_END

---

## TableHead

`TableHead` コンポーネントは、テーブルのヘッダーセクションをレンダリングするために使用されます。

GRAVITY_TRANSLATION_BLOCK_5_END

---

## TablePagination

`TablePagination` コンポーネントは、テーブルのページネーションコントロールを提供します。

GRAVITY_TRANSLATION_BLOCK_6_END

---

## TableRow

`TableRow` コンポーネントは、テーブルの単一行を表します。

GRAVITY_TRANSLATION_BLOCK_7_END

---

## TableSortCell

`TableSortCell` コンポーネントは、ソート可能なテーブルヘッダーセルをレンダリングするために使用されます。

GRAVITY_TRANSLATION_BLOCK_8_END

---

## API

以下のコンポーネントは、`@mui/x-data-grid` パッケージからエクスポートされています。

### `Table`

`Table` コンポーネントは、データグリッドのルート要素です。

```jsx
import { Table } from '@mui/x-data-grid';

function MyTable() {
  return <Table rows={[]} columns={[]} />;
}
```

GRAVITY_TRANSLATION_BLOCK_9_END

### `TableBody`

`TableBody` コンポーネントは、`Table` の本体をレンダリングします。

```jsx
import { TableBody } from '@mui/x-data-grid';

function MyTableBody() {
  return <TableBody />;
}
```

GRAVITY_TRANSLATION_BLOCK_10_END

### `TableCell`

`TableCell` コンポーネントは、`Table` のセルをレンダリングします。

```jsx
import { TableCell } from '@mui/x-data-grid';

function MyTableCell() {
  return <TableCell>Cell content</TableCell>;
}
```

GRAVITY_TRANSLATION_BLOCK_11_END

### `TableContainer`

`TableContainer` コンポーネントは、`Table` をラップし、スクロールなどの機能を提供します。

```jsx
import { TableContainer, Table } from '@mui/x-data-grid';

function MyTableContainer() {
  return (
    <TableContainer>
      <Table rows={[]} columns={[]} />
    </TableContainer>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_12_END

### `TableHead`

`TableHead` コンポーネントは、`Table` のヘッダーをレンダリングします。

```jsx
import { TableHead } from '@mui/x-data-grid';

function MyTableHead() {
  return <TableHead />;
}
```

GRAVITY_TRANSLATION_BLOCK_13_END

### `TablePagination`

`TablePagination` コンポーネントは、`Table` のページネーションをレンダリングします。

```jsx
import { TablePagination } from '@mui/x-data-grid';

function MyTablePagination() {
  return <TablePagination count={100} page={0} pageSize={10} onPageChange={() => {}} />;
}
```

GRAVITY_TRANSLATION_BLOCK_14_END

### `TableRow`

`TableRow` コンポーネントは、`Table` の行をレンダリングします。

```jsx
import { TableRow } from '@mui/x-data-grid';

function MyTableRow() {
  return <TableRow />;
}
```

GRAVITY_TRANSLATION_BLOCK_15_END

### `TableSortCell`

`TableSortCell` コンポーネントは、ソート可能なヘッダーセルをレンダリングします。

```jsx
import { TableSortCell } from '@mui/x-data-grid';

function MyTableSortCell() {
  return <TableSortCell />;
}
```

GRAVITY_TRANSLATION_BLOCK_16_END

---

## Customization

### Components

`Table` コンポーネントは、`components` プロップを使用してカスタマイズできます。これにより、テーブルの構造をオーバーライドできます。

```jsx
import { Table } from '@mui/x-data-grid';

const customComponents = {
  TableHead: (props) => <div {...props}>Custom Header</div>,
};

function MyCustomTable() {
  return <Table components={customComponents} rows={[]} columns={[]} />;
}
```

GRAVITY_TRANSLATION_BLOCK_17_END

### Styling

`sx` プロップを使用して、テーブルのスタイルをカスタマイズできます。

```jsx
import { Table } from '@mui/x-data-grid';

function MyStyledTable() {
  return (
    <Table
      sx={{
        boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)',
        borderRadius: '8px',
      }}
      rows={[]}
      columns={[]}
    />
  );
}
```

GRAVITY_TRANSLATION_BLOCK_18_END

---

## Accessibility

`Table` コンポーネントは、アクセシビリティを向上させるために、`aria-label` および `aria-labelledby` プロップをサポートしています。

```jsx
import { Table } from '@mui/x-data-grid';

function MyAccessibleTable() {
  return (
    <Table aria-label="My data table" rows={[]} columns={[]} />
  );
}
```

GRAVITY_TRANSLATION_BLOCK_19_END

---

## Row selection

行の選択を有効にするには、`rowSelectionModel` プロップと `onRowSelectionModelChange` コールバックを使用します。

```jsx
import { Table } from '@mui/x-data-grid';
import * as React from 'react';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'firstName', headerName: 'First name', width: 150 },
  { field: 'lastName', headerName: 'Last name', width: 150 },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon' },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei' },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime' },
];

function RowSelectionTable() {
  const [rowSelectionModel, setRowSelectionModel] = React.useState([1]);

  return (
    <Table
      rows={rows}
      columns={columns}
      rowSelectionModel={rowSelectionModel}
      onRowSelectionModelChange={(newSelection) =>
        setRowSelectionModel(newSelection)
      }
      checkboxSelection
    />
  );
}
```

GRAVITY_TRANSLATION_BLOCK_20_END

---

## Sorting

列のソートを有効にするには、`columns` 配列で `sortable: true` を設定します。

```jsx
import { Table } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', width: 90, sortable: true },
  { field: 'firstName', headerName: 'First name', width: 150, sortable: true },
  { field: 'lastName', headerName: 'Last name', width: 150, sortable: true },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon' },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei' },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime' },
];

function SortableTable() {
  return <Table rows={rows} columns={columns} />;
}
```

GRAVITY_TRANSLATION_BLOCK_21_END

---

## Filtering

列のフィルタリングを有効にするには、`columns` 配列で `filterable: true` を設定します。

```jsx
import { Table } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', width: 90, filterable: true },
  { field: 'firstName', headerName: 'First name', width: 150, filterable: true },
  { field: 'lastName', headerName: 'Last name', width: 150, filterable: true },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon' },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei' },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime' },
];

function FilterableTable() {
  return <Table rows={rows} columns={columns} />;
}
```

GRAVITY_TRANSLATION_BLOCK_22_END

---

## Pagination

ページネーションを有効にするには、`TablePagination` コンポーネントを使用します。

```jsx
import { Table, TablePagination } from '@mui/x-data-grid';
import * as React from 'react';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'firstName', headerName: 'First name', width: 150 },
  { field: 'lastName', headerName: 'Last name', width: 150 },
];

const rows = Array.from(new Array(100)).map(
  (_, index) => ({
    id: index,
    firstName: `First ${index}`,
    lastName: `Last ${index}`,
  }),
);

function PaginatedTable() {
  const [page, setPage] = React.useState(0);
  const [pageSize, setPageSize] = React.useState(10);

  return (
    <Table
      rows={rows}
      columns={columns}
      page={page}
      pageSize={pageSize}
      onPageChange={(newPage) => setPage(newPage)}
      onPageSizeChange={(newPageSize) => setPageSize(newPageSize)}
      components={{
        Footer: () => (
          <TablePagination
            count={rows.length}
            page={page}
            pageSize={pageSize}
            onPageChange={(newPage) => setPage(newPage)}
            onPageSizeChange={(newPageSize) => setPageSize(newPageSize)}
          />
        ),
      }}
    />
  );
}
```

GRAVITY_TRANSLATION_BLOCK_23_END

---

## Density

テーブルの行の高さを調整するには、`density` プロップを使用します。

```jsx
import { Table } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'firstName', headerName: 'First name', width: 150 },
  { field: 'lastName', headerName: 'Last name', width: 150 },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon' },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei' },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime' },
];

function DenseTable() {
  return <Table density="compact" rows={rows} columns={columns} />;
}
```

GRAVITY_TRANSLATION_BLOCK_24_END

---

## Localization

テーブルのローカライズされたテキストをカスタマイズするには、`localeText` プロップを使用します。

```jsx
import { Table } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'firstName', headerName: 'First name', width: 150 },
  { field: 'lastName', headerName: 'Last name', width: 150 },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon' },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei' },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime' },
];

function LocalizedTable() {
  return (
    <Table
      localeText={{
        noRowsLabel: '行がありません',
        filterOperatorContains: '次を含む',
      }}
      rows={rows}
      columns={columns}
    />
  );
}
```

GRAVITY_TRANSLATION_BLOCK_25_END

---

## Props

### `Table`

| Prop | Type | Default | Description |
|---|---|---|---|
| `aria-label` | `string` | `undefined` | アクセシビリティのために、テーブルのラベルを指定します。 |
| `aria-labelledby` | `string` | `undefined` | アクセシビリティのために、テーブルのラベルを指定する要素のIDを参照します。 |
| `children` | `ReactNode` | `undefined` | テーブルの内容。通常は `TableHead`、`TableBody`、`TableRow` コンポーネントです。 |
| `className` | `string` | `undefined` | テーブルに適用されるCSSクラス名。 |
| `components` | `TableComponents` | `undefined` | テーブルの構造をカスタマイズするためのコンポーネントのオーバーライド。 |
| `density` | `'standard'` \| `'comfortable'` \| `'compact'` | `'standard'` | テーブルの行の高さを調整します。 |
| `footer` | `ReactNode` | `undefined` | テーブルのフッター。 |
| `getTogglableColumns` | `(columns: GridColumns) => GridColumns` | `undefined` | 列の表示/非表示を切り替えるためのカスタムロジック。 |
| `hideFooter` | `boolean` | `false` | テーブルのフッターを非表示にします。 |
| `hideHeader` | `boolean` | `false` | テーブルのヘッダーを非表示にします。 |
| `initialState` | `TableInitialState` | `undefined` | テーブルの初期状態（ソート、フィルタリング、ページネーションなど）。 |
| `isRowSelectable` | `(rowData: GridRowData) => boolean` | `undefined` | 特定の行を選択可能かどうかを決定する関数。 |
| `localeText` | `Partial<GridLocaleText>` | `undefined` | テーブルのローカライズされたテキスト。 |
| `onRowSelectionModelChange` | `(newSelection: GridRowSelectionModel) => void` | `undefined` | 行の選択モデルが変更されたときに呼び出されるコールバック。 |
| `onStateChange` | `(newState: GridState) => void` | `undefined` | テーブルの状態が変更されたときに呼び出されるコールバック。 |
| `page` | `number` | `0` | 現在のページ番号。 |
| `pageSize` | `number` | `100` | 1ページあたりの行数。 |
| `rows` | `GridRowsProp` | `[]` | テーブルに表示される行の配列。 |
| `rowsPerPageOptions` | `number[]` | `[100, 25, 10]` | ページあたりの行数を選択するためのオプション。 |
| `rowSelectionModel` | `GridRowSelectionModel` | `undefined` | 現在選択されている行のIDの配列。 |
| `selectionModel` | `GridRowSelectionModel` | `undefined` | 現在選択されている行のIDの配列。 `rowSelectionModel` のエイリアス。 |
| `sortingMode` | `'client'` \| `'server'` | `'client'` | ソートモード（クライアントサイドまたはサーバーサイド）。 |
| `sx` | `SxProps<Theme>` | `undefined` | テーブルに適用されるスタイルオブジェクト。 |
| `unstable_headerFilters` | `boolean` | `false` | ヘッダーフィルタリングを有効にします。 |
| `village` | `string` | `undefined` | テーブルの村。 |

GRAVITY_TRANSLATION_BLOCK_26_END

---

## TableComponents

`TableComponents` インターフェースは、`Table` コンポーネントで使用されるコンポーネントを定義します。

```typescript
interface TableComponents {
  TableHead?: React.ElementType;
  TableBody?: React.ElementType;
  TableRow?: React.ElementType;
  TableCell?: React.ElementType;
  TablePagination?: React.ElementType;
  TableContainer?: React.ElementType;
  TableSortCell?: React.ElementType;
}
```

GRAVITY_TRANSLATION_BLOCK_27_END

---

## TableInitialState

`TableInitialState` インターフェースは、`Table` コンポーネントの初期状態を定義します。

```typescript
interface TableInitialState {
  sorting?: GridSortingState;
  filter?: GridFilterState;
  pagination?: GridPaginationState;
  rowSelection?: GridRowSelectionState;
}
```

GRAVITY_TRANSLATION_BLOCK_28_END

---

## GridLocaleText

`GridLocaleText` インターフェースは、`Table` コンポーネントで使用されるローカライズされたテキストを定義します。

```typescript
interface GridLocaleText {
  noRowsLabel: string;
  filterOperatorContains: string;
  filterOperatorEquals: string;
  filterOperatorStartsWith: string;
  filterOperatorEndsWith: string;
  filterOperatorIs: string;
  filterOperatorIsNot: string;
  filterOperatorIn: string;
  filterOperatorNotIn: string;
  filterOperatorIsEmpty: string;
  filterOperatorIsNotEmpty: string;
  filterOperatorIsAnyOf: string;
  filterButtonLabel: string;
  filterPanelTitle: string;
  filterPanelOperators: {
    contains: string;
    equals: string;
    startsWith: string;
    endsWith: string;
    is: string;
    isNot: string;
    in: string;
    notin: string;
    isEmpty: string;
    isNotEmpty: string;
    isAnyOf: string;
  };
  filterPanelColumns: string;
  filterPanelInputLabel: string;
  filterPanelInputPlaceholder: string;
  filterPanelDeleteIconLabel: string;
  filterValues: string;
  columnSelectorLabel: string;
  columnTitleIconTooltipTitle: string;
  columnActionsMode: string;
  activeFilterAriaLabel: string;
  activeFiltersButtonAriaLabel: string;
  activeFiltersButtonText: string;
  columnsManagementSearchTitle: string;
  columnsManagementTitle: string;
  columnsManagementShowHideAllText: string;
  columnsManagementResetButtonText: string;
  columnHeaderFiltersTooltip: string;
  columnHeaderSortIconTooltip: string;
  columnHeaderMenuIconLabel: string;
  columnHeaderNavigableAriaLabel: string;
  columnHeaderTooltip: string;
  footerTotalRows: string;
  footerTotalVisibleRows: string;
  footerRowSelected: string;
  footerRowSelecteds: string;
  footerPaginationRowSelected: string;
  footerPaginationRowsPerPage: string;
  // etc.
}
```

GRAVITY_TRANSLATION_BLOCK_29_END

---

## GridRowData

`GridRowData` インターフェースは、テーブルの行のデータ構造を定義します。

```typescript
interface GridRowData {
  [key: string]: any;
}
```

GRAVITY_TRANSLATION_BLOCK_30_END

---

## GridRowSelectionModel

`GridRowSelectionModel` 型は、選択された行のIDの配列を表します。

```typescript
type GridRowSelectionModel = GridRowId[];
```

GRAVITY_TRANSLATION_BLOCK_31_END

---

## GridRowId

`GridRowId` 型は、行のIDを表します。

```typescript
type GridRowId = string | number;
```

GRAVITY_TRANSLATION_BLOCK_32_END

---

## GridRowsProp

`GridRowsProp` 型は、テーブルの行の配列を表します。

```typescript
type GridRowsProp = GridRowData[];
```

GRAVITY_TRANSLATION_BLOCK_33_END

---

## GridColumns

`GridColumns` 型は、テーブルの列の配列を表します。

```typescript
interface GridColDef {
  field: string;
  headerName?: string;
  width?: number;
  sortable?: boolean;
  filterable?: boolean;
  // etc.
}

type GridColumns = GridColDef[];
```

GRAVITY_TRANSLATION_BLOCK_34_END

---

## GridState

`GridState` インターフェースは、テーブルの現在の状態を表します。

```typescript
interface GridState {
  sorting: GridSortingState;
  filter: GridFilterState;
  pagination: GridPaginationState;
  rowSelection: GridRowSelectionState;
}
```

GRAVITY_TRANSLATION_BLOCK_35_END

---

## GridSortingState

`GridSortingState` インターフェースは、テーブルのソート状態を表します。

```typescript
interface GridSortingState {
  sortModel: GridSortModel;
}
```

GRAVITY_TRANSLATION_BLOCK_36_END

---

## GridSortModel

`GridSortModel` 型は、ソートされた列の配列を表します。

```typescript
interface GridSortItem {
  field: string;
  sort: 'asc' | 'desc';
}

type GridSortModel = GridSortItem[];
```

GRAVITY_TRANSLATION_BLOCK_37_END

---

## GridFilterState

`GridFilterState` インターフェースは、テーブルのフィルタリング状態を表します。

```typescript
interface GridFilterState {
  filterModel: GridFilterModel;
}
```

GRAVITY_TRANSLATION_BLOCK_38_END

---

## GridFilterModel

`GridFilterModel` 型は、フィルタリング条件の配列を表します。

```typescript
interface GridFilterItem {
  id?: number;
  columnField: string;
  operatorValue: string;
  value: any;
}

interface GridFilterModel {
  items: GridFilterItem[];
  logicOperator?: 'and' | 'or';
}
```

GRAVITY_TRANSLATION_BLOCK_39_END

---

## GridPaginationState

`GridPaginationState` インターフェースは、テーブルのページネーション状態を表します。

```typescript
interface GridPaginationState {
  paginationModel: GridPaginationModel;
}
```

GRAVITY_TRANSLATION_BLOCK_40_END

---

## GridPaginationModel

`GridPaginationModel` 型は、現在のページとページサイズを表します。

```typescript
interface GridPaginationModel {
  page: number;
  pageSize: number;
}
```

GRAVITY_TRANSLATION_BLOCK_41_END

---

## GridRowSelectionState

`GridRowSelectionState` インターフェースは、テーブルの行選択状態を表します。

```typescript
interface GridRowSelectionState {
  selectionModel: GridRowSelectionModel;
}
```

GRAVITY_TRANSLATION_BLOCK_42_END

---

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.
行のルート要素には、`role`、`id`、`tabIndex`、`aria-*`、`data-*`、ポインターおよびキーボードハンドラーなどのその他のプロップが渡されます。