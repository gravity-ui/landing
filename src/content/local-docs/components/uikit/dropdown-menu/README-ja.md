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

メニューのトグルを設定するには、`renderSwitcher` プロパティを使用します。これは、Reactコンポーネントを返す任意の関数（TypeScriptの用語では `(props: SwitcherProps) => React.ReactNode`）です。詳細は以下の [`SwitcherProps`](#switcherprops) を参照してください。デフォルトでは、メニューのトグルは楕円アイコン（**⋯**）を持つボタンです。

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
| `data`                     | メニューから呼び出されるアクションに提供されるペイロード。(コンテキストメニューに便利です。)                                                                |                       `any`                        |               |
| `icon`                     | デフォルトの `switcher` のアイコン。                                                                     |                 `React.ReactNode`                  | 省略記号アイコン |
| `size`                     | デフォルトの `switcher` とメニューの両方に適用されます。                                                               |            `'s' \| 'm' \| 'l' \| 'xl'`             |     `'m'`     |
| `disabled`                 | このプロパティを `true` に設定すると、`switcher` ボタンが無効になり、メニューが開かなくなります。                                                              |                     `boolean`                      |               |
| `renderSwitcher`           | メニューのトグルコントロールのレンダリング関数。                                                                   |                 `React.ReactNode`                  |               |
| `switcherWrapperClassName` | `switcher` の親コンポーネントの `className` プロパティの値。                                                               |                      `string`                      |               |
| `defaultSwitcherProps`     | デフォルトの `switcher` プロパティ。                                                                   |                   `ButtonProps`                    |               |
| `defaultSwitcherClassName` | デフォルトの `switcher` の `className` プロパティの値。                                                               |                      `string`                      |               |
| `menuProps`                | デフォルトのドロップダウンメニューポップアッププロパティをオーバーライドします。                                                                   |                    `MenuProps`                     |               |
| `popupProps`               | デフォルトのポップアッププロパティをオーバーライドします。                                                                   |                    `PopupProps`                    |               |
| `open`                     | ドロップダウンメニューの表示を切り替えます。                                                                   |                     `boolean`                      |               |
| `onOpenToggle`             | メニューが開閉されたときに呼び出されます。                                                                   |                    `() => void`                    |               |
| `onSwitcherClick`          | `switcher` がクリックされたときに呼び出されます。                                                                   |       `React.MouseEventHandler<HTMLElement>`       |               |
| `hideOnScroll`             | 親要素がスクロールされたときにメニューを非表示にするかどうかを指定します。                                                                 |                     `boolean`                      |    `true`     |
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

This type describes an individual item within a submenu.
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
### DropdownMenuLabel

This type describes a label within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenuLabelProps

This type describes the props for a `DropdownMenuLabel`.
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenuGroup

This type describes a group of items within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenuGroupProps

This type describes the props for a `DropdownMenuGroup`.
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenuShortcut

This type describes a shortcut for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenuShortcutProps

This type describes the props for a `DropdownMenuShortcut`.
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenuPortal

This type describes a portal for a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenuPortalProps

This type describes the props for a `DropdownMenuPortal`.
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenuRoot

This type describes the root of a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenuRootProps

This type describes the props for a `DropdownMenuRoot`.
GRAVITY_TRANSLATION_BLOCK_29_END
### DropdownMenu

A dropdown menu is a list of actions or options that appears when a user clicks or hovers over a trigger element.
GRAVITY_TRANSLATION_BLOCK_30_END
### DropdownMenuProps

Props for the `DropdownMenu` component.

| Prop Name | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu. |
| `open` | `boolean` | `false` | Whether the dropdown menu is open. |
| `onOpenChange` | `(open: boolean) => void` | - | Callback fired when the open state changes. |
| `modal` | `boolean` | `false` | Whether the dropdown menu is modal. |
| `dir` | `'ltr' | 'rtl'` | - | The text direction of the dropdown menu. |
| `closeOnEscapeKeyDown` | `boolean` | `true` | Whether to close the dropdown menu when the escape key is pressed. |
| `closeOnOutsideClick` | `boolean` | `true` | Whether to close the dropdown menu when the user clicks outside of it. |
| `onClose` | `() => void` | - | Callback fired when the dropdown menu is closed. |
| `onOpen` | `() => void` | - | Callback fired when the dropdown menu is opened. |
| `placement` | `'top' | 'bottom' | 'left' | 'right'` | `'bottom'` | The placement of the dropdown menu relative to the trigger. |
| `offset` | `number` | `0` | The offset of the dropdown menu from the trigger. |
| `arrowOffset` | `number` | `0` | The offset of the dropdown arrow from the trigger. |
| `arrowPadding` | `number` | `0` | The padding of the dropdown arrow. |
| `collisionBoundary` | `HTMLElement | null` | `null` | The boundary element for collision detection. |
| `collisionPadding` | `number` | `0` | The padding for collision detection. |
| `middlewares` | `Array<Middleware>` | - | An array of middlewares to customize the positioning of the dropdown menu. |
| `container` | `HTMLElement | null` | `null` | The container element for the dropdown menu portal. |
| `portal` | `boolean` | `false` | Whether to portal the dropdown menu. |
| `portalContainer` | `HTMLElement | null` | `null` | The container element for the dropdown menu portal. |
| `id` | `string` | - | The ID of the dropdown menu. |
| `className` | `string` | - | The CSS class name for the dropdown menu. |
| `style` | `React.CSSProperties` | - | The inline styles for the dropdown menu. |
| `onContextMenu` | `(e: React.MouseEvent) => void` | - | Callback fired when the context menu is triggered. |
| `onPointerDown` | `(e: React.PointerEvent) => void` | - | Callback fired when the pointer is pressed down. |
| `onPointerUp` | `(e: React.PointerEvent) => void` | - | Callback fired when the pointer is released. |
| `onPointerMove` | `(e: React.PointerEvent) => void` | - | Callback fired when the pointer is moved. |
| `onPointerLeave` | `(e: React.PointerEvent) => void` | - | Callback fired when the pointer leaves the element. |
| `onPointerEnter` | `(e: React.PointerEvent) => void` | - | Callback fired when the pointer enters the element. |
| `onPointerCancel` | `(e: React.PointerEvent) => void` | - | Callback fired when the pointer event is canceled. |
| `onKeyDown` | `(e: React.KeyboardEvent) => void` | - | Callback fired when a key is pressed down. |
| `onKeyUp` | `(e: React.KeyboardEvent) => void` | - | Callback fired when a key is released. |
| `onFocus` | `(e: React.FocusEvent) => void` | - | Callback fired when the element receives focus. |
| `onBlur` | `(e: React.FocusEvent) => void` | - | Callback fired when the element loses focus. |
| `onMouseOver` | `(e: React.MouseEvent) => void` | - | Callback fired when the mouse pointer is over the element. |
| `onMouseOut` | `(e: React.MouseEvent) => void` | - | Callback fired when the mouse pointer is out of the element. |
| `onMouseDown` | `(e: React.MouseEvent) => void` | - | Callback fired when the mouse button is pressed down. |
| `onMouseUp` | `(e: React.MouseEvent) => void` | - | Callback fired when the mouse button is released. |
| `onClick` | `(e: React.MouseEvent) => void` | - | Callback fired when the element is clicked. |
| `onDoubleClick` | `(e: React.MouseEvent) => void` | - | Callback fired when the element is double-clicked. |
| `onTouchCancel` | `(e: React.TouchEvent) => void` | - | Callback fired when a touch event is canceled. |
| `onTouchEnd` | `(e: React.TouchEvent) => void` | - | Callback fired when a touch event ends. |
| `onTouchMove` | `(e: React.TouchEvent) => void` | - | Callback fired when a touch event moves. |
| `onTouchStart` | `(e: React.TouchEvent) => void` | - | Callback fired when a touch event starts. |
| `onWheel` | `(e: React.WheelEvent) => void` | - | Callback fired when the mouse wheel is scrolled. |
| `onDrag` | `(e: React.DragEvent) => void` | - | Callback fired when an element is being dragged. |
| `onDragEnd` | `(e: React.DragEvent) => void` | - | Callback fired when an element finishes being dragged. |
| `onDragEnter` | `(e: React.DragEvent) => void` | - | Callback fired when a dragged element enters a valid drop target. |
| `onDragExit` | `(e: React.DragEvent) => void` | - | Callback fired when a dragged element leaves a valid drop target. |
| `onDragLeave` | `(e: React.DragEvent) => void` | - | Callback fired when a dragged element leaves a valid drop target. |
| `onDragOver` | `(e: React.DragEvent) => void` | - | Callback fired when a dragged element is over a valid drop target. |
| `onDragStart` | `(e: React.DragEvent) => void` | - | Callback fired when a dragged element starts being dragged. |
| `onDrop` | `(e: React.DragEvent) => void` | - | Callback fired when a dragged element is dropped on a valid drop target. |
| `onScroll` | `(e: React.UIEvent) => void` | - | Callback fired when an element's scroll position changes. |
| `onScrollEnd` | `() => void` | - | Callback fired when scrolling ends. |
| `onScrollStart` | `() => void` | - | Callback fired when scrolling starts. |
| `onScrollFrame` | `(progress: number) => void` | - | Callback fired on each scroll frame. |
| `onScrollProgress` | `(progress: number) => void` | - | Callback fired when scroll progress changes. |
| `onScrollTop` | `() => void` | - | Callback fired when the element is scrolled to the top. |
| `onScrollBottom` | `() => void` | - | Callback fired when the element is scrolled to the bottom. |
| `onScrollLeft` | `() => void` | - | Callback fired when the element is scrolled to the left. |
| `onScrollRight` | `() => void` | - | Callback fired when the element is scrolled to the right. |
| `onScrollLeftEnd` | `() => void` | - | Callback fired when scrolling to the left ends. |
| `onScrollRightEnd` | `() => void` | - | Callback fired when scrolling to the right ends. |
| `onScrollTopEnd` | `() => void` | - | Callback fired when scrolling to the top ends. |
| `onScrollBottomEnd` | `() => void` | - | Callback fired when scrolling to the bottom ends. |
| `onScrollLeftStart` | `() => void` | - | Callback fired when scrolling to the left starts. |
| `onScrollRightStart` | `() => void` | - | Callback fired when scrolling to the right starts. |
| `onScrollTopStart` | `() => void` | - | Callback fired when scrolling to the top starts. |
| `onScrollBottomStart` | `() => void` | - | Callback fired when scrolling to the bottom starts. |
| `onScrollLeftFrame` | `(progress: number) => void` | - | Callback fired on each scroll left frame. |
| `onScrollRightFrame` | `(progress: number) => void` | - | Callback fired on each scroll right frame. |
| `onScrollTopFrame` | `(progress: number) => void` | - | Callback fired on each scroll top frame. |
| `onScrollBottomFrame` | `(progress: number) => void` | - | Callback fired on each scroll bottom frame. |
| `onScrollLeftProgress` | `(progress: number) => void` | - | Callback fired when scroll left progress changes. |
| `onScrollRightProgress` | `(progress: number) => void` | - | Callback fired when scroll right progress changes. |
| `onScrollTopProgress` | `(progress: number) => void` | - | Callback fired when scroll top progress changes. |
| `onScrollBottomProgress` | `(progress: number) => void` | - | Callback fired when scroll bottom progress changes. |
| `onScrollLeftToTop` | `() => void` | - | Callback fired when scrolling left to top. |
| `onScrollLeftToBottom` | `() => void` | - | Callback fired when scrolling left to bottom. |
| `onScrollRightToTop` | `() => void` | - | Callback fired when scrolling right to top. |
| `onScrollRightToBottom` | `() => void` | - | Callback fired when scrolling right to bottom. |
| `onScrollTopToLeft` | `() => void` | - | Callback fired when scrolling top to left. |
| `onScrollTopToRight` | `() => void` | - | Callback fired when scrolling top to right. |
| `onScrollBottomToLeft` | `() => void` | - | Callback fired when scrolling bottom to left. |
| `onScrollBottomToRight` | `() => void` | - | Callback fired when scrolling bottom to right. |
| `onScrollLeftToTopEnd` | `() => void` | - | Callback fired when scrolling left to top ends. |
| `onScrollLeftToBottomEnd` | `() => void` | - | Callback fired when scrolling left to bottom ends. |
| `onScrollRightToTopEnd` | `() => void` | - | Callback fired when scrolling right to top ends. |
| `onScrollRightToBottomEnd` | `() => void` | - | Callback fired when scrolling right to bottom ends. |
| `onScrollTopToLeftEnd` | `() => void` | - | Callback fired when scrolling top to left ends. |
| `onScrollTopToRightEnd` | `() => void` | - | Callback fired when scrolling top to right ends. |
| `onScrollBottomToLeftEnd` | `() => void` | - | Callback fired when scrolling bottom to left ends. |
| `onScrollBottomToRightEnd` | `() => void` | - | Callback fired when scrolling bottom to right ends. |
| `onScrollLeftToTopStart` | `() => void` | - | Callback fired when scrolling left to top starts. |
| `onScrollLeftToBottomStart` | `() => void` | - | Callback fired when scrolling left to bottom starts. |
| `onScrollRightToTopStart` | `() => void` | - | Callback fired when scrolling right to top starts. |
| `onScrollRightToBottomStart` | `() => void` | - | Callback fired when scrolling right to bottom starts. |
| `onScrollTopToLeftStart` | `() => void` | - | Callback fired when scrolling top to left starts. |
| `onScrollTopToRightStart` | `() => void` | - | Callback fired when scrolling top to right starts. |
| `onScrollBottomToLeftStart` | `() => void` | - | Callback fired when scrolling bottom to left starts. |
| `onScrollBottomToRightStart` | `() => void` | - | Callback fired when scrolling bottom to right starts. |
| `onScrollLeftToTopFrame` | `(progress: number) => void` | - | Callback fired on each scroll left to top frame. |
| `onScrollLeftToBottomFrame` | `(progress: number) => void` | - | Callback fired on each scroll left to bottom frame. |
| `onScrollRightToTopFrame` | `(progress: number) => void` | - | Callback fired on each scroll right to top frame. |
| `onScrollRightToBottomFrame` | `(progress: number) => void` | - | Callback fired on each scroll right to bottom frame. |
| `onScrollTopToLeftFrame` | `(progress: number) => void` | - | Callback fired on each scroll top to left frame. |
| `onScrollTopToRightFrame` | `(progress: number) => void` | - | Callback fired on each scroll top to right frame. |
| `onScrollBottomToLeftFrame` | `(progress: number) => void` | - | Callback fired on each scroll bottom to left frame. |
| `onScrollBottomToRightFrame` | `(progress: number) => void` | - | Callback fired on each scroll bottom to right frame. |
| `onScrollLeftToTopProgress` | `(progress: number) => void` | - | Callback fired when scroll left to top progress changes. |
| `onScrollLeftToBottomProgress` | `(progress: number) => void` | - | Callback fired when scroll left to bottom progress changes. |
| `onScrollRightToTopProgress` | `(progress: number) => void` | - | Callback fired when scroll right to top progress changes. |
| `onScrollRightToBottomProgress` | `(progress: number) => void` | - | Callback fired when scroll right to bottom progress changes. |
| `onScrollTopToLeftProgress` | `(progress: number) => void` | - | Callback fired when scroll top to left progress changes. |
| `onScrollTopToRightProgress` | `(progress: number) => void` | - | Callback fired when scroll top to right progress changes. |
| `onScrollBottomToLeftProgress` | `(progress: number) => void` | - | Callback fired when scroll bottom to left progress changes. |
| `onScrollBottomToRightProgress` | `(progress: number) => void` | - | Callback fired when scroll bottom to right progress changes. |
GRAVITY_TRANSLATION_BLOCK_31_END
### DropdownMenuSection

A section within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_32_END
### DropdownMenuSectionProps

Props for the `DropdownMenuSection` component.

| Prop Name | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu section. |
| `label` | `string` | - | The label for the dropdown menu section. |
| `id` | `string` | - | The ID of the dropdown menu section. |
| `className` | `string` | - | The CSS class name for the dropdown menu section. |
| `style` | `React.CSSProperties` | - | The inline styles for the dropdown menu section. |
GRAVITY_TRANSLATION_BLOCK_33_END
### DropdownMenuSeparator

A separator within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_34_END
### DropdownMenuSeparatorProps

Props for the `DropdownMenuSeparator` component.

| Prop Name | Type | Default | Description |
|---|---|---|---|
| `id` | `string` | - | The ID of the dropdown menu separator. |
| `className` | `string` | - | The CSS class name for the dropdown menu separator. |
| `style` | `React.CSSProperties` | - | The inline styles for the dropdown menu separator. |
GRAVITY_TRANSLATION_BLOCK_35_END
### DropdownMenuSubmenu

A submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_36_END
### DropdownMenuSubmenuProps

Props for the `DropdownMenuSubmenu` component.

| Prop Name | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the submenu. |
| `open` | `boolean` | `false` | Whether the submenu is open. |
| `onOpenChange` | `(open: boolean) => void` | - | Callback fired when the open state changes. |
| `disabled` | `boolean` | `false` | Whether the submenu is disabled. |
| `trigger` | `React.ReactNode` | - | The trigger element for the submenu. |
| `content` | `React.ReactNode` | - | The content of the submenu. |
| `id` | `string` | - | The ID of the submenu. |
| `className` | `string` | - | The CSS class name for the submenu. |
| `style` | `React.CSSProperties` | - | The inline styles for the submenu. |
GRAVITY_TRANSLATION_BLOCK_37_END
### DropdownMenuSubmenuItem

An individual item within a submenu.
GRAVITY_TRANSLATION_BLOCK_38_END
### DropdownMenuSubmenuItemProps

Props for the `DropdownMenuSubmenuItem` component.

| Prop Name | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the submenu item. |
| `disabled` | `boolean` | `false` | Whether the submenu item is disabled. |
| `id` | `string` | - | The ID of the submenu item. |
| `className` | `string` | - | The CSS class name for the submenu item. |
| `style` | `React.CSSProperties` | - | The inline styles for the submenu item. |
GRAVITY_TRANSLATION_BLOCK_39_END
### DropdownMenuTrigger

The trigger element for a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_40_END
### DropdownMenuTriggerProps

Props for the `DropdownMenuTrigger` component.

| Prop Name | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the trigger element. |
| `id` | `string` | - | The ID of the trigger element. |
| `className` | `string` | - | The CSS class name for the trigger element. |
| `style` | `React.CSSProperties` | - | The inline styles for the trigger element. |
GRAVITY_TRANSLATION_BLOCK_41_END
### DropdownMenuContent

The content of a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_42_END
### DropdownMenuContentProps

Props for the `DropdownMenuContent` component.

| Prop Name | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu. |
| `id` | `string` | - | The ID of the dropdown menu content. |
| `className` | `string` | - | The CSS class name for the dropdown menu content. |
| `style` | `React.CSSProperties` | - | The inline styles for the dropdown menu content. |
GRAVITY_TRANSLATION_BLOCK_43_END
### DropdownMenuCheckboxItem

A checkbox item within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_44_END
### DropdownMenuCheckboxItemProps

Props for the `DropdownMenuCheckboxItem` component.

| Prop Name | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the checkbox item. |
| `checked` | `boolean` | `false` | Whether the checkbox is checked. |
| `onCheckedChange` | `(checked: boolean) => void` | - | Callback fired when the checked state changes. |
| `disabled` | `boolean` | `false` | Whether the checkbox item is disabled. |
| `id` | `string` | - | The ID of the checkbox item. |
| `className` | `string` | - | The CSS class name for the checkbox item. |
| `style` | `React.CSSProperties` | - | The inline styles for the checkbox item. |
GRAVITY_TRANSLATION_BLOCK_45_END
### DropdownMenuRadioItem

A radio item within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_46_END
### DropdownMenuRadioItemProps

Props for the `DropdownMenuRadioItem` component.

| Prop Name | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the radio item. |
| `checked` | `boolean` | `false` | Whether the radio item is checked. |
| `onCheckedChange` | `(checked: boolean) => void` | - | Callback fired when the checked state changes. |
| `disabled` | `boolean` | `false` | Whether the radio item is disabled. |
| `id` | `string` | - | The ID of the radio item. |
| `className` | `string` | - | The CSS class name for the radio item. |
| `style` | `React.CSSProperties` | - | The inline styles for the radio item. |
GRAVITY_TRANSLATION_BLOCK_47_END
### DropdownMenuLabel

A label within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_48_END
### DropdownMenuLabelProps

Props for the `DropdownMenuLabel` component.

| Prop Name | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the label. |
| `id` | `string` | - | The ID of the label. |
| `className` | `string` | - | The CSS class name for the label. |
| `style` | `React.CSSProperties` | - | The inline styles for the label. |
GRAVITY_TRANSLATION_BLOCK_49_END
### DropdownMenuGroup

A group of items within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_50_END
### DropdownMenuGroupProps

Props for the `DropdownMenuGroup` component.

| Prop Name | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the group. |
| `id` | `string` | - | The ID of the group. |
| `className` | `string` | - | The CSS class name for the group. |
| `style` | `React.CSSProperties` | - | The inline styles for the group. |
GRAVITY_TRANSLATION_BLOCK_51_END
### DropdownMenuShortcut

A shortcut for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_52_END
### DropdownMenuShortcutProps

Props for the `DropdownMenuShortcut` component.

| Prop Name | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the shortcut. |
| `id` | `string` | - | The ID of the shortcut. |
| `className` | `string` | - | The CSS class name for the shortcut. |
| `style` | `React.CSSProperties` | - | The inline styles for the shortcut. |
GRAVITY_TRANSLATION_BLOCK_53_END
### DropdownMenuPortal

A portal for a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_54_END
### DropdownMenuPortalProps

Props for the `DropdownMenuPortal` component.

| Prop Name | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the portal. |
| `container` | `HTMLElement | null` | `null` | The container element for the portal. |
| `id` | `string` | - | The ID of the portal. |
| `className` | `string` | - | The CSS class name for the portal. |
| `style` | `React.CSSProperties` | - | The inline styles for the portal. |
GRAVITY_TRANSLATION_BLOCK_55_END
### DropdownMenuRoot

The root of a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_56_END
### DropdownMenuRootProps

Props for the `DropdownMenuRoot` component.

| Prop Name | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu. |
| `open` | `boolean` | `false` | Whether the dropdown menu is open. |
| `onOpenChange` | `(open: boolean) => void` | - | Callback fired when the open state changes. |
| `modal` | `boolean` | `false` | Whether the dropdown menu is modal. |
| `dir` | `'ltr' | 'rtl'` | - | The text direction of the dropdown menu. |
| `closeOnEscapeKeyDown` | `boolean` | `true` | Whether to close the dropdown menu when the escape key is pressed. |
| `closeOnOutsideClick` | `boolean` | `true` | Whether to close the dropdown menu when the user clicks outside of it. |
| `onClose` | `() => void` | - | Callback fired when the dropdown menu is closed. |
| `onOpen` | `() => void` | - | Callback fired when the dropdown menu is opened. |
| `placement` | `'top' | 'bottom' | 'left' | 'right'` | `'bottom'` | The placement of the dropdown menu relative to the trigger. |
| `offset` | `number` | `0` | The offset of the dropdown menu from the trigger. |
| `arrowOffset` | `number` | `0` | The offset of the dropdown arrow from the trigger. |
| `arrowPadding` | `number` | `0` | The padding of the dropdown arrow. |
| `collisionBoundary` | `HTMLElement | null` | `null` | The boundary element for collision detection. |
| `collisionPadding` | `number` | `0` | The padding for collision detection. |
| `middlewares` | `Array<Middleware>` | - | An array of middlewares to customize the positioning of the dropdown menu. |
| `container` | `HTMLElement | null` | `null` | The container element for the dropdown menu portal. |
| `portal` | `boolean` | `false` | Whether to portal the dropdown menu. |
| `portalContainer` | `HTMLElement | null` | `null` | The container element for the dropdown menu portal. |
| `id` | `string` | - | The ID of the dropdown menu. |
| `className` | `string` | - | The CSS class name for the dropdown menu. |
| `style` | `React.CSSProperties` | - | The inline styles for the dropdown menu. |
GRAVITY_TRANSLATION_BLOCK_57_END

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