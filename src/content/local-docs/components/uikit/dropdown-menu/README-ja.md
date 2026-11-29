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

| 名前                       | 説明                                                                                               |                        型                        |    デフォルト    |
| :------------------------- | :------------------------------------------------------------------------------------------------- | :------------------------------------------------: | :-----------: |
| `items`                    | アイテムの配列。ネストされたアイテムの配列は、視覚的に分離されたグループを表します。                        | `(DropdownMenuItem \| DropdownMenuItem[])[] \| []` |               |
| `data`                     | メニューから呼び出されるアクションに提供されるペイロード。(コンテキストメニューに便利です。)           |                       `any`                        |               |
| `icon`                     | デフォルトの `switcher` のアイコン。                                                               |                 `React.ReactNode`                  | 省略記号アイコン |
| `size`                     | デフォルトの `switcher` とメニューの両方に適用されます。                                             |            `'s' \| 'm' \| 'l' \| 'xl'`             |     `'m'`     |
| `disabled`                 | このプロパティを `true` に設定すると、`switcher` ボタンが無効になり、メニューが開かなくなります。         |                     `boolean`                      |               |
| `renderSwitcher`           | メニューのトグルコントロールのレンダリング関数。                                                   |                 `React.ReactNode`                  |               |
| `switcherWrapperClassName` | `switcher` の親コンポーネントの `className` プロパティの値。                                         |                      `string`                      |               |
| `defaultSwitcherProps`     | デフォルトの `switcher` プロパティ。                                                               |                   `ButtonProps`                    |               |
| `defaultSwitcherClassName` | デフォルトの `switcher` の `className` プロパティの値。                                             |                      `string`                      |               |
| `menuProps`                | デフォルトのドロップダウンメニューポップアッププロパティをオーバーライドします。                     |                    `MenuProps`                     |               |
| `popupProps`               | デフォルトのポップアッププロパティをオーバーライドします。                                         |                    `PopupProps`                    |               |
| `open`                     | ドロップダウンメニューの表示を切り替えます。                                                       |                     `boolean`                      |               |
| `onOpenToggle`             | メニューが開閉されたときに呼び出されます。                                                         |                    `() => void`                    |               |
| `onSwitcherClick`          | `switcher` がクリックされたときに呼び出されます。                                                  |       `React.MouseEventHandler<HTMLElement>`       |               |
| `hideOnScroll`             | 親要素がスクロールされたときにメニューを非表示にするかどうかを指定します。                           |                     `boolean`                      |    `true`     |
| `children`                 | メニューポップアップ内のカスタムコンテンツ。                                                       |                 `React.ReactNode`                  |               |

### DropdownMenuItem

この型は、個々のドロップダウンメニュー項目を表します。
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This type describes a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenuProps

This type describes the props for a `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu.Item

This is a component that renders a single dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.Separator

This is a component that renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenu.Label

This is a component that renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenu.Group

This is a component that renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenu.Submenu

This is a component that renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenu.SubmenuTrigger

This is a component that renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_15_END
### DropdownMenu.SubmenuContent

This is a component that renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenu.CheckboxItem

This is a component that renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenu.RadioItem

This is a component that renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenu.RadioGroup

This is a component that renders a radio group in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenu.Root

This is the root component for a dropdown menu. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenu.Trigger

This is a component that renders the trigger for a dropdown menu. Clicking this component will open or close the menu.
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenu.Content

This is a component that renders the content of a dropdown menu. This is where the menu items are placed.
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_29_END
### DropdownMenu.Portal

This is a component that renders the dropdown menu content in a portal. This is useful for preventing the menu from being clipped by its parent elements.
GRAVITY_TRANSLATION_BLOCK_30_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_31_END
### DropdownMenu.Close

This is a component that closes the dropdown menu when clicked.
GRAVITY_TRANSLATION_BLOCK_32_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_33_END
### DropdownMenu.Cancel

This is a component that cancels the dropdown menu when clicked. This is typically used in submenus to close the submenu without closing the parent menu.
GRAVITY_TRANSLATION_BLOCK_34_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_35_END
### DropdownMenu.ItemIndicator

This is a component that renders an indicator for a `DropdownMenu.CheckboxItem` or `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_36_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_37_END
### DropdownMenu.SubmenuIndicator

This is a component that renders an indicator for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_38_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_39_END
### DropdownMenu.Viewport

This is a component that renders the viewport for the dropdown menu content. This is useful for controlling the size and overflow of the menu.
GRAVITY_TRANSLATION_BLOCK_40_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_41_END
### DropdownMenu.ScrollArea

This is a component that renders a scrollable area for the dropdown menu content. This is useful when the menu has many items and needs to be scrollable.
GRAVITY_TRANSLATION_BLOCK_42_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_43_END
### DropdownMenu.ScrollAreaViewport

This is a component that renders the viewport for the scrollable area of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_44_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_45_END
### DropdownMenu.ScrollAreaScrollbar

This is a component that renders a scrollbar for the scrollable area of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_46_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_47_END
### DropdownMenu.ScrollAreaThumb

This is a component that renders the thumb of a scrollbar for the scrollable area of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_48_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_49_END
### DropdownMenu.ScrollAreaCorner

This is a component that renders the corner of a scrollbar for the scrollable area of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_50_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_51_END
### DropdownMenu.ScrollAreaTrack

This is a component that renders the track of a scrollbar for the scrollable area of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_52_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_53_END
### DropdownMenu.Arrow

This is a component that renders an arrow pointing from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_54_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_55_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_56_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_57_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_58_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_59_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_60_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_61_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_62_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_63_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_64_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_65_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_66_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_67_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_68_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_69_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_70_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_71_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_72_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_73_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_74_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_75_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_76_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_77_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_78_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_79_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_80_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_81_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_82_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_83_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_84_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_85_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_86_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_87_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_88_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_89_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_90_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_91_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_92_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_93_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_94_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_95_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_96_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_97_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_98_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_99_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_100_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_101_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_102_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_103_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_104_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_105_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_106_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_107_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_108_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_109_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_110_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_111_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_112_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_113_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_114_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_115_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_116_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_117_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_118_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_119_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_120_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_121_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_122_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_123_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_124_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_125_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_126_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_127_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_128_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_129_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_130_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_131_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_132_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_133_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_134_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_135_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_136_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_137_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_138_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_139_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_140_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_141_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_142_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_143_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_144_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_145_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_146_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_147_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_148_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_149_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_150_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_151_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_152_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_153_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_154_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_155_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_156_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_157_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_158_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_159_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_160_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_161_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_162_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_163_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_164_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_165_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_166_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_167_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_168_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_169_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_170_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_171_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_172_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_173_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_174_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_175_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_176_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_177_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_178_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_179_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_180_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_181_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_182_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_183_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_184_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_185_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_186_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_187_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_188_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_189_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_190_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_191_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_192_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_193_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_194_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_195_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_196_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_197_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_198_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_199_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_200_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_201_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_202_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_203_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_204_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_205_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_206_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_207_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_208_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_209_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_210_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_211_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_212_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_213_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_214_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_215_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_216_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_217_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_218_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_219_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_220_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_221_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_222_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_223_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_224_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_225_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_226_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_227_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_228_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_229_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_230_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_231_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_232_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_233_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_234_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_235_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_236_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_237_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_238_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_239_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_240_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_241_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_242_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_243_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_244_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_245_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_246_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_247_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_248_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_249_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_250_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_251_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_252_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_253_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_254_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_255_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_256_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_257_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_258_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_259_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_260_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_261_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_262_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_263_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_264_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_265_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_266_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_267_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_268_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_269_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_270_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_271_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_272_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_273_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_274_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_275_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_276_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_277_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_278_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_279_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_280_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_281_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_282_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_283_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_284_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_285_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_286_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_287_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_288_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_289_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_290_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_291_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_292_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_293_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_294_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_295_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_296_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_297_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_298_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_299_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_300_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_301_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_302_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_303_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_304_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_305_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_306_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_307_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_308_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_309_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_310_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_311_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_312_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_313_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_314_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_315_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_316_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_317_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_318_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_319_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_320_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_321_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_322_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_323_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_324_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_325_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_326_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_327_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_328_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_329_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_330_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_331_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_332_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_333_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_334_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_335_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_336_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_337_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_338_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_339_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_340_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_341_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_342_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_343_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_344_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_345_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_346_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_347_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_348_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_349_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_350_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_351_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_352_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_353_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_354_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_355_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_356_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_357_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_358_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_359_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_360_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_361_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_362_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_363_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_364_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_365_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_366_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_367_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_368_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_369_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_370_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_371_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_372_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_373_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_374_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_375_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_376_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_377_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_378_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_379_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_380_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_381_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_382_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_383_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_384_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_385_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_386_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_387_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_388_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_389_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_390_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_391_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_392_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_393_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_394_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_395_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_396_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_397_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_398_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_399_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_400_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_401_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_402_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_403_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_404_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_405_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_406_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_407_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_408_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_409_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_410_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_411_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_412_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_413_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_414_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_415_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_416_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_417_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_418_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_419_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_420_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_421_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_422_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_423_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_424_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_425_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_426_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_427_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_428_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_429_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_430_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_431_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_432_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_433_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_434_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_435_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_436_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_437_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_438_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_439_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_440_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_441_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_442_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_443_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_444_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_445_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_446_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_447_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_448_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_449_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_450_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_451_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_452_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_453_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_454_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_455_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_456_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_457_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_458_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_459_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_460_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_461_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_462_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_463_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_464_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_465_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_466_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_467_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_468_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_469_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_470_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_471_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_472_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_473_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_474_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_475_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_476_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_477_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_478_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_479_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_480_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_481_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_482_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_483_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_484_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_485_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_486_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_487_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_488_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_489_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_490_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_491_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_492_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_493_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_494_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_495_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_496_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_497_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_498_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_499_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_500_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_501_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_502_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_503_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_504_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_505_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_506_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_507_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_508_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_509_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_510_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_511_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_512_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_513_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_514_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_515_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_516_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_517_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_518_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_519_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_520_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_521_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_522_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_523_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_524_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_525_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_526_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_527_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_528_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_529_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_530_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_531_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_532_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_533_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_534_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_535_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_536_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_537_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_538_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_539_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_540_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_541_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_542_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_543_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_544_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_545_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_546_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_547_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_548_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_549_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_550_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_551_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_552_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_553_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_554_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_555_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_556_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_557_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_558_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_559_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_560_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_561_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_562_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_563_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_564_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_565_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_566_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_567_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_568_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_569_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_570_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_571_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_572_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_573_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_574_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_575_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_576_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_577_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_578_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_579_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_580_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_581_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_582_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_583_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_584_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_585_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_586_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_587_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_588_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_589_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_590_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_591_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_592_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_593_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_594_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_595_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_596_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_597_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_598_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_599_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_600_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_601_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_602_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_603_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_604_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_605_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_606_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_607_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_608_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_609_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_610_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_611_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_612_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_613_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_614_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_615_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_616_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_617_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_618_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_619_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_620_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_621_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_622_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_623_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_624_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_625_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_626_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_627_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_628_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_629_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_630_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_631_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_632_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_633_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_634_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_635_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_636_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_637_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_638_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_639_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_640_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_641_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_642_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_643_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_644_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_645_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_646_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_647_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_648_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_649_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_650_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_651_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_652_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_653_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_654_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_655_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_656_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_657_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_658_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_659_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_660_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_661_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_662_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_663_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_664_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_665_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_666_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_667_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_668_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_669_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_670_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_671_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_672_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_673_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_674_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_675_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_676_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_677_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_678_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_679_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_680_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_681_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_682_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_683_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_684_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_685_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_686_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_687_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_688_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_689_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_690_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_691_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_692_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_693_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_694_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_695_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_696_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_697_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_698_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_699_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_700_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_701_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_702_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_703_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_704_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_705_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_706_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_707_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_708_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_709_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_710_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_711_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_712_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_713_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_714_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_715_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_716_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_717_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_718_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_719_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_720_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_721_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_722_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_723_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_724_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_725_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_726_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_727_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_728_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_729_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_730_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_731_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_732_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_733_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_734_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_735_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_736_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_737_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_738_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_739_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_740_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_741_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_742_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_743_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_744_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_745_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_746_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_747_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_748_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_749_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_750_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_751_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_752_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_753_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_754_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_755_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_756_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_757_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_758_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_759_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_760_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_761_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_762_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_763_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_764_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_765_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_766_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_767_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_768_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_769_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_770_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_771_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_772_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_773_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_774_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_775_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_776_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_777_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_778_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_779_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_780_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_781_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_782_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_783_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_784_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_785_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_786_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_787_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_788_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_789_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_790_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_791_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_792_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_793_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_794_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_795_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_796_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_797_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_798_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_799_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_800_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_801_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_802_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_803_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_804_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_805_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_806_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_807_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_808_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_809_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_810_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_811_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_812_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_813_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_814_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_815_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_816_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_817_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_818_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_819_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_820_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_821_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_822_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_823_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_824_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_825_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_826_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_827_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_828_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_829_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_830_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_831_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_832_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_833_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_834_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_835_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_836_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_837_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_838_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_839_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_840_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_841_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_842_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_843_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_844_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_845_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_846_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_847_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_848_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_849_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_850_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_851_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_852_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_853_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_854_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_855_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_856_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_857_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_858_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_859_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_860_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_861_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_862_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_863_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_864_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_865_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_866_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_867_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_868_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_869_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_870_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_871_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_872_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_873_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_874_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_875_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_876_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_877_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_878_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_879_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_880_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_881_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_882_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_883_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_884_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_885_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_886_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_887_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_888_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_889_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_890_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_891_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_892_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_893_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_894_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_895_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_896_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_897_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_898_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_899_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_900_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_901_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_902_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_903_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_904_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_905_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_906_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_907_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_908_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_909_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_910_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_911_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_912_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_913_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_914_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_915_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_916_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_917_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_918_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_919_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_920_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_921_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_922_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_923_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_924_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_925_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_926_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_927_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_928_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_929_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_930_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_931_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_932_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_933_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_934_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_935_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_936_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_937_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_938_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_939_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_940_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_941_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_942_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_943_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_944_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_945_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_946_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_947_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_948_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_949_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_950_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_951_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_952_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_953_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_954_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_955_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_956_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_957_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_958_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_959_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_960_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_961_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_962_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_963_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_964_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_965_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_966_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_967_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_968_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_969_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_970_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_971_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_972_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_973_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_974_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_975_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_976_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_977_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_978_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_979_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_980_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_981_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_982_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_983_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_984_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_985_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_986_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_987_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_988_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_989_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_990_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_991_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_992_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_993_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_994_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_995_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_996_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_997_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_998_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_999_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1000_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_1001_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_1002_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_1003_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_1004_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_1005_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_1006_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_1007_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1008_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_1009_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1010_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_1011_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_1012_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_1013_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_1014_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_1015_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_1016_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_1017_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_1018_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_1019_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_1020_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_1021_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1022_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1023_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1024_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_1025_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1026_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_1027_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_1028_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_1029_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_1030_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_1031_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_1032_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_1033_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1034_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_1035_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1036_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_1037_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_1038_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_1039_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_1040_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_1041_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_1042_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_1043_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_1044_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_1045_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_1046_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_1047_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1048_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1049_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1050_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_1051_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1052_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_1053_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_1054_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_1055_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_1056_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_1057_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_1058_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_1059_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1060_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_1061_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1062_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_1063_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_1064_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_1065_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_1066_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_1067_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_1068_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_1069_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_1070_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_1071_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_1072_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_1073_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1074_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1075_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1076_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_1077_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1078_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_1079_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_1080_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_1081_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_1082_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_1083_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_1084_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_1085_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1086_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_1087_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1088_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_1089_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_1090_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_1091_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_1092_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_1093_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_1094_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_1095_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_1096_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_1097_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_1098_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_1099_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1100_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1101_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1102_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_1103_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1104_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_1105_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_1106_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_1107_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_1108_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_1109_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_1110_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_1111_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1112_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_1113_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1114_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_1115_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_1116_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_1117_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_1118_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_1119_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_1120_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_1121_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_1122_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_1123_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_1124_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_1125_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1126_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1127_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1128_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_1129_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1130_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_1131_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_1132_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_1133_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_1134_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_1135_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_1136_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_1137_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1138_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_1139_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1140_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_1141_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_1142_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_1143_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_1144_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_1145_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_1146_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_1147_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_1148_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_1149_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_1150_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_1151_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1152_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1153_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1154_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_1155_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1156_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_1157_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_1158_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_1159_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_1160_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_1161_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_1162_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_1163_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1164_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_1165_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1166_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_1167_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_1168_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_1169_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_1170_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_1171_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_1172_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_1173_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_1174_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_1175_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_1176_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_1177_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1178_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1179_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1180_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_1181_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1182_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_1183_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_1184_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_1185_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_1186_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_1187_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_1188_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_1189_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1190_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_1191_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1192_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_1193_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_1194_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_1195_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_1196_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_1197_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_1198_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_1199_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_1200_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_1201_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_1202_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_1203_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1204_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1205_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1206_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_1207_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1208_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_1209_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_1210_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_1211_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_1212_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_1213_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_1214_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_1215_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1216_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_1217_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1218_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_1219_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_1220_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_1221_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_1222_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_1223_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_1224_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_1225_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_1226_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_1227_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_1228_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_1229_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1230_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1231_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1232_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_1233_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1234_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_1235_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_1236_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_1237_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_1238_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_1239_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_1240_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_1241_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1242_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_1243_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1244_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_1245_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_1246_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_1247_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_1248_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_1249_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_1250_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_1251_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_1252_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_1253_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_1254_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_1255_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1256_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1257_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1258_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_1259_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1260_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_1261_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_1262_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_1263_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_1264_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_1265_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_1266_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_1267_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1268_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_1269_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1270_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_1271_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_1272_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_1273_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_1274_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_1275_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_1276_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_1277_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_1278_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_1279_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_1280_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_1281_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1282_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1283_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1284_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_1285_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1286_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_1287_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_1288_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_1289_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_1290_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_1291_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_1292_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_1293_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1294_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_1295_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1296_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_1297_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_1298_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_1299_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_1300_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_1301_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_1302_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_1303_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_1304_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_1305_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_1306_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_1307_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1308_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1309_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1310_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_1311_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1312_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_1313_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_1314_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_1315_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_1316_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_1317_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_1318_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_1319_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1320_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_1321_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1322_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_1323_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_1324_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_1325_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_1326_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_1327_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_1328_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_1329_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_1330_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_1331_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_1332_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_1333_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1334_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1335_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1336_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_1337_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1338_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_1339_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_1340_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_1341_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_1342_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_1343_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_1344_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_1345_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1346_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_1347_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1348_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_1349_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_1350_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_1351_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_1352_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_1353_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_1354_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_1355_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_1356_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_1357_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_1358_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_1359_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1360_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1361_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1362_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_1363_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1364_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_1365_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_1366_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_1367_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_1368_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_1369_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_1370_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_1371_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1372_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_1373_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1374_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_1375_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_1376_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_1377_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_1378_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_1379_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_1380_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_1381_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_1382_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_1383_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_1384_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_1385_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1386_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1387_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1388_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_1389_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1390_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_1391_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_1392_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_1393_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_1394_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_1395_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_1396_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_1397_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1398_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_1399_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1400_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_1401_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_1402_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_1403_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_1404_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_1405_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_1406_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_1407_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_1408_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_1409_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_1410_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_1411_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1412_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1413_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1414_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_1415_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1416_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_1417_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_1418_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_1419_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_1420_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_1421_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_1422_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_1423_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1424_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_1425_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1426_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_1427_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_1428_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_1429_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_1430_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_1431_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_1432_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_1433_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_1434_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_1435_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_1436_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_1437_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1438_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1439_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1440_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_1441_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1442_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_1443_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_1444_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_1445_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_1446_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_1447_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_1448_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_1449_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1450_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_1451_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1452_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_1453_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_1454_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_1455_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_1456_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_1457_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_1458_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_1459_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_1460_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_1461_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_1462_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_1463_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1464_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1465_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1466_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_1467_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1468_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_1469_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_1470_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_1471_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_1472_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_1473_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_1474_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_1475_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1476_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_1477_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1478_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_1479_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_1480_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_1481_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_1482_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_1483_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_1484_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_1485_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_1486_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_1487_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_1488_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_1489_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1490_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1491_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1492_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_1493_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1494_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_1495_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_1496_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_1497_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_1498_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_1499_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_1500_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_1501_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1502_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_1503_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1504_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_1505_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_1506_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_1507_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_1508_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_1509_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_1510_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_1511_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_1512_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_1513_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_1514_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_1515_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1516_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1517_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1518_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_1519_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1520_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_1521_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_1522_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_1523_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_1524_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_1525_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_1526_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_1527_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1528_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_1529_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1530_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_1531_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_1532_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_1533_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_1534_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_1535_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_1536_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_1537_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_1538_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_1539_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_1540_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_1541_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1542_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1543_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1544_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_1545_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1546_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_1547_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_1548_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_1549_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_1550_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_1551_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_1552_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_1553_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1554_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_1555_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1556_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_1557_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_1558_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_1559_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_1560_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_1561_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_1562_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_1563_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_1564_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_1565_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_1566_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_1567_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1568_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1569_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1570_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_1571_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1572_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_1573_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_1574_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_1575_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_1576_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_1577_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_1578_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_1579_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1580_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_1581_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1582_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_1583_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_1584_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_1585_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_1586_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_1587_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_1588_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_1589_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_1590_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_1591_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_1592_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_1593_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1594_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1595_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1596_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_1597_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1598_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_1599_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_1600_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_1601_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_1602_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_1603_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_1604_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_1605_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1606_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_1607_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1608_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_1609_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_1610_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_1611_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_1612_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_1613_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_1614_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_1615_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_1616_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_1617_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_1618_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_1619_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1620_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1621_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1622_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_1623_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1624_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_1625_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_1626_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_1627_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_1628_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_1629_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_1630_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_1631_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1632_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_1633_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1634_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_1635_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_1636_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_1637_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_1638_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_1639_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_1640_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_1641_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_1642_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_1643_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_1644_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_1645_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1646_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1647_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1648_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_1649_END
### DropdownMenu.RadioGroupProps

This type describes the props for a `DropdownMenu.RadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1650_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_1651_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_1652_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_1653_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_1654_END
### DropdownMenu.CloseProps

This type describes the props for a `DropdownMenu.Close`.
GRAVITY_TRANSLATION_BLOCK_1655_END
### DropdownMenu.CancelProps

This type describes the props for a `DropdownMenu.Cancel`.
GRAVITY_TRANSLATION_BLOCK_1656_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_1657_END
### DropdownMenu.SubmenuIndicatorProps

This type describes the props for a `DropdownMenu.SubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1658_END
### DropdownMenu.ViewportProps

This type describes the props for a `DropdownMenu.Viewport`.
GRAVITY_TRANSLATION_BLOCK_1659_END
### DropdownMenu.ScrollAreaProps

This type describes the props for a `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1660_END
### DropdownMenu.ScrollAreaViewportProps

This type describes the props for a `DropdownMenu.ScrollAreaViewport`.
GRAVITY_TRANSLATION_BLOCK_1661_END
### DropdownMenu.ScrollAreaScrollbarProps

This type describes the props for a `DropdownMenu.ScrollAreaScrollbar`.
GRAVITY_TRANSLATION_BLOCK_1662_END
### DropdownMenu.ScrollAreaThumbProps

This type describes the props for a `DropdownMenu.ScrollAreaThumb`.
GRAVITY_TRANSLATION_BLOCK_1663_END
### DropdownMenu.ScrollAreaCornerProps

This type describes the props for a `DropdownMenu.ScrollAreaCorner`.
GRAVITY_TRANSLATION_BLOCK_1664_END
### DropdownMenu.ScrollAreaTrackProps

This type describes the props for a `DropdownMenu.ScrollAreaTrack`.
GRAVITY_TRANSLATION_BLOCK_1665_END
### DropdownMenu.ArrowProps

This type describes the props for a `DropdownMenu.Arrow`.
GRAVITY_TRANSLATION_BLOCK_1666_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_1667_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_1668_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_1669_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_1670_END
### DropdownMenu.SubmenuProps

This type describes the props for a `DropdownMenu.Submenu`.
GRAVITY_TRANSLATION_BLOCK_1671_END
### DropdownMenu.SubmenuTriggerProps

This type describes the props for a `DropdownMenu.SubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1672_END
### DropdownMenu.SubmenuContentProps

This type describes the props for a `DropdownMenu.SubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1673_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a

| 名前         | 説明                                                                                                                            |                      タイプ                      | デフォルト |
| :----------- | :------------------------------------------------------------------------------------------------------------------------------ | :--------------------------------------------: | :-----: |
| `text`       | メニュー項目の内容。                                                                                                            |               `React.ReactNode`                |         |
| `action`     | メニュー項目クリックハンドラ。親のドロップダウンメニューコンポーネント（`event`と`data`の両方）からパラメータを受け取ります。              | `(event: React.MouseEvent, data: any) => void` |         |
| `iconStart`  | アイテムコンテンツの前のメニューアイコン。                                                                                        |               `React.ReactNode`                |         |
| `iconEnd`    | アイテムコンテンツの後のメニューアイコン。サブメニューがある場合は無視されます。                                                        |               `React.ReactNode`                |         |
| `hidden`     | アイテムが非表示かどうかを決定します。                                                                                            |                   `boolean`                    |         |
| `disabled`   | アイテムが無効かどうかを決定します。                                                                                              |                   `boolean`                    |         |
| `href`       | このプロパティを持つメニュー項目は、指定された場所へのリンクになります。                                                              |                    `string`                    |         |
| `target`     | `<a>` タグの `target` 属性と同じです。                                                                                            |                    `string`                    |         |
| `rel`        | `<a>` タグの `rel` 属性と同じです。                                                                                               |                    `string`                    |         |
| `extraProps` | 追加のメニュー項目プロパティ。                                                                                                  |                    `object`                    |         |
| `title`      | ツールチップテキスト。                                                                                                            |                    `string`                    |         |
| `className`  | `class` HTML属性の値。                                                                                                            |                    `string`                    |         |
| `items`      | サブメニュー項目。                                                                                                              |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |         |
| `popupProps` | サブメニューポップアッププロパティ。                                                                                            |                    `string`                    |         |
| `path`       | ルートから現在の項目までのインデックスのパス。                                                                                    |                   `number[]`                   |         |
| `closeMenu`  | カスタム `closeMenu` コールバック。メインメニューを閉じる代わりに呼び出すことができ、メインメニューより前のサブメニューを閉じるために使用できます。 |                  `() => void`                  |         |

### SwitcherProps

| 名前        | 説明                                                               |     型     |
| :---------- | :----------------------------------------------------------------- | :----------: |
| `onClick`   | スイッチャーがクリックされたときに呼び出されます。                               | `() => void` |
| `onKeyDown` | スイッチャーにフォーカスがあり、アクションキーが押されたときに呼び出されます。 | `() => void` |