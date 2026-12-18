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
| `data`                     | メニューから呼び出されるアクションに提供されるペイロード。(コンテキストメニューに便利です。)                                                                   |                       `any`                        |               |
| `icon`                     | デフォルトの `switcher` のアイコン。                                                                   |                 `React.ReactNode`                  | 省略記号アイコン |
| `size`                     | デフォルトの `switcher` とメニューの両方に適用されます。                                                               |            `'s' \| 'm' \| 'l' \| 'xl'`             |     `'m'`     |
| `disabled`                 | このプロパティを `true` に設定すると、`switcher` ボタンが無効になり、メニューが開かなくなります。                                                               |                     `boolean`                      |               |
| `renderSwitcher`           | メニューのトグルコントロールのレンダリング関数。                                                                   |                 `React.ReactNode`                  |               |
| `switcherWrapperClassName` | `switcher` の親コンポーネントの `className` プロパティの値。                                                               |                      `string`                      |               |
| `defaultSwitcherProps`     | デフォルトの `switcher` プロパティ。                                                                   |                   `ButtonProps`                    |               |
| `defaultSwitcherClassName` | デフォルトの `switcher` の `className` プロパティの値。                                                               |                      `string`                      |               |
| `menuProps`                | デフォルトのドロップダウンメニューポップアッププロパティをオーバーライドします。                                                                   |                    `MenuProps`                     |               |
| `popupProps`               | デフォルトのポップアッププロパティをオーバーライドします。                                                                   |                    `PopupProps`                    |               |
| `open`                     | ドロップダウンメニューの表示を切り替えます。                                                                   |                     `boolean`                      |               |
| `onOpenToggle`             | メニューが開閉されたときに呼び出されます。                                                                   |                    `() => void`                    |               |
| `onSwitcherClick`          | `switcher` がクリックされたときに呼び出されます。                                                                   |       `React.MouseEventHandler<HTMLElement>`       |               |
| `hideOnScroll`             | 親要素がスクロールされたときにメニューを非表示にするかどうかを指定します。                                                                   |                     `boolean`                      |    `true`     |
| `children`                 | メニューポップアップ内のカスタムコンテンツ。                                                                   |                 `React.ReactNode`                  |               |

### DropdownMenuItem

この型は、個々のドロップダウンメニュー項目を表します。
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This type describes a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenuProps

Props for the `DropdownMenu` component.
GRAVITY_TRANSLATION_BLOCK_3_END
### `DropdownMenu`

A dropdown menu component.

```jsx
<DropdownMenu
  items={[
    { label: 'Item 1', onClick: () => console.log('Item 1 clicked') },
    { label: 'Item 2', onClick: () => console.log('Item 2 clicked') },
  ]}
/>
```
GRAVITY_TRANSLATION_BLOCK_4_END
### `DropdownMenuItem`

A component for individual dropdown menu items.

```jsx
<DropdownMenuItem
  label="My Item"
  onClick={() => console.log('Clicked!')}
/>
```
GRAVITY_TRANSLATION_BLOCK_5_END
### `DropdownMenuSeparator`

A separator for dropdown menu items.

```jsx
<DropdownMenuSeparator />
```
GRAVITY_TRANSLATION_BLOCK_6_END
### `DropdownMenuTrigger`

A component for the dropdown menu trigger.

```jsx
<DropdownMenuTrigger>
  <Button>Open Menu</Button>
</DropdownMenuTrigger>
```
GRAVITY_TRANSLATION_BLOCK_7_END
### `DropdownMenuContent`

A component for the dropdown menu content.

```jsx
<DropdownMenuContent>
  <DropdownMenuItem label="Item 1" onClick={() => {}} />
  <DropdownMenuItem label="Item 2" onClick={() => {}} />
</DropdownMenuContent>
```
GRAVITY_TRANSLATION_BLOCK_8_END
### `DropdownMenuLabel`

A component for a label within the dropdown menu.

```jsx
<DropdownMenuLabel>Menu Section</DropdownMenuLabel>
```
GRAVITY_TRANSLATION_BLOCK_9_END
### `DropdownMenuCheckboxItem`

A component for a checkbox item within the dropdown menu.

```jsx
<DropdownMenuCheckboxItem checked={true} onCheckedChange={() => {}}>
  Option A
</DropdownMenuCheckboxItem>
```
GRAVITY_TRANSLATION_BLOCK_10_END
### `DropdownMenuRadioItem`

A component for a radio item within the dropdown menu.

```jsx
<DropdownMenuRadioItem value="option1">
  Option 1
</DropdownMenuRadioItem>
```
GRAVITY_TRANSLATION_BLOCK_11_END
### `DropdownMenuRadioGroup`

A component for a group of radio items within the dropdown menu.

```jsx
<DropdownMenuRadioGroup value="option1">
  <DropdownMenuRadioItem value="option1">Option 1</DropdownMenuRadioItem>
  <DropdownMenuRadioItem value="option2">Option 2</DropdownMenuRadioItem>
</DropdownMenuRadioGroup>
```
GRAVITY_TRANSLATION_BLOCK_12_END
### `DropdownMenuSub`

A component for a sub-menu within the dropdown menu.

```jsx
<DropdownMenuSub>
  <DropdownMenuSubTrigger>More Options</DropdownMenuSubTrigger>
  <DropdownMenuSubContent>
    <DropdownMenuItem label="Sub Item 1" onClick={() => {}} />
  </DropdownMenuSubContent>
</DropdownMenuSub>
```
GRAVITY_TRANSLATION_BLOCK_13_END
### `DropdownMenuSubTrigger`

A component for the trigger of a sub-menu.

```jsx
<DropdownMenuSubTrigger>Sub Menu Trigger</DropdownMenuSubTrigger>
```
GRAVITY_TRANSLATION_BLOCK_14_END
### `DropdownMenuSubContent`

A component for the content of a sub-menu.

```jsx
<DropdownMenuSubContent>
  <DropdownMenuItem label="Sub Item 1" onClick={() => {}} />
</DropdownMenuSubContent>
```
GRAVITY_TRANSLATION_BLOCK_15_END
### `DropdownMenuShortcut`

A component for displaying keyboard shortcuts.

```jsx
<DropdownMenuShortcut>⌘N</DropdownMenuShortcut>
```
GRAVITY_TRANSLATION_BLOCK_16_END
### `DropdownMenuGroup`

A component for grouping menu items.

```jsx
<DropdownMenuGroup>
  <DropdownMenuItem label="Item 1" onClick={() => {}} />
  <DropdownMenuItem label="Item 2" onClick={() => {}} />
</DropdownMenuGroup>
```
GRAVITY_TRANSLATION_BLOCK_17_END
### `DropdownMenuPortal`

A component for rendering the dropdown menu in a portal.

```jsx
<DropdownMenuPortal>
  <DropdownMenuContent>
    <DropdownMenuItem label="Item 1" onClick={() => {}} />
  </DropdownMenuContent>
</DropdownMenuPortal>
```
GRAVITY_TRANSLATION_BLOCK_18_END
### `DropdownMenuArrow`

A component for the arrow of the dropdown menu.

```jsx
<DropdownMenuArrow />
```
GRAVITY_TRANSLATION_BLOCK_19_END
### `DropdownMenuSeparatorProps`

Props for the `DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_20_END
### `DropdownMenuTriggerProps`

Props for the `DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_21_END
### `DropdownMenuContentProps`

Props for the `DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_22_END
### `DropdownMenuLabelProps`

Props for the `DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_23_END
### `DropdownMenuCheckboxItemProps`

Props for the `DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_24_END
### `DropdownMenuRadioItemProps`

Props for the `DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_25_END
### `DropdownMenuRadioGroupProps`

Props for the `DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_26_END
### `DropdownMenuSubProps`

Props for the `DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_27_END
### `DropdownMenuSubTriggerProps`

Props for the `DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_28_END
### `DropdownMenuSubContentProps`

Props for the `DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_29_END
### `DropdownMenuShortcutProps`

Props for the `DropdownMenuShortcut` component.
GRAVITY_TRANSLATION_BLOCK_30_END
### `DropdownMenuGroupProps`

Props for the `DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_31_END
### `DropdownMenuPortalProps`

Props for the `DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_32_END
### `DropdownMenuArrowProps`

Props for the `DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_33_END
### `DropdownMenuProps`

Props for the `DropdownMenu` component.

| Property | Type | Description | Default |
|---|---|---|---|
| `items` | `Array<{ label: string; onClick: () => void; disabled?: boolean; children?: React.ReactNode; }>` | An array of items to display in the dropdown menu. Each item can have a `label`, an `onClick` handler, an optional `disabled` state, and optional `children` for custom rendering. | `[]` |
| `align` | `'start' | 'center' | 'end'` | The alignment of the dropdown menu relative to the trigger. | `'start'` |
| `side` | `'top' | 'right' | 'bottom' | 'left'` | The side of the trigger where the dropdown menu should appear. | `'bottom'` |
| `sideOffset` | `number` | The offset from the side of the trigger. | `0` |
| `alignOffset` | `number` | The offset from the alignment of the trigger. | `0` |
| `arrowOffset` | `number` | The offset of the arrow from the edge of the dropdown menu. | `0` |
| `collisionBoundary` | `Element | null` | The element to use as a boundary for collision detection. | `null` |
| `collisionPadding` | `number | { top: number; right: number; bottom: number; left: number; }` | The padding to use for collision detection. | `0` |
| `open` | `boolean` | Controls whether the dropdown menu is open. | `undefined` |
| `onOpenChange` | `(open: boolean) => void` | Callback fired when the open state changes. | `undefined` |
| `modal` | `boolean` | Whether the dropdown menu should be modal. | `false` |
| `dir` | `'ltr' | 'rtl'` | The text direction for the dropdown menu. | `undefined` |
| `defaultOpen` | `boolean` | The initial open state of the dropdown menu. | `undefined` |
| `disableClosingOnScroll` | `boolean` | Whether to disable closing the dropdown menu when scrolling. | `false` |
| `onCloseAutoFocus` | `(event: Event) => void` | Callback fired when the dropdown menu closes and focus is restored. | `undefined` |
| `onEscapeKeyDown` | `(event: KeyboardEvent) => void` | Callback fired when the escape key is pressed. | `undefined` |
| `onPointerDownOutside` | `(event: PointerEvent) => void` | Callback fired when a pointer event occurs outside the dropdown menu. | `undefined` |
| `onFocusOutside` | `(event: FocusEvent) => void` | Callback fired when focus moves outside the dropdown menu. | `undefined` |
| `onInteractOutside` | `(event: InteractOutsideEvent) => void` | Callback fired when an interaction occurs outside the dropdown menu. | `undefined` |
| `onOpenAutoFocus` | `(event: Event) => void` | Callback fired when the dropdown menu opens and focus is set. | `undefined` |
| `id` | `string` | The ID of the dropdown menu. | `undefined` |
| `className` | `string` | The CSS class name for the dropdown menu. | `undefined` |
| `style` | `React.CSSProperties` | The inline styles for the dropdown menu. | `undefined` |
| `children` | `React.ReactNode` | The content of the dropdown menu. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_34_END
### `DropdownMenuItemProps`

Props for the `DropdownMenuItem` component.

| Property | Type | Description | Default |
|---|---|---|---|
| `label` | `string` | The text label for the menu item. | `''` |
| `onClick` | `() => void` | The callback function to execute when the item is clicked. | `() => {}` |
| `disabled` | `boolean` | Whether the menu item is disabled. | `false` |
| `children` | `React.ReactNode` | Custom content for the menu item. If provided, `label` will be ignored. | `undefined` |
| `className` | `string` | The CSS class name for the menu item. | `undefined` |
| `style` | `React.CSSProperties` | The inline styles for the menu item. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_35_END
### `DropdownMenuSeparatorProps`

Props for the `DropdownMenuSeparator` component.

| Property | Type | Description | Default |
|---|---|---|---|
| `className` | `string` | The CSS class name for the separator. | `undefined` |
| `style` | `React.CSSProperties` | The inline styles for the separator. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_36_END
### `DropdownMenuTriggerProps`

Props for the `DropdownMenuTrigger` component.

| Property | Type | Description | Default |
|---|---|---|---|
| `children` | `React.ReactNode` | The content of the trigger. This is typically a button or other interactive element. | `undefined` |
| `asChild` | `boolean` | If `true`, the trigger will be rendered as a child of the provided element, maintaining the element's props. | `false` |
| `className` | `string` | The CSS class name for the trigger. | `undefined` |
| `style` | `React.CSSProperties` | The inline styles for the trigger. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_37_END
### `DropdownMenuContentProps`

Props for the `DropdownMenuContent` component.

| Property | Type | Description | Default |
|---|---|---|---|
| `className` | `string` | The CSS class name for the content. | `undefined` |
| `style` | `React.CSSProperties` | The inline styles for the content. | `undefined` |
| `sideOffset` | `number` | The offset from the side of the trigger. | `0` |
| `alignOffset` | `number` | The offset from the alignment of the trigger. | `0` |
| `arrowOffset` | `number` | The offset of the arrow from the edge of the dropdown menu. | `0` |
| `collisionBoundary` | `Element | null` | The element to use as a boundary for collision detection. | `null` |
| `collisionPadding` | `number | { top: number; right: number; bottom: number; left: number; }` | The padding to use for collision detection. | `0` |
| `onCloseAutoFocus` | `(event: Event) => void` | Callback fired when the dropdown menu closes and focus is restored. | `undefined` |
| `onEscapeKeyDown` | `(event: KeyboardEvent) => void` | Callback fired when the escape key is pressed. | `undefined` |
| `onPointerDownOutside` | `(event: PointerEvent) => void` | Callback fired when a pointer event occurs outside the dropdown menu. | `undefined` |
| `onFocusOutside` | `(event: FocusEvent) => void` | Callback fired when focus moves outside the dropdown menu. | `undefined` |
| `onInteractOutside` | `(event: InteractOutsideEvent) => void` | Callback fired when an interaction occurs outside the dropdown menu. | `undefined` |
| `onOpenAutoFocus` | `(event: Event) => void` | Callback fired when the dropdown menu opens and focus is set. | `undefined` |
| `id` | `string` | The ID of the dropdown menu content. | `undefined` |
| `children` | `React.ReactNode` | The content of the dropdown menu. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_38_END
### `DropdownMenuLabelProps`

Props for the `DropdownMenuLabel` component.

| Property | Type | Description | Default |
|---|---|---|---|
| `className` | `string` | The CSS class name for the label. | `undefined` |
| `style` | `React.CSSProperties` | The inline styles for the label. | `undefined` |
| `children` | `React.ReactNode` | The content of the label. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_39_END
### `DropdownMenuCheckboxItemProps`

Props for the `DropdownMenuCheckboxItem` component.

| Property | Type | Description | Default |
|---|---|---|---|
| `checked` | `boolean` | Whether the checkbox is checked. | `false` |
| `onCheckedChange` | `(checked: boolean) => void` | Callback fired when the checked state changes. | `() => {}` |
| `disabled` | `boolean` | Whether the checkbox item is disabled. | `false` |
| `children` | `React.ReactNode` | The content of the checkbox item. | `undefined` |
| `className` | `string` | The CSS class name for the checkbox item. | `undefined` |
| `style` | `React.CSSProperties` | The inline styles for the checkbox item. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_40_END
### `DropdownMenuRadioItemProps`

Props for the `DropdownMenuRadioItem` component.

| Property | Type | Description | Default |
|---|---|---|---|
| `value` | `string` | The value of the radio button. | `''` |
| `disabled` | `boolean` | Whether the radio item is disabled. | `false` |
| `children` | `React.ReactNode` | The content of the radio item. | `undefined` |
| `className` | `string` | The CSS class name for the radio item. | `undefined` |
| `style` | `React.CSSProperties` | The inline styles for the radio item. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_41_END
### `DropdownMenuRadioGroupProps`

Props for the `DropdownMenuRadioGroup` component.

| Property | Type | Description | Default |
|---|---|---|---|
| `value` | `string` | The currently selected value in the radio group. | `''` |
| `onValueChange` | `(value: string) => void` | Callback fired when the selected value changes. | `() => {}` |
| `children` | `React.ReactNode` | The radio items within the group. | `undefined` |
| `className` | `string` | The CSS class name for the radio group. | `undefined` |
| `style` | `React.CSSProperties` | The inline styles for the radio group. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_42_END
### `DropdownMenuSubProps`

Props for the `DropdownMenuSub` component.

| Property | Type | Description | Default |
|---|---|---|---|
| `children` | `React.ReactNode` | The content of the sub-menu. | `undefined` |
| `open` | `boolean` | Controls whether the sub-menu is open. | `undefined` |
| `onOpenChange` | `(open: boolean) => void` | Callback fired when the open state changes. | `undefined` |
| `defaultOpen` | `boolean` | The initial open state of the sub-menu. | `undefined` |
| `dir` | `'ltr' | 'rtl'` | The text direction for the sub-menu. | `undefined` |
| `className` | `string` | The CSS class name for the sub-menu. | `undefined` |
| `style` | `React.CSSProperties` | The inline styles for the sub-menu. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_43_END
### `DropdownMenuSubTriggerProps`

Props for the `DropdownMenuSubTrigger` component.

| Property | Type | Description | Default |
|---|---|---|---|
| `children` | `React.ReactNode` | The content of the sub-menu trigger. | `undefined` |
| `asChild` | `boolean` | If `true`, the trigger will be rendered as a child of the provided element, maintaining the element's props. | `false` |
| `className` | `string` | The CSS class name for the sub-menu trigger. | `undefined` |
| `style` | `React.CSSProperties` | The inline styles for the sub-menu trigger. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_44_END
### `DropdownMenuSubContentProps`

Props for the `DropdownMenuSubContent` component.

| Property | Type | Description | Default |
|---|---|---|---|
| `className` | `string` | The CSS class name for the sub-menu content. | `undefined` |
| `style` | `React.CSSProperties` | The inline styles for the sub-menu content. | `undefined` |
| `sideOffset` | `number` | The offset from the side of the trigger. | `0` |
| `alignOffset` | `number` | The offset from the alignment of the trigger. | `0` |
| `arrowOffset` | `number` | The offset of the arrow from the edge of the sub-menu content. | `0` |
| `collisionBoundary` | `Element | null` | The element to use as a boundary for collision detection. | `null` |
| `collisionPadding` | `number | { top: number; right: number; bottom: number; left: number; }` | The padding to use for collision detection. | `0` |
| `onCloseAutoFocus` | `(event: Event) => void` | Callback fired when the sub-menu closes and focus is restored. | `undefined` |
| `onEscapeKeyDown` | `(event: KeyboardEvent) => void` | Callback fired when the escape key is pressed. | `undefined` |
| `onPointerDownOutside` | `(event: PointerEvent) => void` | Callback fired when a pointer event occurs outside the sub-menu content. | `undefined` |
| `onFocusOutside` | `(event: FocusEvent) => void` | Callback fired when focus moves outside the sub-menu content. | `undefined` |
| `onInteractOutside` | `(event: InteractOutsideEvent) => void` | Callback fired when an interaction occurs outside the sub-menu content. | `undefined` |
| `onOpenAutoFocus` | `(event: Event) => void` | Callback fired when the sub-menu opens and focus is set. | `undefined` |
| `id` | `string` | The ID of the sub-menu content. | `undefined` |
| `children` | `React.ReactNode` | The content of the sub-menu. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_45_END
### `DropdownMenuShortcutProps`

Props for the `DropdownMenuShortcut` component.

| Property | Type | Description | Default |
|---|---|---|---|
| `className` | `string` | The CSS class name for the shortcut. | `undefined` |
| `style` | `React.CSSProperties` | The inline styles for the shortcut. | `undefined` |
| `children` | `React.ReactNode` | The content of the shortcut (e.g., keyboard keys). | `undefined` |

GRAVITY_TRANSLATION_BLOCK_46_END
### `DropdownMenuGroupProps`

Props for the `DropdownMenuGroup` component.

| Property | Type | Description | Default |
|---|---|---|---|
| `className` | `string` | The CSS class name for the group. | `undefined` |
| `style` | `React.CSSProperties` | The inline styles for the group. | `undefined` |
| `children` | `React.ReactNode` | The menu items within the group. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_47_END
### `DropdownMenuPortalProps`

Props for the `DropdownMenuPortal` component.

| Property | Type | Description | Default |
|---|---|---|---|
| `children` | `React.ReactNode` | The content to be rendered in the portal. | `undefined` |
| `className` | `string` | The CSS class name for the portal. | `undefined` |
| `style` | `React.CSSProperties` | The inline styles for the portal. | `undefined` |
| `container` | `Element` | The DOM element to which the portal will be attached. | `document.body` |

GRAVITY_TRANSLATION_BLOCK_48_END
### `DropdownMenuArrowProps`

Props for the `DropdownMenuArrow` component.

| Property | Type | Description | Default |
|---|---|---|---|
| `className` | `string` | The CSS class name for the arrow. | `undefined` |
| `style` | `React.CSSProperties` | The inline styles for the arrow. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_49_END

| 名前         | 説明                                                                                                                                                           |                      型                      | デフォルト |
| :----------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :-----: |
| `text`       | メニュー項目の内容。                                                                                                                                           |               `React.ReactNode`                |         |
| `action`     | メニュー項目クリックハンドラ。親のドロップダウンメニューコンポーネント（`event` と `data` の両方）からのパラメータを受け取ります。                                                               | `(event: React.MouseEvent, data: any) => void` |         |
| `iconStart`  | アイテムコンテンツの前のメニューアイコン。                                                                                                                       |               `React.ReactNode`                |         |
| `iconEnd`    | アイテムコンテンツの後のメニューアイコン。サブメニューがある場合は無視されます。                                                                                                   |               `React.ReactNode`                |         |
| `hidden`     | アイテムが非表示かどうかを決定します。                                                                                                                             |                   `boolean`                    |         |
| `disabled`   | アイテムが無効かどうかを決定します。                                                                                                                               |                   `boolean`                    |         |
| `href`       | このプロパティを持つメニュー項目は、指定された場所へのリンクになります。                                                                                                           |                    `string`                    |         |
| `target`     | `<a>` タグの `target` 属性と同じです。                                                                                                                             |                    `string`                    |         |
| `rel`        | `<a>` タグの `rel` 属性と同じです。                                                                                                                               |                    `string`                    |         |
| `extraProps` | 追加のメニュー項目プロパティ。                                                                                                                                   |                    `object`                    |         |
| `title`      | ツールチップテキスト。                                                                                                                                           |                    `string`                    |         |
| `className`  | `class` HTML 属性の値。                                                                                                                                          |                    `string`                    |         |
| `items`      | サブメニュー項目。                                                                                                                                             |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |         |
| `popupProps` | サブメニューポップアッププロパティ。                                                                                                                             |                    `string`                    |         |
| `path`       | ルートから現在の項目までのインデックスのパス。                                                                                                                     |                   `number[]`                   |         |
| `closeMenu`  | カスタム `closeMenu` コールバック。メインメニューを閉じる代わりに呼び出すことができ、メインメニューより前のサブメニューを閉じるために使用できます。                                                               |                  `() => void`                  |         |

### SwitcherProps

| 名前        | 説明                                                               |     型     |
| :---------- | :----------------------------------------------------------------- | :----------: |
| `onClick`   | スイッチャーがクリックされたときに呼び出されます。                                 | `() => void` |
| `onKeyDown` | スイッチャーにフォーカスがあり、アクションキーが押されたときに呼び出されます。 | `() => void` |