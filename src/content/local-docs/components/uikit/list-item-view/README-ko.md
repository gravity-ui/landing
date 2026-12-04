`ListItemView`는 목록 행의 보기입니다. 행의 콘텐츠(아이콘, 설명, 마지막 콘텐츠)를 배치하고 소유자가 전달한 상태를 그립니다.

```tsx
import {ListItemView} from '@gravity-ui/uikit';
```

[List](../List/README.md)는 이 보기로 행을 그리고 `List.ItemView`로 노출합니다. 이때 레이아웃의 props만 사용합니다. 목록 외부에서 행을 만들려면 `ListItemView` 자체를 사용하세요. 자체 메뉴의 행, 트리 항목 또는 목록에서 전달하지 않는 중첩 및 축소 props가 필요한 행을 만들 때 사용할 수 있습니다.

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

이 보기에는 자체 ARIA 역할이 없습니다. 행은 속한 목록에서 역할을 얻습니다(목록 상자의 `option`, 그리드의 `row`). `role`은 DOM props의 나머지 부분과 함께 전달될 때 루트 요소에 도달합니다. `<List>` 내에서 props는 `getItemProps()`에서 준비된 상태로 제공됩니다.

## 크기

`size` prop은 행의 밀도를 설정합니다. `s`, `m`, `l` 또는 `xl`입니다. 최소 높이, 패딩, 모서리 반경 및 행 컨트롤의 크기를 결정합니다. `xl`은 텍스트를 `body-2`로 전환하기도 합니다. 높이는 컨트롤의 높이(24, 28, 36 및 44px)이며, 컨트롤과 마찬가지로 블록 패딩은 높이에서 나옵니다. 단일 줄은 행을 정확하게 채우고, 다음 줄마다 줄 높이가 추가됩니다. 인라인 패딩은 크기에 따라 증가합니다(8, 12, 16 및 16px). `size`가 없는 행은 `m`의 높이, 패딩 및 반경과 기본 보기의 컨트롤을 갖습니다. `<List>` 내에서 각 행은 목록의 크기를 갖습니다.

<ListItemViewSizes />

## 슬롯

행의 콘텐츠는 자식이며 나머지는 props에 있습니다. `startContent`는 선행 아이콘 또는 아바타용, `description`은 두 번째 줄용, `endContent`는 행을 닫는 것(레이블, 바로 가기, 작업)용입니다.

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

행은 네 가지 상태를 표시하며 각 상태는 prop입니다. 보기는 자체 상태를 유지하지 않습니다.

- `active` — 키보드 커서: 목록은 화살표 키로 이동합니다.
- `hovered` — props에 의해 강제되는 호버 하이라이트. prop이 없으면 행은 `:hover` 시 자체적으로 강조 표시됩니다. `hovered={false}`는 이를 억제하며, 드래그가 진행 중일 때 목록이 수행하는 작업입니다.
- `disabled` — 행이 흐릿해지고 포인터에 대한 반응을 중지합니다. 자체 `onClick`도 포함됩니다.
- `selected` — [선택](#selection) 참조.

<ListItemViewStates />

## 선택

`selectionStyle`은 선택된 행이 표시되는 방식을 나타냅니다. `highlight`는 행에 색조를 적용하고, `check`는 콘텐츠 앞에 체크 표시를 위한 슬롯을 유지하며, `none`은 아무것도 표시하지 않아 선택을 나타냅니다. 이는 자체 콘텐츠에서 이를 나타내는 행에 사용됩니다. prop에는 기본값이 없습니다. `selected` 행은 기본값 없이 다른 행과 동일하게 보입니다. `<List>` 내에서 목록은 자체적으로 스타일을 선택합니다. 다중 선택의 경우 `check`, 단일 선택의 경우 `highlight`입니다.

<ListItemViewSelection />

체크 슬롯은 선택 여부에 관계없이 목록의 모든 행에 대해 유지되므로 선택이 변경될 때 행의 콘텐츠가 점프하지 않습니다.

## 중첩 및 축소

`nestedLevel`은 트리의 깊이만큼 행을 들여쓰고, `collapsible`은 행에 해당 분기의 토글을 제공합니다. `collapsed`는 해당 상태이고 `onCollapseChange`는 해당 핸들러입니다. 행 자체를 클릭하면 행에 자체 `onClick`이 없는 한 분기가 토글됩니다.

토글은 장식입니다. `aria-hidden`을 전달하고 탭 순서에서 제외되므로 행 자체는 분기에 접근하는 유일한 방법입니다. 행의 `aria-expanded`는 사용자가 설정해야 합니다.

<ListItemViewNesting />

## 드래그 핸들

`dragHandle`은 들여쓰기, 축소 토글 및 체크 표시 앞에 오는 행의 가장 바깥쪽 슬롯을 채웁니다. 따라서 재정렬 가능한 목록의 핸들은 행이 표시하는 내용에 관계없이 행의 가장자리에 유지됩니다. 이 보기는 드래그 앤 드롭에 대해 아무것도 알지 못합니다. 라이브러리의 props는 전달하는 요소에 있습니다.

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

`component`는 행을 링크, 버튼과 같은 다른 요소로 렌더링하고 `componentProps`는 해당 요소의 props(href, type, 핸들러)입니다. `isContainer`를 사용하면 보기가 아무것도 배치하지 않고 행의 마크업을 사용자가 사용하도록 남겨두고 상태와 요소를 유지합니다.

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

The `Table` component is a wrapper for the `TableHead`, `TableBody`, and `TableFooter` components. It also accepts the same props as the `TableHead`, `TableBody`, and `TableFooter` components.

`Table` 컴포넌트는 `TableHead`, `TableBody`, `TableFooter` 컴포넌트의 래퍼입니다. 또한 `TableHead`, `TableBody`, `TableFooter` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_2_END

The `TableBody` component is a wrapper for the `TableRow` components. It also accepts the same props as the `TableRow` components.

`TableBody` 컴포넌트는 `TableRow` 컴포넌트의 래퍼입니다. 또한 `TableRow` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_3_END

The `TableFooter` component is a wrapper for the `TableRow` components. It also accepts the same props as the `TableRow` components.

`TableFooter` 컴포넌트는 `TableRow` 컴포넌트의 래퍼입니다. 또한 `TableRow` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_4_END

The `TableHead` component is a wrapper for the `TableRow` components. It also accepts the same props as the `TableRow` components.

`TableHead` 컴포넌트는 `TableRow` 컴포넌트의 래퍼입니다. 또한 `TableRow` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_5_END

The `TableRow` component is a wrapper for the `TableCell` components. It also accepts the same props as the `TableCell` components.

`TableRow` 컴포넌트는 `TableCell` 컴포넌트의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_6_END

The `TableCell` component is a wrapper for the content of a table cell. It also accepts the same props as the `TableRow` components.

`TableCell` 컴포넌트는 테이블 셀 콘텐츠의 래퍼입니다. 또한 `TableRow` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_7_END

The `TablePagination` component is a wrapper for the `TablePaginationActions` component. It also accepts the same props as the `TablePaginationActions` component.

`TablePagination` 컴포넌트는 `TablePaginationActions` 컴포넌트의 래퍼입니다. 또한 `TablePaginationActions` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_8_END

The `TablePaginationActions` component is a wrapper for the `IconButton` components. It also accepts the same props as the `IconButton` components.

`TablePaginationActions` 컴포넌트는 `IconButton` 컴포넌트의 래퍼입니다. 또한 `IconButton` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_9_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_10_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_11_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_12_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_13_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_14_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_15_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_16_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_17_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_18_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_19_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_20_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_21_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_22_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_23_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_24_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_25_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_26_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_27_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_28_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_29_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_30_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_31_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_32_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_33_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_34_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_35_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_36_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_37_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_38_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_39_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_40_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_41_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_42_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_43_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_44_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_45_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_46_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_47_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_48_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_49_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_50_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_51_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_52_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_53_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_54_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_55_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_56_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_57_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_58_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_59_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_60_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_61_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_62_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_63_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_64_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_65_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_66_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_67_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_68_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_69_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_70_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_71_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_72_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_73_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_74_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_75_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_76_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_77_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_78_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_79_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_80_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_81_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_82_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_83_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_84_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_85_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_86_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_87_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_88_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_89_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_90_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_91_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_92_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_93_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_94_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_95_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_96_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_97_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_98_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_99_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_100_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_101_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_102_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_103_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_104_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_105_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_106_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_107_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_108_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_109_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_110_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_111_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_112_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_113_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_114_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_115_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_116_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_117_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_118_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_119_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_120_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_121_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_122_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_123_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_124_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_125_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_126_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_127_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_128_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_129_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_130_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_131_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_132_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_133_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_134_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_135_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_136_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_137_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_138_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_139_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_140_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_141_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_142_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_143_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_144_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_145_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_146_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_147_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_148_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_149_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_150_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_151_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_152_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_153_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_154_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_155_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_156_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_157_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_158_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_159_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_160_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_161_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_162_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_163_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_164_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_165_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_166_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_167_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_168_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_169_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_170_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_171_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_172_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_173_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_174_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_175_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_176_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_177_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_178_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_179_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_180_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_181_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_182_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_183_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_184_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_185_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_186_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_187_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_188_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_189_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_190_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_191_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_192_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_193_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_194_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_195_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_196_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_197_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_198_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_199_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_200_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_201_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_202_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_203_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_204_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_205_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_206_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_207_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_208_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_209_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_210_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_211_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_212_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_213_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_214_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_215_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_216_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_217_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_218_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_219_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_220_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_221_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_222_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_223_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_224_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_225_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_226_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_227_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_228_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_229_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_230_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_231_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_232_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_233_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_234_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_235_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_236_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_237_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_238_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_239_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_240_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_241_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_242_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_243_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_244_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_245_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_246_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_247_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_248_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_249_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_250_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_251_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_252_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_253_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_254_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_255_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_256_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_257_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_258_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_259_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_260_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_261_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_262_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_263_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_264_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_265_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_266_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_267_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_268_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_269_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_270_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_271_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_272_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_273_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_274_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_275_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_276_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_277_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_278_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_279_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_280_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_281_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_282_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_283_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_284_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_285_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_286_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_287_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_288_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_289_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_290_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_291_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_292_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_293_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_294_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_295_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_296_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_297_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_298_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_299_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_300_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_301_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_302_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_303_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_304_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_305_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_306_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_307_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_308_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_309_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_310_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_311_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_312_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_313_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_314_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_315_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_316_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_317_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_318_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_319_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_320_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_321_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_322_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_323_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_324_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_325_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_326_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_327_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_328_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_329_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_330_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_331_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_332_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_333_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_334_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_335_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_336_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_337_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_338_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_339_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_340_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_341_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_342_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_343_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_344_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_345_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_346_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_347_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_348_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_349_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_350_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_351_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_352_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_353_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_354_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_355_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_356_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_357_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_358_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_359_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_360_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_361_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_362_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_363_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_364_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_365_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_366_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_367_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_368_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_369_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_370_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_371_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_372_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_373_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_374_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_375_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_376_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_377_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_378_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_379_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_380_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_381_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_382_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_383_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_384_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_385_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_386_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_387_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_388_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_389_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_390_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_391_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_392_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_393_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_394_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_395_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_396_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_397_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_398_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_399_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_400_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_401_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_402_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_403_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_404_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_405_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_406_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_407_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_408_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_409_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_410_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_411_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_412_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_413_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_414_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_415_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_416_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_417_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_418_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_419_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_420_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_421_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_422_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_423_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_424_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_425_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_426_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_427_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_428_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_429_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_430_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_431_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_432_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_433_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_434_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_435_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_436_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_437_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_438_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_439_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_440_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_441_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_442_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_443_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_444_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_445_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_446_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_447_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_448_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_449_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_450_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_451_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_452_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_453_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_454_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_455_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_456_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_457_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_458_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_459_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_460_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_461_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_462_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_463_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_464_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_465_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_466_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_467_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_468_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_469_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_470_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_471_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_472_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_473_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_474_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_475_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_476_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_477_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_478_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_479_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_480_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_481_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_482_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_483_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_484_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_485_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_486_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_487_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_488_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_489_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_490_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_491_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_492_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_493_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_494_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_495_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_496_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_497_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_498_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_499_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_500_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_501_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_502_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_503_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_504_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_505_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_506_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_507_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_508_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_509_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_510_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_511_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_512_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_513_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_514_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_515_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_516_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_517_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_518_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_519_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_520_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_521_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_522_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_523_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_524_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_525_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_526_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_527_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_528_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_529_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_530_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_531_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_532_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_533_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_534_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_535_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_536_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_537_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_538_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_539_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_540_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_541_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_542_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_543_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_544_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_545_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_546_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_547_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_548_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_549_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_550_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_551_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_552_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_553_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_554_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_555_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_556_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_557_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_558_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_559_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_560_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_561_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_562_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_563_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_564_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_565_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_566_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_567_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_568_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_569_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_570_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_571_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_572_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_573_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_574_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_575_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_576_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_577_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_578_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_579_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_580_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_581_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_582_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_583_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_584_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_585_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_586_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_587_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_588_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_589_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_590_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_591_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_592_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_593_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_594_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_595_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_596_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_597_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_598_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_599_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_600_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_601_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_602_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_603_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_604_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_605_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_606_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_607_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_608_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_609_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_610_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_611_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_612_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_613_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_614_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_615_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_616_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_617_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_618_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_619_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_620_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_621_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_622_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_623_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_624_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_625_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_626_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_627_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_628_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_629_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_630_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_631_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_632_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_633_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_634_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_635_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_636_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_637_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_638_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_639_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_640_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_641_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_642_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_643_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_644_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_645_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_646_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_647_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_648_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_649_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_650_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_651_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_652_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_653_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_654_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_655_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_656_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_657_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_658_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_659_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_660_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_661_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_662_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_663_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_664_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_665_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_666_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_667_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_668_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_669_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_670_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_671_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_672_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_673_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_674_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_675_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_676_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_677_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_678_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_679_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_680_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_681_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_682_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_683_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_684_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_685_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_686_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_687_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_688_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_689_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_690_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_691_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_692_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_693_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_694_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_695_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_696_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_697_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_698_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_699_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_700_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_701_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_702_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_703_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_704_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_705_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_706_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_707_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_708_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_709_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_710_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_711_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_712_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_713_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_714_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_715_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_716_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_717_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_718_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_719_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_720_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_721_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_722_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_723_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_724_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_725_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_726_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_727_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_728_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_729_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_730_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_731_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_732_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_733_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_734_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_735_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_736_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_737_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_738_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_739_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_740_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_741_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_742_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_743_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_744_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_745_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_746_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_747_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_748_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_749_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_750_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_751_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_752_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_753_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_754_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_755_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_756_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_757_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_758_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_759_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_760_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_761_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_762_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_763_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_764_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_765_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_766_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_767_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_768_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_769_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_770_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_771_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell` components.

`TableSortLabel` 컴포넌트는 테이블 헤더 셀 콘텐츠의 래퍼입니다. 또한 `TableCell` 컴포넌트와 동일한 props를 받습니다.

GRAVITY_TRANSLATION_BLOCK_772_END

The `TableSortLabel` component is a wrapper for the content of a table header cell. It also accepts the same props as the `TableCell`