ドロップダウンメニューコンポーネントは、アイテムのグループ化、サブメニュー、およびカスタマイズ可能なトグルを提供します。ドロップダウンメニューアイテムは `items` プロパティで設定されます。デフォルトでは、メニューのトグルは楕円アイコン（**⋯**）を持つボタンですが、これは `renderSwitcher` プロパティで上書きできます。

```tsx
import {DropdownMenu} from '@gravity-ui/uikit/legacy';
```

GRAVITY_TRANSLATION_BLOCK_0_END

GRAVITY_TRANSLATION_BLOCK_1_END

## グループ化されたアイテム

`DropdownMenu` のアイテムは、`items` 配列内にネストされたメニューアイテムの配列を導入することで、グループ化し、他のメニューアイテムから視覚的に分離できます。

GRAVITY_TRANSLATION_BLOCK_2_END

GRAVITY_TRANSLATION_BLOCK_3_END

## サブメニュー

個々のメニューアイテムの `items` プロパティは、そのようなアイテムにネストされたサブアイテムを追加します。

サブメニューを持つメニューアイテムには、追加のスタイリングを可能にするために、以下の追加クラス名が付与されます。

- `.g-dropdown-menu-legacy__menu-item_with-submenu`: 複数のネストされたアイテムを持つアイテムの場合。
- `.g-dropdown-menu-legacy__menu-item_active-parent`: サブメニューが現在開いているアイテムの場合。

GRAVITY_TRANSLATION_BLOCK_4_END

GRAVITY_TRANSLATION_BLOCK_5_END

## カスタムメニューのトグル

メニューのトグルを設定するには、`renderSwitcher` プロパティを使用します。これは、Reactコンポーネントを返す任意の関数（TypeScriptの用語では `(props: SwitcherProps) => React.ReactNode`）にすることができます。詳細は以下の [`SwitcherProps`](#switcherprops) を参照してください。デフォルトでは、メニューのトグルは楕円アイコン（**⋯**）を持つボタンです。

GRAVITY_TRANSLATION_BLOCK_6_END

GRAVITY_TRANSLATION_BLOCK_7_END

上記の例は、カスタムメニューのトグルのアイデアを示すために簡略化されています。実際のアプリケーションでは、クリック可能なメニューのトグルは、ボタンのように、キーボードやその他の支援技術でアクセス可能なコンポーネントであることが一般的に推奨されます。

## カスタムアイコン

`iconStart` または `iconEnd` プロパティを使用して、`DropdownMenu` アイテムにカスタムアイコンを追加できます。デフォルトでは、`DropdownMenu` アイテムにはアイコンがありません。

`DropdownMenu` の `renderSwitcher` プロパティを使用して、メニューのトグルのアイコンを変更できます。デフォルトでは、メニューのトグルは楕円アイコン（**⋯**）を持つボタンです。

GRAVITY_TRANSLATION_BLOCK_8_END

GRAVITY_TRANSLATION_BLOCK_9_END

## プロパティ

GRAVITY_TRANSLATION_BLOCK_10_END

| 名前                       | 説明                                                                                             |                        型                        |    デフォルト    |
| :------------------------- | :----------------------------------------------------------------------------------------------- | :------------------------------------------------: | :-----------: |
| `items`                    | アイテムの配列。ネストされたアイテムの配列は、視覚的に分離されたグループを表します。                                                               | `(DropdownMenuItem \| DropdownMenuItem[])[] \| []` |               |
| `data`                     | メニューから呼び出されるアクションに提供されるペイロード。(コンテキストメニューに便利です。)                                                               |                       `any`                        |               |
| `icon`                     | デフォルトの `switcher` のアイコン。                                                                   |                 `React.ReactNode`                  | 省略記号アイコン |
| `size`                     | デフォルトの `switcher` とメニューの両方に適用されます。                                                               |            `'s' \| 'm' \| 'l' \| 'xl'`             |     `'m'`     |
| `disabled`                 | このプロパティを `true` に設定すると、`switcher` ボタンが無効になり、メニューが開かなくなります。                                                              |                     `boolean`                      |               |
| `renderSwitcher`           | メニューのトグルコントロールのレンダリング関数。                                                               |                 `React.ReactNode`                  |               |
| `switcherWrapperClassName` | `switcher` の親コンポーネントの `className` プロパティの値。                                                              |                      `string`                      |               |
| `defaultSwitcherProps`     | デフォルトの `switcher` プロパティ。                                                                   |                   `ButtonProps`                    |               |
| `defaultSwitcherClassName` | デフォルトの `switcher` の `className` プロパティの値。                                                              |                      `string`                      |               |
| `menuProps`                | デフォルトのドロップダウンメニューポップアッププロパティをオーバーライドします。                                                               |                    `MenuProps`                     |               |
| `popupProps`               | デフォルトのポップアッププロパティをオーバーライドします。                                                               |                    `PopupProps`                    |               |
| `open`                     | ドロップダウンメニューの表示を切り替えます。                                                                   |                     `boolean`                      |               |
| `onOpenToggle`             | メニューが開閉されたときに呼び出されます。                                                                   |                    `() => void`                    |               |
| `onSwitcherClick`          | `switcher` がクリックされたときに呼び出されます。                                                                   |       `React.MouseEventHandler<HTMLElement>`       |               |
| `hideOnScroll`             | 親要素がスクロールされたときにメニューを非表示にするかどうかを指定します。                                                               |                     `boolean`                      |    `true`     |
| `children`                 | メニューポップアップ内のカスタムコンテンツ。                                                                   |                 `React.ReactNode`                  |               |

### DropdownMenuItem

この型は、個々のドロップダウンメニュー項目を表します。
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This type describes a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenuProps

This type describes the props for a `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenuSection

This type describes a section within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenuSectionProps

This type describes the props for a `DropdownMenuSection`.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenuSeparator

This type describes a separator within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenuSeparatorProps

This type describes the props for a `DropdownMenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenuSubmenu

This type describes a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenuSubmenuProps

This type describes the props for a `DropdownMenuSubmenu`.
GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenuSubmenuItem

This type describes an individual submenu item.
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenuTrigger

This type describes the trigger for a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenuTriggerProps

This type describes the props for a `DropdownMenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenuContent

This type describes the content of a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenuContentProps

This type describes the props for a `DropdownMenuContent`.
GRAVITY_TRANSLATION_BLOCK_15_END
### DropdownMenuCheckboxItem

This type describes a checkbox item within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenuCheckboxItemProps

This type describes the props for a `DropdownMenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenuRadioItem

This type describes a radio item within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenuRadioItemProps

This type describes the props for a `DropdownMenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenuRadioGroup

This type describes a radio group within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenuRadioGroupProps

This type describes the props for a `DropdownMenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenuLabel

This type describes a label within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenuLabelProps

This type describes the props for a `DropdownMenuLabel`.
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenuShortcut

This type describes a shortcut within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenuShortcutProps

This type describes the props for a `DropdownMenuShortcut`.
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenuPortal

This type describes a portal within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenuPortalProps

This type describes the props for a `DropdownMenuPortal`.
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenuArrow

This type describes an arrow within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenuArrowProps

This type describes the props for a `DropdownMenuArrow`.
GRAVITY_TRANSLATION_BLOCK_29_END
### DropdownMenuScrollArea

This type describes a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_30_END
### DropdownMenuScrollAreaProps

This type describes the props for a `DropdownMenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_31_END
### DropdownMenuViewport

This type describes the viewport of a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_32_END
### DropdownMenuViewportProps

This type describes the props for a `DropdownMenuViewport`.
GRAVITY_TRANSLATION_BLOCK_33_END
### DropdownMenuRoot

This type describes the root of a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_34_END
### DropdownMenuRootProps

This type describes the props for a `DropdownMenuRoot`.
GRAVITY_TRANSLATION_BLOCK_35_END
### DropdownMenu

A dropdown menu is a UI component that allows users to select one or more options from a list.
GRAVITY_TRANSLATION_BLOCK_36_END
### DropdownMenuProps

Props for the `DropdownMenu` component.

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu. |
| `open` | `boolean` | `false` | Whether the dropdown menu is open. |
| `onOpenChange` | `(open: boolean) => void` | - | Callback fired when the open state changes. |
| `modal` | `boolean` | `false` | Whether the dropdown menu is modal. |
GRAVITY_TRANSLATION_BLOCK_37_END
### DropdownMenuItem

A dropdown menu item is an individual selectable option within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_38_END
### DropdownMenuItemProps

Props for the `DropdownMenuItem` component.

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu item. |
| `disabled` | `boolean` | `false` | Whether the dropdown menu item is disabled. |
| `onSelect` | `(event: Event) => void` | - | Callback fired when the dropdown menu item is selected. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be a `Fragment` and the child will be rendered in its place. |
GRAVITY_TRANSLATION_BLOCK_39_END
### DropdownMenuTrigger

A dropdown menu trigger is the element that opens the dropdown menu when clicked.
GRAVITY_TRANSLATION_BLOCK_40_END
### DropdownMenuTriggerProps

Props for the `DropdownMenuTrigger` component.

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu trigger. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be a `Fragment` and the child will be rendered in its place. |
GRAVITY_TRANSLATION_BLOCK_41_END
### DropdownMenuContent

The dropdown menu content is the container for all the dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_42_END
### DropdownMenuContentProps

Props for the `DropdownMenuContent` component.

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu content. |
| `side` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'bottom'` | The side of the trigger to which the dropdown menu content should be aligned. |
| `align` | `'start' \| 'center' \| 'end'` | `'center'` | The alignment of the dropdown menu content with respect to the trigger. |
| `sideOffset` | `number` | `0` | The offset along the side of the trigger. |
| `alignOffset` | `number` | `0` | The offset along the alignment axis. |
| `avoidCollisions` | `boolean` | `true` | Whether to avoid collisions with the viewport edges. |
| `collisionBoundary` | `Element \| null` | `null` | The element to use as a collision boundary. |
| `collisionPadding` | `number \| { top: number, right: number, bottom: number, left: number }` | `0` | The padding to use when checking for collisions. |
| `arrowOffset` | `number` | `0` | The offset of the arrow from the edge of the content. |
| `sticky` | `'normal' \| 'always'` | `'normal'` | Whether the dropdown menu content should be sticky. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the dropdown menu content when detached from the trigger. |
| `onPlaced` | `(placement: Placement) => void` | - | Callback fired when the dropdown menu content is placed. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be a `Fragment` and the child will be rendered in its place. |
GRAVITY_TRANSLATION_BLOCK_43_END
### DropdownMenuSeparator

A dropdown menu separator is a visual divider between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_44_END
### DropdownMenuSeparatorProps

Props for the `DropdownMenuSeparator` component.

| Prop | Type | Default | Description |
|---|---|---|---|
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be a `Fragment` and the child will be rendered in its place. |
GRAVITY_TRANSLATION_BLOCK_45_END
### DropdownMenuLabel

A dropdown menu label is a non-selectable text label within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_46_END
### DropdownMenuLabelProps

Props for the `DropdownMenuLabel` component.

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu label. |
| `inset` | `boolean` | `false` | Whether the dropdown menu label should be inset. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be a `Fragment` and the child will be rendered in its place. |
GRAVITY_TRANSLATION_BLOCK_47_END
### DropdownMenuCheckboxItem

A dropdown menu checkbox item is a selectable option with a checkbox within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_48_END
### DropdownMenuCheckboxItemProps

Props for the `DropdownMenuCheckboxItem` component.

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu checkbox item. |
| `checked` | `boolean` | - | Whether the checkbox is checked. |
| `onCheckedChange` | `(checked: boolean) => void` | - | Callback fired when the checked state changes. |
| `disabled` | `boolean` | `false` | Whether the dropdown menu checkbox item is disabled. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be a `Fragment` and the child will be rendered in its place. |
GRAVITY_TRANSLATION_BLOCK_49_END
### DropdownMenuRadioItem

A dropdown menu radio item is a selectable option with a radio button within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_50_END
### DropdownMenuRadioItemProps

Props for the `DropdownMenuRadioItem` component.

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu radio item. |
| `value` | `string` | - | The value of the radio button. |
| `disabled` | `boolean` | `false` | Whether the dropdown menu radio item is disabled. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be a `Fragment` and the child will be rendered in its place. |
GRAVITY_TRANSLATION_BLOCK_51_END
### DropdownMenuRadioGroup

A dropdown menu radio group is a group of radio items within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_52_END
### DropdownMenuRadioGroupProps

Props for the `DropdownMenuRadioGroup` component.

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu radio group. |
| `value` | `string` | - | The currently selected radio button value. |
| `onValueChange` | `(value: string) => void` | - | Callback fired when the selected radio button value changes. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be a `Fragment` and the child will be rendered in its place. |
GRAVITY_TRANSLATION_BLOCK_53_END
### DropdownMenuSubmenu

A dropdown menu submenu is a nested dropdown menu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_54_END
### DropdownMenuSubmenuProps

Props for the `DropdownMenuSubmenu` component.

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu submenu. |
| `open` | `boolean` | `false` | Whether the submenu is open. |
| `onOpenChange` | `(open: boolean) => void` | - | Callback fired when the open state changes. |
| `closeDelay` | `number` | `100` | The delay in milliseconds before closing the submenu. |
| `openDelay` | `number` | `0` | The delay in milliseconds before opening the submenu. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be a `Fragment` and the child will be rendered in its place. |
GRAVITY_TRANSLATION_BLOCK_55_END
### DropdownMenuSubmenuItem

A dropdown menu submenu item is an individual selectable option within a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_56_END
### DropdownMenuSubmenuItemProps

Props for the `DropdownMenuSubmenuItem` component.

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu submenu item. |
| `disabled` | `boolean` | `false` | Whether the dropdown menu submenu item is disabled. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be a `Fragment` and the child will be rendered in its place. |
GRAVITY_TRANSLATION_BLOCK_57_END
### DropdownMenuShortcut

A dropdown menu shortcut is a visual representation of a keyboard shortcut within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_58_END
### DropdownMenuShortcutProps

Props for the `DropdownMenuShortcut` component.

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu shortcut. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be a `Fragment` and the child will be rendered in its place. |
GRAVITY_TRANSLATION_BLOCK_59_END
### DropdownMenuPortal

A dropdown menu portal is a container for the dropdown menu content that is rendered in a separate DOM node.
GRAVITY_TRANSLATION_BLOCK_60_END
### DropdownMenuPortalProps

Props for the `DropdownMenuPortal` component.

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu portal. |
| `forceMount` | `boolean` | `false` | Whether to force the portal to be mounted. |
| `container` | `HTMLElement` | `document.body` | The container element to render the portal in. |
GRAVITY_TRANSLATION_BLOCK_61_END
### DropdownMenuArrow

A dropdown menu arrow is a visual indicator of the dropdown menu's position relative to the trigger.
GRAVITY_TRANSLATION_BLOCK_62_END
### DropdownMenuArrowProps

Props for the `DropdownMenuArrow` component.

| Prop | Type | Default | Description |
|---|---|---|---|
| `offset` | `number` | `0` | The offset of the arrow from the edge of the content. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be a `Fragment` and the child will be rendered in its place. |
GRAVITY_TRANSLATION_BLOCK_63_END
### DropdownMenuScrollArea

A dropdown menu scroll area is a scrollable container for the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_64_END
### DropdownMenuScrollAreaProps

Props for the `DropdownMenuScrollArea` component.

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu scroll area. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be a `Fragment` and the child will be rendered in its place. |
GRAVITY_TRANSLATION_BLOCK_65_END
### DropdownMenuViewport

A dropdown menu viewport is the visible area of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_66_END
### DropdownMenuViewportProps

Props for the `DropdownMenuViewport` component.

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu viewport. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be a `Fragment` and the child will be rendered in its place. |
GRAVITY_TRANSLATION_BLOCK_67_END
### DropdownMenuRoot

The dropdown menu root is the main container for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_68_END
### DropdownMenuRootProps

Props for the `DropdownMenuRoot` component.

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu root. |
| `open` | `boolean` | `false` | Whether the dropdown menu is open. |
| `onOpenChange` | `(open: boolean) => void` | - | Callback fired when the open state changes. |
| `modal` | `boolean` | `false` | Whether the dropdown menu is modal. |
GRAVITY_TRANSLATION_BLOCK_69_END
### Example Usage

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
  DropdownMenuRadioGroup,
  DropdownMenuLabel,
  DropdownMenuSubmenu,
  DropdownMenuSubmenuItem,
  DropdownMenuShortcut,
  DropdownMenuPortal,
  DropdownMenuArrow,
  DropdownMenuScrollArea,
  DropdownMenuViewport,
  DropdownMenuRoot,
} from '@radix-ui/react-dropdown-menu';

function DropdownMenuDemo() {
  return (
    <DropdownMenuRoot>
      <DropdownMenuTrigger asChild>
        <button className="IconButton" aria-label="Customise settings">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
          </svg>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuPortal>
        <DropdownMenuContent className="DropdownMenuContent" sideOffset={5}>
          <DropdownMenuArrow className="DropdownMenuArrow" />
          <DropdownMenuLabel inset>
            <div className="Text">Personal data</div>
          </DropdownMenuLabel>
          <DropdownMenuItem className="DropdownMenuItem">
            New Tab <DropdownMenuShortcut>⌘ N</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem className="DropdownMenuItem">
            New Window <DropdownMenuShortcut>⇧ ⌘ N</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem className="DropdownMenuItem" disabled>
            New Incognito Window <DropdownMenuShortcut>⇧ ⌘ N</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSubmenu>
            <DropdownMenuSubmenuItem className="DropdownMenuSubmenuItem">
              More Tools
              <div className="RightSlot">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6.00002 5.00002L10.00002 8.00002L6.00002 11.00002"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </DropdownMenuSubmenuItem>
            <DropdownMenuPortal>
              <DropdownMenuContent className="DropdownMenuContent" sideOffset={20}>
                <DropdownMenuItem className="DropdownMenuItem">
                  Save Page As… <DropdownMenuShortcut>⌘ S</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem className="DropdownMenuItem">
                  Create Shortcut…
                </DropdownMenuItem>
                <DropdownMenuItem className="DropdownMenuItem">
                  Name Window…
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel inset>
                  <div className="Text">More tools</div>
                </DropdownMenuLabel>
                <DropdownMenuItem className="DropdownMenuItem">
                  Save Video As…
                </DropdownMenuItem>
                <DropdownMenuItem className="DropdownMenuItem">
                  Inspect
                </DropdownMenuItem>
                <DropdownMenuItem className="DropdownMenuItem">
                  DevTools
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenuPortal>
          </DropdownMenuSubmenu>
          <DropdownMenuSeparator />
          <DropdownMenuCheckboxItem className="DropdownMenuCheckboxItem" checked>
            <div className="Text">Enable auto-updates</div>
            <div className="RightSlot">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12.75 4L6.25 10.5L3.25 7.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </DropdownMenuCheckboxItem>
          <DropdownMenuRadioGroup className="DropdownMenuRadioGroup" value="ben" onValueChange={(value) => console.log(value)}>
            <DropdownMenuLabel inset>
              <div className="Text">Switch with...</div>
            </DropdownMenuLabel>
            <DropdownMenuRadioItem className="DropdownMenuRadioItem" value="pedro">
              <div className="Text">Pedro Duarte</div>
              <div className="RightSlot">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12.75 4L6.25 10.5L3.25 7.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem className="DropdownMenuRadioItem" value="ben">
              <div className="Text">Ben Cook</div>
              <div className="RightSlot">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12.75 4L6.25 10.5L3.25 7.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
          <DropdownMenuSeparator />
          <DropdownMenuScrollArea className="DropdownMenuScrollArea">
            <DropdownMenuViewport className="DropdownMenuViewport">
              <DropdownMenuItem className="DropdownMenuItem">
                Item 1
              </DropdownMenuItem>
              <DropdownMenuItem className="DropdownMenuItem">
                Item 2
              </DropdownMenuItem>
              <DropdownMenuItem className="DropdownMenuItem">
                Item 3
              </DropdownMenuItem>
              <DropdownMenuItem className="DropdownMenuItem">
                Item 4
              </DropdownMenuItem>
              <DropdownMenuItem className="DropdownMenuItem">
                Item 5
              </DropdownMenuItem>
              <DropdownMenuItem className="DropdownMenuItem">
                Item 6
              </DropdownMenuItem>
              <DropdownMenuItem className="DropdownMenuItem">
                Item 7
              </DropdownMenuItem>
              <DropdownMenuItem className="DropdownMenuItem">
                Item 8
              </DropdownMenuItem>
              <DropdownMenuItem className="DropdownMenuItem">
                Item 9
              </DropdownMenuItem>
              <DropdownMenuItem className="DropdownMenuItem">
                Item 10
              </DropdownMenuItem>
            </DropdownMenuViewport>
          </DropdownMenuScrollArea>
        </DropdownMenuContent>
      </DropdownMenuPortal>
    </DropdownMenuRoot>
  );
}

export default DropdownMenuDemo;
GRAVITY_TRANSLATION_BLOCK_70_END

| 名前         | 説明                                                                                                                            |                      タイプ                      | デフォルト |
| :----------- | :------------------------------------------------------------------------------------------------------------------------------ | :--------------------------------------------: | :-----: |
| `text`       | メニュー項目の内容。                                                                                                            |               `React.ReactNode`                |         |
| `action`     | メニュー項目クリックハンドラ。親のドロップダウンメニューコンポーネント（`event`と`data`の両方）からパラメータを受け取ります。              | `(event: React.MouseEvent, data: any) => void` |         |
| `iconStart`  | アイテムコンテンツの前のメニューアイコン。                                                                                        |               `React.ReactNode`                |         |
| `iconEnd`    | アイテムコンテンツの後のメニューアイコン。サブメニューがある場合は無視されます。                                                      |               `React.ReactNode`                |         |
| `hidden`     | アイテムが非表示かどうかを決定します。                                                                                          |                   `boolean`                    |         |
| `disabled`   | アイテムが無効かどうかを決定します。                                                                                            |                   `boolean`                    |         |
| `href`       | このプロパティを持つメニュー項目は、指定された場所へのリンクになります。                                                          |                    `string`                    |         |
| `target`     | `<a>` タグの `target` 属性と同じです。                                                                                          |                    `string`                    |         |
| `rel`        | `<a>` タグの `rel` 属性と同じです。                                                                                             |                    `string`                    |         |
| `extraProps` | 追加のメニュー項目プロパティ。                                                                                                  |                    `object`                    |         |
| `title`      | ツールチップテキスト。                                                                                                          |                    `string`                    |         |
| `className`  | `class` HTML属性の値。                                                                                                          |                    `string`                    |         |
| `items`      | サブメニュー項目。                                                                                                              |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |         |
| `popupProps` | サブメニューポップアッププロパティ。                                                                                            |                    `string`                    |         |
| `path`       | ルートから現在の項目までのインデックスのパス。                                                                                  |                   `number[]`                   |         |
| `closeMenu`  | カスタム `closeMenu` コールバック。メインメニューを閉じる代わりに呼び出すことができ、メインメニューより前のサブメニューを閉じるために使用できます。 |                  `() => void`                  |         |

### SwitcherProps

| 名前        | 説明                                                              |     型     |
| :---------- | :---------------------------------------------------------------- | :----------: |
| `onClick`   | スイッチャーがクリックされたときに呼び出されます。                               | `() => void` |
| `onKeyDown` | スイッチャーにフォーカスがあり、アクションキーが押されたときに呼び出されます。 | `() => void` |