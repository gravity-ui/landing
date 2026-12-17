`ListItemView`는 목록 행의 보기입니다. 행의 콘텐츠(아이콘, 설명, 마지막 콘텐츠)를 배치하고 소유자가 전달한 상태를 그립니다.

```tsx
import {ListItemView} from '@gravity-ui/uikit';
```

[List](../List/README.md)는 이 보기로 행을 그리고 `List.ItemView`로 노출합니다. 이때 레이아웃의 props만 사용합니다. 목록 외부에서 행을 만들려면 `ListItemView` 자체를 사용하세요. 예를 들어, 자체 메뉴의 행, 트리 항목 또는 목록에서 전달하지 않는 중첩 및 축소 props가 필요한 행을 만들 때 사용할 수 있습니다.

- [기본 사용법](#basic-usage)
- [크기](#sizes)
- [슬롯](#slots)
- [상태](#states)
- [선택](#selection)
- [중첩 및 축소](#nesting-and-collapsing)
- [드래그 핸들](#drag-handle)
- [다른 요소](#another-element)
- [CSS API](#css-api)
- [속성](#properties)

## 기본 사용법

이 보기는 컨테이너만큼 넓은 블록 요소입니다. 행의 너비는 주변 목록의 너비와 같습니다.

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

이 보기에는 자체 ARIA 역할이 없습니다. 행은 속한 목록에서 역할을 얻습니다(목록 상자의 `option`, 그리드의 `row`). `role`은 DOM props의 나머지 부분과 함께 전달될 때 루트 요소에 도달합니다. `<List>` 내부에서는 props가 `getItemProps()`에서 준비된 상태로 제공됩니다.

## 크기

`size` prop은 행의 밀도를 설정합니다. `s`, `m`, `l` 또는 `xl`입니다. 최소 높이, 패딩, 모서리 반경 및 행 컨트롤의 크기를 결정합니다. `xl`은 텍스트를 `body-2`로 전환하기도 합니다. 높이는 컨트롤의 높이(24, 28, 36, 44px)이며, 컨트롤과 마찬가지로 블록 패딩은 높이에서 나옵니다. 단일 줄은 행을 정확히 채우고, 다음 줄마다 줄 높이가 추가됩니다. 인라인 패딩은 크기에 따라 증가합니다(8, 12, 16, 16px). `size`가 없는 행은 `m`의 높이, 패딩, 반경과 기본 보기의 컨트롤을 가집니다. `<List>` 내부에서는 모든 행이 목록의 크기를 가집니다.

<ListItemViewSizes />

## 슬롯

행의 콘텐츠는 자식이며, 나머지는 props에 있습니다. `startContent`는 선행 아이콘 또는 아바타용, `description`은 두 번째 줄용, `endContent`는 행을 닫는 것(레이블, 바로 가기, 작업)용입니다.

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

## 상태

행은 네 가지 상태를 표시하며, 각 상태는 prop입니다. 이 보기는 자체 상태를 유지하지 않습니다.

- `active` — 키보드 커서입니다. 목록은 화살표 키로 이동합니다.
- `hovered` — props에 의해 강제되는 호버 하이라이트입니다. prop이 없으면 행은 `:hover` 시 자체적으로 강조 표시됩니다. `hovered={false}`는 이를 억제하며, 드래그가 진행되는 동안 목록이 수행하는 작업입니다.
- `disabled` — 행이 흐릿해지고 포인터에 대한 반응을 중지합니다. 자체 `onClick`도 포함됩니다.
- `selected` — [선택](#selection)을 참조하세요.

<ListItemViewStates />

## 선택

`selectionStyle`은 선택된 행이 표시되는 방식을 나타냅니다. `highlight`는 행에 색조를 띠고, `check`는 콘텐츠 앞에 확인 표시를 위한 슬롯을 유지하며, `none`은 아무것도 표시하지 않아 행 자체의 콘텐츠에서 선택을 나타냅니다. 이 prop에는 기본값이 없습니다. `selected` 행은 기본값 없이 다른 행과 동일하게 보입니다. `<List>` 내부에서는 목록이 자체적으로 스타일을 선택합니다. 다중 선택의 경우 `check`, 단일 선택의 경우 `highlight`입니다.

<ListItemViewSelection />

선택이 변경될 때 행 콘텐츠가 점프하지 않도록 확인 슬롯은 선택 여부에 관계없이 모든 행에 대해 유지됩니다.

## 중첩 및 축소

`nestedLevel`은 트리의 깊이만큼 행을 들여쓰고, `collapsible`은 행에 해당 분기의 토글을 제공합니다. `collapsed`는 해당 상태이고 `onCollapseChange`는 해당 핸들러입니다. 행 자체를 클릭하면 행에 자체 `onClick`이 없는 한 분기가 토글됩니다.

토글은 장식입니다. `aria-hidden`을 전달하고 탭 순서에서 제외되므로 행 자체는 분기에 접근하는 유일한 방법입니다. 행의 `aria-expanded`는 사용자가 설정해야 합니다.

<ListItemViewNesting />

## 드래그 핸들

`dragHandle`은 행의 가장 바깥쪽 슬롯을 채웁니다. 들여쓰기, 축소 토글 및 확인 표시 앞에 오므로 재정렬 가능한 목록의 핸들은 행이 표시하는 내용에 관계없이 행의 가장자리에 유지됩니다. 이 보기는 드래그 앤 드롭에 대해 아무것도 알지 못합니다. 라이브러리의 props는 전달하는 요소에 적용됩니다.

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

## 다른 요소

`component`는 행을 링크, 버튼과 같은 다른 요소로 렌더링합니다. `componentProps`는 해당 요소의 props(href, type, 핸들러)입니다. `isContainer`를 사용하면 보기가 아무것도 레이아웃하지 않고 상태와 요소를 유지하면서 행의 마크업을 사용자가 처리하도록 합니다.

<ListItemViewCustomElement />

## CSS API

| 이름                                        | 설명                          |
| :------------------------------------------ | :----------------------------------- |
| `--g-list-item-view-min-height`             | 행의 최소 높이          |
| `--g-list-item-view-border-radius`          | 모서리 반경                    |
| `--g-list-item-view-padding-inline`         | 인라인 패딩                   |
| `--g-list-item-view-padding-block`          | 블록 패딩                    |
| `--g-list-item-view-line-height`            | 콘텐츠의 줄 높이       |
| `--g-list-item-view-controls-gap`           | 슬롯 간 간격            |
| `--g-list-item-view-controls-size`          | 행 컨트롤의 크기          |
| `--g-list-item-view-controls-border-radius` | 컨트롤 모서리 반경    |
| `--g-list-item-view-controls-icon-size`     | 컨트롤 아이콘 크기 |
| `--g-list-item-view-spacer-size`            | 들여쓰기 한 단계 크기      |
| `--g-list-item-view-background-color`       | 행의 배경              |
| `--g-list-item-view-background-color-hover` | 호버된 행의 배경      |
| `--g-list-item-view-text-color`             | 콘텐츠 색상            |
| `--g-list-item-view-description-color`      | 설명 색상        |

이 변수들은 모든 크기의 행에 적용됩니다. `size`는 최소 높이, 반경, 패딩 및 컨트롤에 대한 기본 기하학적 모양만 제공합니다. 설정되지 않은 변수의 경우입니다. 기본 블록 패딩은 최소 높이와 줄 높이를 따릅니다. `--g-list-item-view-padding-block`이 이를 고정합니다. 목록의 섹션 헤더(`List.SectionHeader`)는 동일한 최소 높이와 인라인 패딩, 포함된 변수를 따르므로 목록의 행과 헤더는 하나의 가장자리를 유지합니다.

## 속성

| 이름             | 설명                                                                                 |                  타입                  | 기본값 |
| :--------------- | :----------------------------------------------------------------------------------- | :------------------------------------: | :-----: |
| children         | 행의 내용                                                                            |           `React.ReactNode`            |         |
| size             | 행의 밀도                                                                            |        `'s'` `'m'` `'l'` `'xl'`        |         |
| startContent     | 선행 콘텐츠: 아이콘, 아바타                                                          |           `React.ReactNode`            |         |
| description      | 행의 두 번째 줄                                                                      |           `React.ReactNode`            |         |
| endContent       | 후행 콘텐츠: 레이블, 바로 가기, 액션                                                 |           `React.ReactNode`            |         |
| dragHandle       | 가장 바깥쪽 슬롯의 콘텐츠: 재정렬 가능한 행의 드래그 핸들                            |           `React.ReactNode`            |         |
| active           | 행의 키보드 커서                                                                     |               `boolean`                |         |
| hovered          | 호버 하이라이트, props에 의해 강제됨 (`false`는 행의 `:hover`를 억제함)              |               `boolean`                |         |
| disabled         | 행이 비활성화되었는지 여부                                                           |               `boolean`                |         |
| selected         | 행이 선택되었는지 여부                                                               |               `boolean`                |         |
| selectionStyle   | 선택된 행이 표시되는 방식                                                            |    `'highlight'` `'check'` `'none'`    |         |
| collapsible      | 행에 해당 분기의 토글이 있는지 여부                                                  |               `boolean`                |         |
| collapsed        | 행의 분기가 축소되었는지 여부                                                        |               `boolean`                |         |
| onCollapseChange | 토글의 핸들러 ( `onClick`이 없는 행 클릭 시에도 분기가 토글됨)                        |     `(collapsed: boolean) => void`     |         |
| nestedLevel      | 트리에서 행의 깊이: 앞에 오는 들여쓰기                                               |                `number`                |   `0`   |
| onClick          | 행 클릭의 핸들러 (포커스 가능한 하위 요소 클릭은 해당되지 않음)                      | `React.MouseEventHandler<HTMLElement>` |         |
| component        | 행이 렌더링되는 요소                                                                 |          `React.ElementType`           | `'div'` |
| componentProps   | 해당 요소의 props                                                                    |   `React.ComponentProps<component>`    |         |
| isContainer      | 슬롯 레이아웃 없이 자식을 그대로 렌더링                                              |               `boolean`                | `false` |
| className        | 행의 CSS 클래스                                                                      |                `string`                |         |
| style            | 행의 인라인 스타일                                                                   |         `React.CSSProperties`          |         |

행의 루트 요소로 전달되는 나머지 props: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, 포인터 및 키보드 핸들러.

GRAVITY_TRANSLATION_BLOCK_1_END

The `DataGrid` component provides a flexible and powerful way to display tabular data. It offers features like sorting, filtering, pagination, and more, making it suitable for a wide range of applications.

`DataGrid` 컴포넌트는 테이블 형식 데이터를 표시하는 유연하고 강력한 방법을 제공합니다. 정렬, 필터링, 페이지 매김 등과 같은 기능을 제공하여 광범위한 애플리케이션에 적합합니다.

GRAVITY_TRANSLATION_BLOCK_2_END

### Props

The `DataGrid` component accepts the following props:

### Props

`DataGrid` 컴포넌트는 다음 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_3_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `columns` | `GridColumn[]` | `[]` | Defines the columns of the grid. Each column object should have at least a `field` and `headerName` property. |
| `rows` | `GridRowsProp` | `[]` | The rows of the data grid. |
| `apiRef` | `GridApiRef` | `null` | A ref to the grid API. This allows you to interact with the grid programmatically. |
| `checkboxSelection` | `boolean` | `false` | If `true`, enables the checkbox selection. |
| `disableSelectionOnClick` | `boolean` | `false` | If `true`, the row selection is not triggered on click. |
| `hideFooter` | `boolean` | `false` | If `true`, hides the footer of the grid. |
| `pageSize` | `number` | `100` | The number of rows per page. |
| `rowsPerPageOptions` | `number[]` | `[100, 200, 500]` | The options for the number of rows per page. |
| `paginationMode` | `'client' | 'server'` | `'client'` | The mode of the pagination. `'client'` for client-side pagination, `'server'` for server-side pagination. |
| `sortingMode` | `'client' | 'server'` | `'client'` | The mode of the sorting. `'client'` for client-side sorting, `'server'` for server-side sorting. |
| `filterMode` | `'client' | 'server'` | `'client'` | The mode of the filtering. `'client'` for client-side filtering, `'server'` for server-side filtering. |
| `onRowClick` | `GridEventListener<'rowClick'>` | `undefined` | Callback fired when a row is clicked. |
| `onRowSelectionModelChange` | `GridEventListener<'rowSelectionModelChange'>` | `undefined` | Callback fired when the row selection model is changed. |
| `onCellClick` | `GridEventListener<'cellClick'>` | `undefined` | Callback fired when a cell is clicked. |
| `onColumnHeaderClick` | `GridEventListener<'columnHeaderClick'>` | `undefined` | Callback fired when a column header is clicked. |
| `onSortModelChange` | `GridEventListener<'sortModelChange'>` | `undefined` | Callback fired when the sort model is changed. |
| `onFilterModelChange` | `GridEventListener<'filterModelChange'>` | `undefined` | Callback fired when the filter model is changed. |
| `onPageChange` | `GridEventListener<'pageChange'>` | `undefined` | Callback fired when the page is changed. |
| `onPageSizeChange` | `GridEventListener<'pageSizeChange'>` | `undefined` | Callback fired when the page size is changed. |
| `density` | `'standard' | 'compact' | 'comfortable'` | `'standard'` | The density of the grid. `'standard'` is the default density. `'compact'` is a denser version. `'comfortable'` is a more spaced out version. |
| `loading` | `boolean` | `false` | If `true`, the grid will show a loading overlay. |
| `localeText` | `GridLocaleText` | `undefined` | Override the default text labels. |
| `sx` | `object` | `undefined` | The system prop allows you to style elements by overriding default styles. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `columns` | `GridColumn[]` | `[]` | 그리드의 열을 정의합니다. 각 열 객체에는 최소한 `field` 및 `headerName` 속성이 있어야 합니다. |
| `rows` | `GridRowsProp` | `[]` | 데이터 그리드의 행입니다. |
| `apiRef` | `GridApiRef` | `null` | 그리드 API에 대한 ref입니다. 이를 통해 프로그래밍 방식으로 그리드와 상호 작용할 수 있습니다. |
| `checkboxSelection` | `boolean` | `false` | `true`이면 체크박스 선택이 활성화됩니다. |
| `disableSelectionOnClick` | `boolean` | `false` | `true`이면 클릭 시 행 선택이 트리거되지 않습니다. |
| `hideFooter` | `boolean` | `false` | `true`이면 그리드의 바닥글이 숨겨집니다. |
| `pageSize` | `number` | `100` | 페이지당 행 수입니다. |
| `rowsPerPageOptions` | `number[]` | `[100, 200, 500]` | 페이지당 행 수에 대한 옵션입니다. |
| `paginationMode` | `'client' | 'server'` | `'client'` | 페이지 매김 모드입니다. 클라이언트 측 페이지 매김의 경우 `'client'`, 서버 측 페이지 매김의 경우 `'server'`입니다. |
| `sortingMode` | `'client' | 'server'` | `'client'` | 정렬 모드입니다. 클라이언트 측 정렬의 경우 `'client'`, 서버 측 정렬의 경우 `'server'`입니다. |
| `filterMode` | `'client' | 'server'` | `'client'` | 필터링 모드입니다. 클라이언트 측 필터링의 경우 `'client'`, 서버 측 필터링의 경우 `'server'`입니다. |
| `onRowClick` | `GridEventListener<'rowClick'>` | `undefined` | 행을 클릭하면 호출되는 콜백입니다. |
| `onRowSelectionModelChange` | `GridEventListener<'rowSelectionModelChange'>` | `undefined` | 행 선택 모델이 변경되면 호출되는 콜백입니다. |
| `onCellClick` | `GridEventListener<'cellClick'>` | `undefined` | 셀을 클릭하면 호출되는 콜백입니다. |
| `onColumnHeaderClick` | `GridEventListener<'columnHeaderClick'>` | `undefined` | 열 헤더를 클릭하면 호출되는 콜백입니다. |
| `onSortModelChange` | `GridEventListener<'sortModelChange'>` | `undefined` | 정렬 모델이 변경되면 호출되는 콜백입니다. |
| `onFilterModelChange` | `GridEventListener<'filterModelChange'>` | `undefined` | 필터 모델이 변경되면 호출되는 콜백입니다. |
| `onPageChange` | `GridEventListener<'pageChange'>` | `undefined` | 페이지가 변경되면 호출되는 콜백입니다. |
| `onPageSizeChange` | `GridEventListener<'pageSizeChange'>` | `undefined` | 페이지 크기가 변경되면 호출되는 콜백입니다. |
| `density` | `'standard' | 'compact' | 'comfortable'` | `'standard'` | 그리드의 밀도입니다. `'standard'`는 기본 밀도입니다. `'compact'`는 더 조밀한 버전입니다. `'comfortable'`는 더 넓은 버전입니다. |
| `loading` | `boolean` | `false` | `true`이면 그리드에 로딩 오버레이가 표시됩니다. |
| `localeText` | `GridLocaleText` | `undefined` | 기본 텍스트 레이블을 재정의합니다. |
| `sx` | `object` | `undefined` | system prop을 사용하면 기본 스타일을 재정의하여 요소를 스타일링할 수 있습니다. |

GRAVITY_TRANSLATION_BLOCK_4_END

### Column definition

Each column in the `columns` prop must be an object with at least the following properties:

### 열 정의

`columns` prop의 각 열은 최소한 다음 속성을 가진 객체여야 합니다.

GRAVITY_TRANSLATION_BLOCK_5_END

| Prop | Type | Default | Description |
|---|---|---|---|
| `field` | `string` | `undefined` | The field name of the column. This will be used to access the data in the rows. |
| `headerName` | `string` | `undefined` | The name of the column header. |
| `width` | `number` | `undefined` | The width of the column. |
| `flex` | `number` | `undefined` | If set to a number, the column will grow to fill the available space. |
| `sortable` | `boolean` | `true` | If `true`, the column will be sortable. |
| `filterable` | `boolean` | `true` | If `true`, the column will be filterable. |
| `hide` | `boolean` | `false` | If `true`, the column will be hidden. |
| `renderCell` | `GridRenderer` | `undefined` | A function that returns the JSX to render for each cell in the column. |
| `renderHeader` | `GridRenderer` | `undefined` | A function that returns the JSX to render for the column header. |

| Prop | Type | Default | Description |
|---|---|---|---|
| `field` | `string` | `undefined` | 열의 필드 이름입니다. 행의 데이터에 액세스하는 데 사용됩니다. |
| `headerName` | `string` | `undefined` | 열 헤더의 이름입니다. |
| `width` | `number` | `undefined` | 열의 너비입니다. |
| `flex` | `number` | `undefined` | 숫자로 설정하면 열이 확장되어 사용 가능한 공간을 채웁니다. |
| `sortable` | `boolean` | `true` | `true`이면 열을 정렬할 수 있습니다. |
| `filterable` | `boolean` | `true` | `true`이면 열을 필터링할 수 있습니다. |
| `hide` | `boolean` | `false` | `true`이면 열이 숨겨집니다. |
| `renderCell` | `GridRenderer` | `undefined` | 열의 각 셀에 렌더링할 JSX를 반환하는 함수입니다. |
| `renderHeader` | `GridRenderer` | `undefined` | 열 헤더에 렌더링할 JSX를 반환하는 함수입니다. |

GRAVITY_TRANSLATION_BLOCK_6_END

### Example

Here's a basic example of how to use the `DataGrid` component:

### 예제

`DataGrid` 컴포넌트를 사용하는 기본 예제는 다음과 같습니다.

GRAVITY_TRANSLATION_BLOCK_7_END

```jsx
import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'firstName', headerName: 'First name', width: 150 },
  { field: 'lastName', headerName: 'Last name', width: 150 },
  {
    field: 'age',
    headerName: 'Age',
    type: 'number',
    width: 110,
  },
  {
    field: 'fullName',
    headerName: 'Full name',
    description: 'This column has a custom value getter',
    sortable: false,
    width: 160,
    valueGetter: (params) =>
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

export default function DataTable() {
  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSize={5}
        rowsPerPageOptions={[5]}
        checkboxSelection
      />
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_8_END

The rest of the props reach the root element of the row: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, the handlers of the pointer and the keyboard.

행의 루트 요소로 전달되는 나머지 props: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, 포인터 및 키보드 핸들러.

GRAVITY_TRANSLATION_BLOCK_9_END