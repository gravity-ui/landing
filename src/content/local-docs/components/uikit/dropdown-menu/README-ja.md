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
| `items`                    | アイテムの配列。ネストされたアイテムの配列は、視覚的に分離されたグループを表します。                                                                   | `(DropdownMenuItem \| DropdownMenuItem[])[] \| []` |               |
| `data`                     | メニューから呼び出されるアクションに提供されるペイロード。(コンテキストメニューに便利です。)                                                               |                       `any`                        |               |
| `icon`                     | デフォルトの `switcher` のアイコン。                                                                       |                 `React.ReactNode`                  | 省略記号アイコン |
| `size`                     | デフォルトの `switcher` とメニューの両方に適用されます。                                                                   |            `'s' \| 'm' \| 'l' \| 'xl'`             |     `'m'`     |
| `disabled`                 | このプロパティを `true` に設定すると、`switcher` ボタンが無効になり、メニューが開かなくなります。                                                               |                     `boolean`                      |               |
| `renderSwitcher`           | メニューのトグルコントロールのレンダリング関数。                                                                   |                 `React.ReactNode`                  |               |
| `switcherWrapperClassName` | `switcher` の親コンポーネントの `className` プロパティの値。                                                               |                      `string`                      |               |
| `defaultSwitcherProps`     | デフォルトの `switcher` プロパティ。                                                                     |                   `ButtonProps`                    |               |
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
### DropdownMenuTrigger

This type describes the trigger for a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenuTriggerProps

This type describes the props for a `DropdownMenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenuContent

This type describes the content of a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenuContentProps

This type describes the props for a `DropdownMenuContent`.
GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenuCheckboxItem

This type describes a checkbox item within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenuCheckboxItemProps

This type describes the props for a `DropdownMenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenuRadioItem

This type describes a radio item within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenuRadioItemProps

This type describes the props for a `DropdownMenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_15_END
### DropdownMenuRadioGroup

This type describes a radio group within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenuRadioGroupProps

This type describes the props for a `DropdownMenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenuSub

This type describes a sub-menu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenuSubProps

This type describes the props for a `DropdownMenuSub`.
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenuSubTrigger

This type describes the trigger for a sub-menu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenuSubTriggerProps

This type describes the props for a `DropdownMenuSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenuSubContent

This type describes the content of a sub-menu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenuSubContentProps

This type describes the props for a `DropdownMenuSubContent`.
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenuLabel

This type describes a label within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenuLabelProps

This type describes the props for a `DropdownMenuLabel`.
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenuShortcut

This type describes a shortcut within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenuShortcutProps

This type describes the props for a `DropdownMenuShortcut`.
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenuPortal

This type describes a portal within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenuPortalProps

This type describes the props for a `DropdownMenuPortal`.
GRAVITY_TRANSLATION_BLOCK_29_END
### DropdownMenuArrow

This type describes an arrow within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_30_END
### DropdownMenuArrowProps

This type describes the props for a `DropdownMenuArrow`.
GRAVITY_TRANSLATION_BLOCK_31_END
### DropdownMenuScrollArea

This type describes a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_32_END
### DropdownMenuScrollAreaProps

This type describes the props for a `DropdownMenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_33_END
### DropdownMenuViewport

This type describes the viewport of a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_34_END
### DropdownMenuViewportProps

This type describes the props for a `DropdownMenuViewport`.
GRAVITY_TRANSLATION_BLOCK_35_END
### DropdownMenuGroup

This type describes a group of items within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_36_END
### DropdownMenuGroupProps

This type describes the props for a `DropdownMenuGroup`.
GRAVITY_TRANSLATION_BLOCK_37_END
### DropdownMenu

Dropdown menus display a list of actions or options in a contextual menu. They are often triggered by a button or link.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/registry/new-york/ui/dropdown-menu";

export function DropdownMenuDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>
          <User className="mr-2 h-4 w-4" />
          <span>Profile</span>
          <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem inset disabled>
          <KeyRound className="mr-2 h-4 w-4" />
          <span>API Keys</span>
          <DropdownMenuShortcut>⇧⌘A</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
          <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_38_END
### DropdownMenuCheckboxItem

Checkbox items allow users to select one or more options from a list.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
} from "@/registry/new-york/ui/dropdown-menu";

export function DropdownMenuCheckboxItemDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Options</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Appearance</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked>Dark Mode</DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>Music</DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>Notifications</DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_39_END
### DropdownMenuRadioItem

Radio items allow users to select a single option from a list.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/registry/new-york/ui/dropdown-menu";

export function DropdownMenuRadioItemDemo() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Alignment</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="center">Center</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_40_END
### DropdownMenuSub

Sub-menus allow for nested menus, providing more options without cluttering the main menu.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuItem,
} from "@/registry/new-york/ui/dropdown-menu";

export function DropdownMenuSubDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">More Tools</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger inset>
            <Plus className="mr-2 h-4 w-4" />
            <span>Invite user</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Email</DropdownMenuItem>
            <DropdownMenuItem>Message</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>More...</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem inset>
          <GanttChartSquare className="mr-2 h-4 w-4" />
          <span>Activity log</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <Keyboard className="mr-2 h-4 w-4" />
          <span>Keyboard shortcuts</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_41_END
### DropdownMenuPortal

The `DropdownMenuPortal` component renders the dropdown menu content in a separate React portal. This is useful for avoiding CSS stacking context issues and ensuring the menu is always visible.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
} from "@/registry/new-york/ui/dropdown-menu";

export function DropdownMenuPortalDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open portal menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuPortal>
        <DropdownMenuContent className="w-56">
          <DropdownMenuItem>Re-order item</DropdownMenuItem>
          <DropdownMenuItem>Delete item</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenuPortal>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_42_END
### DropdownMenuArrow

The `DropdownMenuArrow` component adds an arrow to the dropdown menu content, pointing towards the trigger.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuArrow,
} from "@/registry/new-york/ui/dropdown-menu";

export function DropdownMenuArrowDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu with arrow</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>Item 1</DropdownMenuItem>
        <DropdownMenuItem>Item 2</DropdownMenuItem>
        <DropdownMenuArrow />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_43_END
### DropdownMenuScrollArea

The `DropdownMenuScrollArea` component allows for scrollable content within the dropdown menu, useful for menus with many items.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
} from "@/registry/new-york/ui/dropdown-menu";

export function DropdownMenuScrollAreaDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Scrollable menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuScrollArea className="h-[200px]">
          <DropdownMenuItem>Item 1</DropdownMenuItem>
          <DropdownMenuItem>Item 2</DropdownMenuItem>
          <DropdownMenuItem>Item 3</DropdownMenuItem>
          <DropdownMenuItem>Item 4</DropdownMenuItem>
          <DropdownMenuItem>Item 5</DropdownMenuItem>
          <DropdownMenuItem>Item 6</DropdownMenuItem>
          <DropdownMenuItem>Item 7</DropdownMenuItem>
          <DropdownMenuItem>Item 8</DropdownMenuItem>
          <DropdownMenuItem>Item 9</DropdownMenuItem>
          <DropdownMenuItem>Item 10</DropdownMenuItem>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_44_END
### DropdownMenuViewport

The `DropdownMenuViewport` component represents the visible area of the dropdown menu content. It's often used in conjunction with `DropdownMenuScrollArea` to define the scrollable region.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
  DropdownMenuViewport,
} from "@/registry/new-york/ui/dropdown-menu";

export function DropdownMenuViewportDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Menu with viewport</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuScrollArea className="h-[200px]">
          <DropdownMenuViewport>
            <DropdownMenuItem>Item 1</DropdownMenuItem>
            <DropdownMenuItem>Item 2</DropdownMenuItem>
            <DropdownMenuItem>Item 3</DropdownMenuItem>
            <DropdownMenuItem>Item 4</DropdownMenuItem>
            <DropdownMenuItem>Item 5</DropdownMenuItem>
            <DropdownMenuItem>Item 6</DropdownMenuItem>
            <DropdownMenuItem>Item 7</DropdownMenuItem>
            <DropdownMenuItem>Item 8</DropdownMenuItem>
            <DropdownMenuItem>Item 9</DropdownMenuItem>
            <DropdownMenuItem>Item 10</DropdownMenuItem>
          </DropdownMenuViewport>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_45_END
### DropdownMenuGroup

The `DropdownMenuGroup` component is used to group related items within a dropdown menu.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
} from "@/registry/new-york/ui/dropdown-menu";

export function DropdownMenuGroupDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Grouped Menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>File</DropdownMenuLabel>
          <DropdownMenuItem>New Tab</DropdownMenuItem>
          <DropdownMenuItem>New Window</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Edit</DropdownMenuLabel>
          <DropdownMenuItem>Undo</DropdownMenuItem>
          <DropdownMenuItem>Redo</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_46_END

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

| 名前        | 説明                                                               |     型     |
| :---------- | :----------------------------------------------------------------- | :----------: |
| `onClick`   | スイッチャーがクリックされたときに呼び出されます。                                 | `() => void` |
| `onKeyDown` | スイッチャーにフォーカスがあり、アクションキーが押されたときに呼び出されます。 | `() => void` |