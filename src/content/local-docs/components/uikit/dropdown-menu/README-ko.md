드롭다운 메뉴 컴포넌트는 항목 그룹화, 하위 메뉴 및 사용자 정의 가능한 토글을 제공합니다. 드롭다운 메뉴 항목은 `items` 속성으로 구성됩니다. 기본적으로 메뉴 토글은 타원형 아이콘(**⋯**)이 있는 버튼이며, `renderSwitcher` 속성으로 재정의할 수 있습니다.

```tsx
import {DropdownMenu} from '@gravity-ui/uikit/legacy';
```

GRAVITY_TRANSLATION_BLOCK_0_END

GRAVITY_TRANSLATION_BLOCK_1_END

## 그룹화된 항목

`DropdownMenu` 항목은 `items` 배열에 중첩된 메뉴 항목 배열을 도입하여 그룹화하고 다른 메뉴 항목과 시각적으로 분리할 수 있습니다.

GRAVITY_TRANSLATION_BLOCK_2_END

GRAVITY_TRANSLATION_BLOCK_3_END

## 하위 메뉴

개별 메뉴 항목의 `items` 속성은 해당 항목에 중첩된 하위 항목을 추가합니다.

하위 메뉴가 있는 메뉴 항목에는 추가 스타일링을 위해 다음과 같은 추가 클래스 이름이 지정됩니다.

- `.g-dropdown-menu-legacy__menu-item_with-submenu`: 두 개 이상의 중첩된 항목이 있는 항목의 경우.
- `.g-dropdown-menu-legacy__menu-item_active-parent`: 현재 하위 메뉴가 열려 있는 항목의 경우.

GRAVITY_TRANSLATION_BLOCK_4_END

GRAVITY_TRANSLATION_BLOCK_5_END

## 사용자 정의 메뉴 토글

메뉴 토글을 구성하려면 `renderSwitcher` 속성을 사용합니다. 이는 React 컴포넌트를 반환하는 모든 함수일 수 있습니다(TypeScript 용어로는 [`SwitcherProps`](#switcherprops) 아래 참조). 기본적으로 메뉴 토글은 타원형 아이콘(**⋯**)이 있는 버튼입니다.

GRAVITY_TRANSLATION_BLOCK_6_END

GRAVITY_TRANSLATION_BLOCK_7_END

위의 예시는 사용자 정의 가능한 메뉴 토글의 아이디어를 보여주기 위해 지나치게 단순화되었습니다. 실제 애플리케이션에서는 클릭 가능한 메뉴 토글이 키보드 및 버튼과 같은 기타 보조 기술로 접근 가능한 컴포넌트여야 합니다.

## 사용자 정의 아이콘

`iconStart` 또는 `iconEnd` 속성을 사용하여 `DropdownMenu` 항목에 사용자 정의 아이콘을 추가할 수 있습니다. 기본적으로 `DropdownMenu` 항목에는 아이콘이 없습니다.

`DropdownMenu`의 `renderSwitcher` 속성을 사용하여 메뉴 토글 아이콘을 변경할 수 있습니다. 기본적으로 메뉴 토글은 타원형 아이콘(**⋯**)이 있는 버튼입니다.

GRAVITY_TRANSLATION_BLOCK_8_END

GRAVITY_TRANSLATION_BLOCK_9_END

## 속성

GRAVITY_TRANSLATION_BLOCK_10_END

| 이름                       | 설명                                                                                               |                        타입                        |    기본값    |
| :------------------------- | :------------------------------------------------------------------------------------------------- | :------------------------------------------------: | :-----------: |
| `items`                    | 항목 배열. 중첩된 항목 배열은 시각적으로 구분된 그룹을 나타냅니다.                                     | `(DropdownMenuItem \| DropdownMenuItem[])[] \| []` |               |
| `data`                     | 메뉴에서 호출된 액션에 제공되는 페이로드입니다. (컨텍스트 메뉴에 유용할 수 있습니다.)                   |                       `any`                        |               |
| `icon`                     | 기본 `switcher`의 아이콘입니다.                                                                    |                 `React.ReactNode`                  | 줄임표 아이콘 |
| `size`                     | 기본 `switcher`와 메뉴 모두에 적용됩니다.                                                          |            `'s' \| 'm' \| 'l' \| 'xl'`             |     `'m'`     |
| `disabled`                 | 이 속성을 `true`로 설정하면 `switcher` 버튼이 비활성화되고 메뉴가 열리지 않습니다.                     |                     `boolean`                      |               |
| `renderSwitcher`           | 메뉴 토글 컨트롤을 위한 렌더링 함수입니다.                                                          |                 `React.ReactNode`                  |               |
| `switcherWrapperClassName` | `switcher`의 부모 컴포넌트의 `className` 속성에 대한 값입니다.                                      |                      `string`                      |               |
| `defaultSwitcherProps`     | 기본 `switcher` 속성입니다.                                                                        |                   `ButtonProps`                    |               |
| `defaultSwitcherClassName` | 기본 `switcher`의 `className` 속성에 대한 값입니다.                                                |                      `string`                      |               |
| `menuProps`                | 기본 드롭다운 메뉴 팝업 속성을 재정의합니다.                                                       |                    `MenuProps`                     |               |
| `popupProps`               | 기본 팝업 속성을 재정의합니다.                                                                     |                    `PopupProps`                    |               |
| `open`                     | 드롭다운 메뉴 표시를 토글합니다.                                                                   |                     `boolean`                      |               |
| `onOpenToggle`             | 메뉴가 열리거나 닫힐 때 호출됩니다.                                                                |                    `() => void`                    |               |
| `onSwitcherClick`          | `switcher`를 클릭할 때 호출됩니다.                                                                 |       `React.MouseEventHandler<HTMLElement>`       |               |
| `hideOnScroll`             | 부모 요소가 스크롤될 때 메뉴를 숨길지 여부를 지정합니다.                                            |                     `boolean`                      |    `true`     |
| `children`                 | 메뉴 팝업 내부의 사용자 정의 콘텐츠입니다.                                                         |                 `React.ReactNode`                  |               |

### DropdownMenuItem

이 타입은 개별 드롭다운 메뉴 항목을 설명합니다.
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This component renders a menu of `DropdownMenuItem` components.

It is a wrapper around the [React Aria `useMenu`](https://react-aria.com/docs/menu) hook.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | `null` | The content of the menu. This should be a list of `DropdownMenuItem` components. |
| `onAction` | `(key: Key) => void` | `null` | A callback function that is called when an item is activated. The `key` prop of the activated item is passed to the callback. |
| `selectionMode` | `'none' | 'single' | 'multiple'` | `'none'` | Controls how items can be selected. |
| `selectedKeys` | `Key | Set<Key>` | `null` | The currently selected keys. |
| `defaultSelectedKeys` | `Key | Set<Key>` | `null` | The initially selected keys. |
| `disallowEmptySelection` | `boolean` | `false` | Whether to disallow an empty selection. |
| `autoFocus` | `'first' | 'last' | 'container'` | `'first'` | Whether to automatically focus an item when the menu opens. |
| `shouldFocusWrap` | `boolean` | `false` | Whether focus should wrap around the menu. |
| `keyboardNavigation` | `boolean` | `true` | Whether keyboard navigation is enabled. |
| `onSelectionChange` | `(keys: Set<Key>) => void` | `null` | A callback function that is called when the selection changes. |
| `aria-label` | `string` | `null` | The aria-label for the menu. |
| `aria-labelledby` | `string` | `null` | The aria-labelledby for the menu. |
| `className` | `string` | `''` | The className for the menu. |
| `style` | `React.CSSProperties` | `{}` | The style for the menu. |
| `items` | `Iterable<T>` | `null` | An array of items to render in the menu. Each item should have a `key` and `label` property. |
| `renderItem` | `(item: T) => React.ReactElement` | `null` | A function that renders each item in the menu. |

#### Example

```jsx
import {Dropdown, DropdownTrigger, DropdownMenu, DropdownItem} from '@react-aria/ui';

function MyDropdown() {
  return (
    <Dropdown>
      <DropdownTrigger>
        <Button>Actions</Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Actions">
        <DropdownItem key="new">New</DropdownItem>
        <DropdownItem key="copy">Copy</DropdownItem>
        <DropdownItem key="edit">Edit</DropdownItem>
        <DropdownItem key="delete" color="danger">
          Delete
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownTrigger

This component is used to trigger the `DropdownMenu`. It should be a child of the `Dropdown` component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | `null` | The content of the trigger. This can be any valid React node. |
| `isOpen` | `boolean` | `null` | Whether the dropdown is open. If not provided, the dropdown will be controlled by the `Dropdown` component. |
| `onOpenChange` | `(isOpen: boolean) => void` | `null` | A callback function that is called when the dropdown is opened or closed. |

#### Example

```jsx
import {Dropdown, DropdownTrigger, DropdownMenu, DropdownItem} from '@react-aria/ui';

function MyDropdown() {
  return (
    <Dropdown>
      <DropdownTrigger>
        <Button>Actions</Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Actions">
        <DropdownItem key="new">New</DropdownItem>
        <DropdownItem key="copy">Copy</DropdownItem>
        <DropdownItem key="edit">Edit</DropdownItem>
        <DropdownItem key="delete" color="danger">
          Delete
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_3_END
### Dropdown

This component is a wrapper around the `DropdownTrigger` and `DropdownMenu` components. It provides context to its children and manages the open/closed state of the dropdown.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | `null` | The content of the dropdown. This should include a `DropdownTrigger` and a `DropdownMenu`. |
| `isOpen` | `boolean` | `null` | Whether the dropdown is open. If not provided, the dropdown will be controlled internally. |
| `onOpenChange` | `(isOpen: boolean) => void` | `null` | A callback function that is called when the dropdown is opened or closed. |
| `defaultOpen` | `boolean` | `false` | Whether the dropdown is open by default. |

#### Example

```jsx
import {Dropdown, DropdownTrigger, DropdownMenu, DropdownItem} from '@react-aria/ui';

function MyDropdown() {
  return (
    <Dropdown>
      <DropdownTrigger>
        <Button>Actions</Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Actions">
        <DropdownItem key="new">New</DropdownItem>
        <DropdownItem key="copy">Copy</DropdownItem>
        <DropdownItem key="edit">Edit</DropdownItem>
        <DropdownItem key="delete" color="danger">
          Delete
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownItem

This type describes individual dropdown menu items.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `key` | `Key` | `null` | A unique key for the item. |
| `children` | `React.ReactNode` | `null` | The content of the item. |
| `href` | `string` | `null` | If provided, the item will be rendered as a link. |
| `target` | `'_blank' | '_self' | '_parent' | '_top'` | `null` | The target attribute for the link. |
| `rel` | `string` | `null` | The rel attribute for the link. |
| `color` | `'default' | 'success' | 'warning' | 'danger'` | `'default'` | The color of the item. |
| `isDisabled` | `boolean` | `false` | Whether the item is disabled. |
| `onPress` | `(e: PressEvent) => void` | `null` | A callback function that is called when the item is pressed. |
| `className` | `string` | `''` | The className for the item. |
| `style` | `React.CSSProperties` | `{}` | The style for the item. |

#### Example

```jsx
import {Dropdown, DropdownTrigger, DropdownMenu, DropdownItem} from '@react-aria/ui';

function MyDropdown() {
  return (
    <Dropdown>
      <DropdownTrigger>
        <Button>Actions</Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Actions">
        <DropdownItem key="new">New</DropdownItem>
        <DropdownItem key="copy">Copy</DropdownItem>
        <DropdownItem key="edit">Edit</DropdownItem>
        <DropdownItem key="delete" color="danger">
          Delete
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_5_END

| 이름         | 설명                                                                                                                             |                      타입                      | 기본값 |
| :----------- | :------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :-----: |
| `text`       | 메뉴 항목 내용.                                                                                                                  |               `React.ReactNode`                |         |
| `action`     | 메뉴 항목 클릭 핸들러. 상위 드롭다운 메뉴 컴포넌트의 매개변수(`event` 및 `data`)를 받습니다.                                       | `(event: React.MouseEvent, data: any) => void` |         |
| `iconStart`  | 메뉴 항목 내용 앞에 오는 아이콘.                                                                                                  |               `React.ReactNode`                |         |
| `iconEnd`    | 메뉴 항목 내용 뒤에 오는 아이콘. 항목에 하위 메뉴가 있는 경우 무시됩니다.                                                           |               `React.ReactNode`                |         |
| `hidden`     | 항목이 숨겨져 있는지 여부를 결정합니다.                                                                                             |                   `boolean`                    |         |
| `disabled`   | 항목이 비활성화되어 있는지 여부를 결정합니다.                                                                                       |                   `boolean`                    |         |
| `href`       | 이 속성을 가진 메뉴 항목은 지정된 위치로 연결되는 링크가 됩니다.                                                                     |                    `string`                    |         |
| `target`     | `<a>` 태그의 `target` 속성과 동일합니다.                                                                                           |                    `string`                    |         |
| `rel`        | `<a>` 태그의 `rel` 속성과 동일합니다.                                                                                             |                    `string`                    |         |
| `extraProps` | 추가 메뉴 항목 속성.                                                                                                             |                    `object`                    |         |
| `title`      | 툴팁 텍스트.                                                                                                                     |                    `string`                    |         |
| `className`  | `class` HTML 속성 값.                                                                                                            |                    `string`                    |         |
| `items`      | 하위 메뉴 항목.                                                                                                                  |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |         |
| `popupProps` | 하위 메뉴 팝업 속성.                                                                                                             |                    `string`                    |         |
| `path`       | 루트에서 현재 항목까지의 인덱스 경로.                                                                                              |                   `number[]`                   |         |
| `closeMenu`  | 사용자 정의 `closeMenu` 콜백. 메인 메뉴를 닫는 대신 호출하여 메인 메뉴 이전의 하위 메뉴를 닫는 데 사용할 수 있습니다.                  |                  `() => void`                  |         |

### SwitcherProps

| 이름        | 설명                                                              |     타입     |
| :---------- | :---------------------------------------------------------------- | :----------: |
| `onClick`   | 스위처를 클릭했을 때 호출됩니다.                                   | `() => void` |
| `onKeyDown` | 스위처에 포커스가 있고 액션 키가 눌렸을 때 호출됩니다.               | `() => void` |