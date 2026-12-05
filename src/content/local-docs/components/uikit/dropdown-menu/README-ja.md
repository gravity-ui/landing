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
| `data`                     | メニューから呼び出されるアクションに提供されるペイロード。(コンテキストメニューに便利です。)                                                              |                       `any`                        |               |
| `icon`                     | デフォルトの `switcher` のアイコン。                                                                   |                 `React.ReactNode`                  | 省略記号アイコン |
| `size`                     | デフォルトの `switcher` とメニューの両方に適用されます。                                                               |            `'s' \| 'm' \| 'l' \| 'xl'`             |     `'m'`     |
| `disabled`                 | このプロパティを `true` に設定すると、`switcher` ボタンが無効になり、メニューが開かなくなります。                                                              |                     `boolean`                      |               |
| `renderSwitcher`           | メニューのトグルコントロールのレンダリング関数。                                                                   |                 `React.ReactNode`                  |               |
| `switcherWrapperClassName` | `switcher` の親コンポーネントの `className` プロパティの値。                                                              |                      `string`                      |               |
| `defaultSwitcherProps`     | デフォルトの `switcher` プロパティ。                                                                   |                   `ButtonProps`                    |               |
| `defaultSwitcherClassName` | デフォルトの `switcher` の `className` プロパティの値。                                                              |                      `string`                      |               |
| `menuProps`                | デフォルトのドロップダウンメニューポップアッププロパティをオーバーライドします。                                                                 |                    `MenuProps`                     |               |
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
### DropdownMenu.Item

This is a component that renders a single `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.ItemProps

This type describes the props for a `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.Separator

This is a component that renders a separator between `DropdownMenu.Item`s.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.SeparatorProps

This type describes the props for a `DropdownMenu.Separator`.
GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenu.Trigger

This is a component that renders the trigger for a `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenu.TriggerProps

This type describes the props for a `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenu.Content

This is a component that renders the content of a `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenu.ContentProps

This type describes the props for a `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenu.Label

This is a component that renders a label for a `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenu.LabelProps

This type describes the props for a `DropdownMenu.Label`.
GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenu.CheckboxItem

This is a component that renders a `DropdownMenuItem` with a checkbox.
GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenu.CheckboxItemProps

This type describes the props for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_15_END
### DropdownMenu.RadioItem

This is a component that renders a `DropdownMenuItem` with a radio button.
GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenu.RadioItemProps

This type describes the props for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenu.Sub

This is a component that renders a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenu.SubProps

This type describes the props for a `DropdownMenu.Sub`.
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenu.SubTrigger

This is a component that renders the trigger for a nested `DropdownMenu.Sub`.
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenu.SubTriggerProps

This type describes the props for a `DropdownMenu.SubTrigger`.
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenu.SubContent

This is a component that renders the content of a nested `DropdownMenu.Sub`.
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenu.SubContentProps

This type describes the props for a `DropdownMenu.SubContent`.
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenu.Group

This is a component that renders a group of `DropdownMenu.Item`s.
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenu.GroupProps

This type describes the props for a `DropdownMenu.Group`.
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenu.Portal

This is a component that renders the `DropdownMenu.Content` in a portal.
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenu.PortalProps

This type describes the props for a `DropdownMenu.Portal`.
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenu.Root

This is a component that renders the root of a `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenu.RootProps

This type describes the props for a `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_29_END
### DropdownMenu.useRootMenu

This hook returns the `DropdownMenu.Root`'s menu state.
GRAVITY_TRANSLATION_BLOCK_30_END
### DropdownMenu.useRootMenuProps

This type describes the props for `DropdownMenu.useRootMenu`.
GRAVITY_TRANSLATION_BLOCK_31_END
### DropdownMenu.useMenu

This hook returns the `DropdownMenu`'s menu state.
GRAVITY_TRANSLATION_BLOCK_32_END
### DropdownMenu.useMenuProps

This type describes the props for `DropdownMenu.useMenu`.
GRAVITY_TRANSLATION_BLOCK_33_END
### DropdownMenu.useItem

This hook returns the `DropdownMenu.Item`'s state.
GRAVITY_TRANSLATION_BLOCK_34_END
### DropdownMenu.useItemProps

This type describes the props for `DropdownMenu.useItem`.
GRAVITY_TRANSLATION_BLOCK_35_END
### DropdownMenu.useCheckboxItem

This hook returns the `DropdownMenu.CheckboxItem`'s state.
GRAVITY_TRANSLATION_BLOCK_36_END
### DropdownMenu.useCheckboxItemProps

This type describes the props for `DropdownMenu.useCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_37_END
### DropdownMenu.useRadioItem

This hook returns the `DropdownMenu.RadioItem`'s state.
GRAVITY_TRANSLATION_BLOCK_38_END
### DropdownMenu.useRadioItemProps

This type describes the props for `DropdownMenu.useRadioItem`.
GRAVITY_TRANSLATION_BLOCK_39_END
### DropdownMenu.useSub

This hook returns the `DropdownMenu.Sub`'s state.
GRAVITY_TRANSLATION_BLOCK_40_END
### DropdownMenu.useSubProps

This type describes the props for `DropdownMenu.useSub`.
GRAVITY_TRANSLATION_BLOCK_41_END
### DropdownMenu.useSubTrigger

This hook returns the `DropdownMenu.SubTrigger`'s state.
GRAVITY_TRANSLATION_BLOCK_42_END
### DropdownMenu.useSubTriggerProps

This type describes the props for `DropdownMenu.useSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_43_END
### DropdownMenu.useSubContent

This hook returns the `DropdownMenu.SubContent`'s state.
GRAVITY_TRANSLATION_BLOCK_44_END
### DropdownMenu.useSubContentProps

This type describes the props for `DropdownMenu.useSubContent`.
GRAVITY_TRANSLATION_BLOCK_45_END
### DropdownMenu.useGroup

This hook returns the `DropdownMenu.Group`'s state.
GRAVITY_TRANSLATION_BLOCK_46_END
### DropdownMenu.useGroupProps

This type describes the props for `DropdownMenu.useGroup`.
GRAVITY_TRANSLATION_BLOCK_47_END
### DropdownMenu.usePortal

This hook returns the `DropdownMenu.Portal`'s state.
GRAVITY_TRANSLATION_BLOCK_48_END
### DropdownMenu.usePortalProps

This type describes the props for `DropdownMenu.usePortal`.
GRAVITY_TRANSLATION_BLOCK_49_END
### DropdownMenu.useTrigger

This hook returns the `DropdownMenu.Trigger`'s state.
GRAVITY_TRANSLATION_BLOCK_50_END
### DropdownMenu.useTriggerProps

This type describes the props for `DropdownMenu.useTrigger`.
GRAVITY_TRANSLATION_BLOCK_51_END
### DropdownMenu.useContent

This hook returns the `DropdownMenu.Content`'s state.
GRAVITY_TRANSLATION_BLOCK_52_END
### DropdownMenu.useContentProps

This type describes the props for `DropdownMenu.useContent`.
GRAVITY_TRANSLATION_BLOCK_53_END
### DropdownMenu.useLabel

This hook returns the `DropdownMenu.Label`'s state.
GRAVITY_TRANSLATION_BLOCK_54_END
### DropdownMenu.useLabelProps

This type describes the props for `DropdownMenu.useLabel`.
GRAVITY_TRANSLATION_BLOCK_55_END
### DropdownMenu.useSeparator

This hook returns the `DropdownMenu.Separator`'s state.
GRAVITY_TRANSLATION_BLOCK_56_END
### DropdownMenu.useSeparatorProps

This type describes the props for `DropdownMenu.useSeparator`.
GRAVITY_TRANSLATION_BLOCK_57_END
### DropdownMenu.useMenuItem

This hook returns the `DropdownMenu.Item`'s state.
GRAVITY_TRANSLATION_BLOCK_58_END
### DropdownMenu.useMenuItemProps

This type describes the props for `DropdownMenu.useMenuItem`.
GRAVITY_TRANSLATION_BLOCK_59_END
### DropdownMenu.useMenuCheckboxItem

This hook returns the `DropdownMenu.CheckboxItem`'s state.
GRAVITY_TRANSLATION_BLOCK_60_END
### DropdownMenu.useMenuCheckboxItemProps

This type describes the props for `DropdownMenu.useMenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_61_END
### DropdownMenu.useMenuRadioItem

This hook returns the `DropdownMenu.RadioItem`'s state.
GRAVITY_TRANSLATION_BLOCK_62_END
### DropdownMenu.useMenuRadioItemProps

This type describes the props for `DropdownMenu.useMenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_63_END
### DropdownMenu.useMenuSub

This hook returns the `DropdownMenu.Sub`'s state.
GRAVITY_TRANSLATION_BLOCK_64_END
### DropdownMenu.useMenuSubProps

This type describes the props for `DropdownMenu.useMenuSub`.
GRAVITY_TRANSLATION_BLOCK_65_END
### DropdownMenu.useMenuSubTrigger

This hook returns the `DropdownMenu.SubTrigger`'s state.
GRAVITY_TRANSLATION_BLOCK_66_END
### DropdownMenu.useMenuSubTriggerProps

This type describes the props for `DropdownMenu.useMenuSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_67_END
### DropdownMenu.useMenuSubContent

This hook returns the `DropdownMenu.SubContent`'s state.
GRAVITY_TRANSLATION_BLOCK_68_END
### DropdownMenu.useMenuSubContentProps

This type describes the props for `DropdownMenu.useMenuSubContent`.
GRAVITY_TRANSLATION_BLOCK_69_END
### DropdownMenu.useMenuGroup

This hook returns the `DropdownMenu.Group`'s state.
GRAVITY_TRANSLATION_BLOCK_70_END
### DropdownMenu.useMenuGroupProps

This type describes the props for `DropdownMenu.useMenuGroup`.
GRAVITY_TRANSLATION_BLOCK_71_END
### DropdownMenu.useMenuPortal

This hook returns the `DropdownMenu.Portal`'s state.
GRAVITY_TRANSLATION_BLOCK_72_END
### DropdownMenu.useMenuPortalProps

This type describes the props for `DropdownMenu.useMenuPortal`.
GRAVITY_TRANSLATION_BLOCK_73_END
### DropdownMenu.useMenuTrigger

This hook returns the `DropdownMenu.Trigger`'s state.
GRAVITY_TRANSLATION_BLOCK_74_END
### DropdownMenu.useMenuTriggerProps

This type describes the props for `DropdownMenu.useMenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_75_END
### DropdownMenu.useMenuContent

This hook returns the `DropdownMenu.Content`'s state.
GRAVITY_TRANSLATION_BLOCK_76_END
### DropdownMenu.useMenuContentProps

This type describes the props for `DropdownMenu.useMenuContent`.
GRAVITY_TRANSLATION_BLOCK_77_END
### DropdownMenu.useMenuLabel

This hook returns the `DropdownMenu.Label`'s state.
GRAVITY_TRANSLATION_BLOCK_78_END
### DropdownMenu.useMenuLabelProps

This type describes the props for `DropdownMenu.useMenuLabel`.
GRAVITY_TRANSLATION_BLOCK_79_END
### DropdownMenu.useMenuSeparator

This hook returns the `DropdownMenu.Separator`'s state.
GRAVITY_TRANSLATION_BLOCK_80_END
### DropdownMenu.useMenuSeparatorProps

This type describes the props for `DropdownMenu.useMenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_81_END
### DropdownMenu.ItemIndicator

This is a component that renders an indicator for a `DropdownMenu.CheckboxItem` or `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_82_END
### DropdownMenu.ItemIndicatorProps

This type describes the props for a `DropdownMenu.ItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_83_END
### DropdownMenu.useItemIndicator

This hook returns the `DropdownMenu.ItemIndicator`'s state.
GRAVITY_TRANSLATION_BLOCK_84_END
### DropdownMenu.useItemIndicatorProps

This type describes the props for `DropdownMenu.useItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_85_END
### DropdownMenu.useMenuItemIndicator

This hook returns the `DropdownMenu.ItemIndicator`'s state.
GRAVITY_TRANSLATION_BLOCK_86_END
### DropdownMenu.useMenuItemIndicatorProps

This type describes the props for `DropdownMenu.useMenuItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_87_END
### DropdownMenu.useMenuCheckboxItemIndicator

This hook returns the `DropdownMenu.ItemIndicator`'s state.
GRAVITY_TRANSLATION_BLOCK_88_END
### DropdownMenu.useMenuCheckboxItemIndicatorProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_89_END
### DropdownMenu.useMenuRadioItemIndicator

This hook returns the `DropdownMenu.ItemIndicator`'s state.
GRAVITY_TRANSLATION_BLOCK_90_END
### DropdownMenu.useMenuRadioItemIndicatorProps

This type describes the props for `DropdownMenu.useMenuRadioItemIndicator`.
GRAVITY_TRANSLATION_BLOCK_91_END
### DropdownMenu.useMenuSubTriggerContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_92_END
### DropdownMenu.useMenuSubTriggerContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContent`.
GRAVITY_TRANSLATION_BLOCK_93_END
### DropdownMenu.useMenuSubContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_94_END
### DropdownMenu.useMenuSubContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContent`.
GRAVITY_TRANSLATION_BLOCK_95_END
### DropdownMenu.useMenuContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_96_END
### DropdownMenu.useMenuContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContent`.
GRAVITY_TRANSLATION_BLOCK_97_END
### DropdownMenu.useMenuTriggerContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_98_END
### DropdownMenu.useMenuTriggerContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContent`.
GRAVITY_TRANSLATION_BLOCK_99_END
### DropdownMenu.useMenuLabelContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_100_END
### DropdownMenu.useMenuLabelContentProps

This type describes the props for `DropdownMenu.useMenuLabelContent`.
GRAVITY_TRANSLATION_BLOCK_101_END
### DropdownMenu.useMenuSeparatorContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_102_END
### DropdownMenu.useMenuSeparatorContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContent`.
GRAVITY_TRANSLATION_BLOCK_103_END
### DropdownMenu.useMenuItemContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_104_END
### DropdownMenu.useMenuItemContentProps

This type describes the props for `DropdownMenu.useMenuItemContent`.
GRAVITY_TRANSLATION_BLOCK_105_END
### DropdownMenu.useMenuCheckboxItemContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_106_END
### DropdownMenu.useMenuCheckboxItemContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContent`.
GRAVITY_TRANSLATION_BLOCK_107_END
### DropdownMenu.useMenuRadioItemContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_108_END
### DropdownMenu.useMenuRadioItemContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContent`.
GRAVITY_TRANSLATION_BLOCK_109_END
### DropdownMenu.useMenuSubContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_110_END
### DropdownMenu.useMenuSubContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_111_END
### DropdownMenu.useMenuContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_112_END
### DropdownMenu.useMenuContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_113_END
### DropdownMenu.useMenuTriggerContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_114_END
### DropdownMenu.useMenuTriggerContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContent`.
GRAVITY_TRANSLATION_BLOCK_115_END
### DropdownMenu.useMenuLabelContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_116_END
### DropdownMenu.useMenuLabelContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContent`.
GRAVITY_TRANSLATION_BLOCK_117_END
### DropdownMenu.useMenuSeparatorContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_118_END
### DropdownMenu.useMenuSeparatorContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContent`.
GRAVITY_TRANSLATION_BLOCK_119_END
### DropdownMenu.useMenuItemContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_120_END
### DropdownMenu.useMenuItemContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContent`.
GRAVITY_TRANSLATION_BLOCK_121_END
### DropdownMenu.useMenuCheckboxItemContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_122_END
### DropdownMenu.useMenuCheckboxItemContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContent`.
GRAVITY_TRANSLATION_BLOCK_123_END
### DropdownMenu.useMenuRadioItemContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_124_END
### DropdownMenu.useMenuRadioItemContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContent`.
GRAVITY_TRANSLATION_BLOCK_125_END
### DropdownMenu.useMenuSubTriggerContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_126_END
### DropdownMenu.useMenuSubTriggerContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContent`.
GRAVITY_TRANSLATION_BLOCK_127_END
### DropdownMenu.useMenuSubContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_128_END
### DropdownMenu.useMenuSubContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_129_END
### DropdownMenu.useMenuContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_130_END
### DropdownMenu.useMenuContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_131_END
### DropdownMenu.useMenuTriggerContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_132_END
### DropdownMenu.useMenuTriggerContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_133_END
### DropdownMenu.useMenuLabelContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_134_END
### DropdownMenu.useMenuLabelContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_135_END
### DropdownMenu.useMenuSeparatorContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_136_END
### DropdownMenu.useMenuSeparatorContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_137_END
### DropdownMenu.useMenuItemContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_138_END
### DropdownMenu.useMenuItemContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_139_END
### DropdownMenu.useMenuCheckboxItemContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_140_END
### DropdownMenu.useMenuCheckboxItemContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_141_END
### DropdownMenu.useMenuRadioItemContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_142_END
### DropdownMenu.useMenuRadioItemContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_143_END
### DropdownMenu.useMenuSubTriggerContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_144_END
### DropdownMenu.useMenuSubTriggerContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_145_END
### DropdownMenu.useMenuSubContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_146_END
### DropdownMenu.useMenuSubContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_147_END
### DropdownMenu.useMenuContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_148_END
### DropdownMenu.useMenuContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_149_END
### DropdownMenu.useMenuTriggerContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_150_END
### DropdownMenu.useMenuTriggerContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_151_END
### DropdownMenu.useMenuLabelContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_152_END
### DropdownMenu.useMenuLabelContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_153_END
### DropdownMenu.useMenuSeparatorContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_154_END
### DropdownMenu.useMenuSeparatorContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_155_END
### DropdownMenu.useMenuItemContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_156_END
### DropdownMenu.useMenuItemContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_157_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_158_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_159_END
### DropdownMenu.useMenuRadioItemContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_160_END
### DropdownMenu.useMenuRadioItemContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_161_END
### DropdownMenu.useMenuSubTriggerContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_162_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_163_END
### DropdownMenu.useMenuSubContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_164_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_165_END
### DropdownMenu.useMenuContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_166_END
### DropdownMenu.useMenuContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_167_END
### DropdownMenu.useMenuTriggerContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_168_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_169_END
### DropdownMenu.useMenuLabelContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_170_END
### DropdownMenu.useMenuLabelContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_171_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_172_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_173_END
### DropdownMenu.useMenuItemContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_174_END
### DropdownMenu.useMenuItemContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_175_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_176_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_177_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_178_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_179_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_180_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_181_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_182_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_183_END
### DropdownMenu.useMenuContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_184_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_185_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_186_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_187_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_188_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_189_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_190_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_191_END
### DropdownMenu.useMenuItemContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_192_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_193_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_194_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_195_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_196_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_197_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_198_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_199_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_200_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_201_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_202_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_203_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_204_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_205_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_206_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_207_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_208_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_209_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_210_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_211_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_212_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_213_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_214_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_215_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_216_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_217_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_218_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_219_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_220_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_221_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_222_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_223_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_224_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_225_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_226_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_227_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_228_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_229_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_230_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_231_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_232_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_233_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_234_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_235_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_236_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_237_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_238_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_239_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_240_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_241_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_242_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_243_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_244_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_245_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_246_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_247_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_248_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_249_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_250_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_251_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_252_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_253_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_254_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_255_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_256_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_257_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_258_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_259_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_260_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_261_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_262_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_263_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_264_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_265_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_266_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_267_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_268_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_269_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_270_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_271_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_272_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_273_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_274_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_275_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_276_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_277_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_278_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_279_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_280_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_281_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_282_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_283_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_284_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_285_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_286_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_287_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_288_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_289_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_290_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_291_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_292_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_293_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_294_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_295_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_296_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_297_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_298_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_299_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_300_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_301_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_302_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_303_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_304_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_305_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_306_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_307_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_308_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_309_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_310_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_311_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_312_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_313_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_314_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_315_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_316_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_317_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_318_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_319_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_320_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_321_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_322_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_323_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_324_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_325_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_326_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_327_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_328_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_329_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_330_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_331_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_332_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_333_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_334_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_335_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_336_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_337_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_338_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_339_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_340_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_341_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_342_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_343_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_344_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_345_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_346_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_347_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_348_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_349_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_350_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_351_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_352_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_353_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_354_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_355_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_356_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_357_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_358_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_359_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_360_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_361_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_362_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_363_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_364_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_365_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_366_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_367_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_368_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_369_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_370_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_371_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_372_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_373_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_374_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_375_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_376_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_377_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_378_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_379_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_380_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_381_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_382_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_383_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_384_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_385_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_386_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_387_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_388_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_389_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_390_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_391_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_392_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_393_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_394_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_395_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_396_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_397_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_398_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_399_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_400_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_401_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_402_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_403_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_404_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_405_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_406_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_407_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_408_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_409_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_410_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_411_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_412_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_413_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_414_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_415_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_416_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_417_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_418_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_419_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_420_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_421_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_422_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_423_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_424_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_425_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_426_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_427_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_428_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_429_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_430_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_431_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_432_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_433_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_434_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_435_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_436_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_437_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_438_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_439_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_440_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_441_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_442_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_443_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_444_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_445_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_446_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_447_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_448_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_449_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_450_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_451_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_452_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_453_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_454_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_455_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_456_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_457_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_458_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_459_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_460_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_461_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_462_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_463_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_464_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_465_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_466_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_467_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_468_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_469_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_470_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_471_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_472_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_473_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_474_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_475_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_476_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_477_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_478_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_479_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_480_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_481_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_482_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_483_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_484_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_485_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_486_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_487_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_488_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_489_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_490_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_491_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_492_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_493_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_494_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_495_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_496_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_497_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_498_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_499_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_500_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_501_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_502_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_503_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_504_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_505_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_506_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_507_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_508_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_509_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_510_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_511_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_512_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_513_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_514_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_515_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_516_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_517_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_518_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_519_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_520_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_521_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_522_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_523_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_524_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_525_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_526_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_527_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_528_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_529_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_530_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_531_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_532_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_533_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_534_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_535_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_536_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_537_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_538_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_539_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_540_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_541_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_542_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_543_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_544_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_545_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_546_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_547_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_548_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_549_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_550_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_551_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_552_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_553_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_554_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_555_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_556_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_557_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_558_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_559_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_560_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_561_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_562_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_563_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_564_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_565_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_566_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_567_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_568_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_569_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_570_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_571_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_572_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_573_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_574_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_575_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_576_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_577_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_578_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_579_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_580_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_581_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_582_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_583_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_584_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_585_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_586_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_587_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_588_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_589_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_590_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_591_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_592_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_593_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_594_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_595_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_596_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_597_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_598_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_599_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_600_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_601_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_602_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_603_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_604_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_605_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_606_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_607_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_608_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_609_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_610_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_611_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_612_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_613_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_614_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_615_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_616_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_617_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_618_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_619_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_620_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_621_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_622_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_623_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_624_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_625_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_626_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_627_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_628_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_629_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_630_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_631_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_632_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_633_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_634_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_635_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_636_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_637_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_638_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_639_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_640_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_641_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_642_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_643_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_644_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_645_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_646_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_647_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_648_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_649_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_650_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_651_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_652_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_653_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_654_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_655_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_656_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_657_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_658_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_659_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_660_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_661_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_662_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_663_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_664_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_665_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_666_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_667_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_668_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_669_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_670_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_671_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_672_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_673_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_674_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_675_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_676_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_677_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_678_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_679_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_680_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_681_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_682_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_683_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_684_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_685_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_686_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_687_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_688_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_689_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_690_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_691_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_692_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_693_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_694_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_695_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_696_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_697_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_698_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_699_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_700_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_701_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_702_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_703_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_704_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_705_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_706_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_707_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_708_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_709_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_710_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_711_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_712_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_713_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_714_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_715_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_716_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_717_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_718_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_719_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_720_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_721_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_722_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_723_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_724_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_725_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_726_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_727_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_728_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_729_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_730_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_731_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_732_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_733_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_734_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_735_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_736_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_737_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_738_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_739_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_740_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_741_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_742_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_743_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_744_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_745_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_746_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_747_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_748_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_749_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_750_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_751_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_752_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_753_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_754_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_755_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_756_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_757_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_758_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_759_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_760_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_761_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_762_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_763_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_764_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_765_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_766_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_767_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_768_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_769_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_770_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_771_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_772_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_773_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_774_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_775_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_776_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_777_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_778_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_779_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_780_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_781_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_782_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_783_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_784_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_785_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_786_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_787_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_788_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_789_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_790_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_791_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_792_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_793_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_794_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_795_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_796_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_797_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_798_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_799_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_800_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_801_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_802_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_803_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_804_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_805_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_806_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_807_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_808_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_809_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_810_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_811_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_812_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_813_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_814_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_815_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_816_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_817_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_818_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_819_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_820_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_821_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_822_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_823_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_824_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_825_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_826_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_827_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_828_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_829_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_830_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_831_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_832_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_833_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_834_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_835_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_836_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_837_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_838_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_839_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_840_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_841_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_842_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_843_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_844_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_845_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_846_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_847_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_848_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_849_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_850_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_851_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_852_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_853_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_854_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_855_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_856_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_857_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_858_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_859_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_860_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_861_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_862_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_863_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_864_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_865_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_866_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_867_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_868_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_869_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_870_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_871_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_872_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_873_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_874_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_875_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_876_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_877_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_878_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_879_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_880_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_881_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_882_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_883_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_884_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_885_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_886_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_887_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_888_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_889_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_890_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_891_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_892_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_893_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_894_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_895_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_896_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_897_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_898_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_899_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_900_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_901_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_902_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_903_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_904_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_905_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_906_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_907_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_908_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_909_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_910_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_911_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_912_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_913_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_914_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_915_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_916_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_917_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_918_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_919_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_920_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_921_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_922_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_923_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_924_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_925_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_926_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_927_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_928_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_929_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_930_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_931_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_932_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_933_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_934_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_935_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_936_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_937_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_938_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_939_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_940_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_941_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_942_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_943_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_944_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_945_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_946_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_947_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_948_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_949_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_950_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_951_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_952_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_953_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_954_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_955_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_956_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_957_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_958_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_959_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_960_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_961_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_962_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_963_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_964_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_965_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_966_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_967_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_968_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_969_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_970_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_971_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_972_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_973_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_974_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_975_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_976_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_977_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_978_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_979_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_980_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_981_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_982_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_983_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_984_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_985_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_986_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_987_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_988_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_989_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_990_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_991_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_992_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_993_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_994_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_995_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_996_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_997_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_998_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_999_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_1000_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1001_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_1002_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1003_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_1004_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1005_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_1006_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1007_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_1008_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1009_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_1010_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1011_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_1012_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1013_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_1014_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1015_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_1016_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1017_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_1018_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1019_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_1020_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1021_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_1022_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1023_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_1024_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1025_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_1026_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1027_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_1028_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1029_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_1030_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1031_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_1032_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1033_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_1034_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1035_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_1036_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1037_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_1038_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1039_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_1040_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1041_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_1042_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1043_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_1044_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1045_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_1046_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1047_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_1048_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1049_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_1050_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1051_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_1052_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1053_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_1054_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1055_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_1056_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1057_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_1058_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1059_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_1060_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1061_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_1062_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1063_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_1064_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1065_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_1066_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1067_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_1068_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1069_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_1070_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1071_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_1072_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1073_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_1074_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1075_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_1076_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1077_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_1078_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1079_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_1080_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1081_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_1082_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1083_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_1084_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1085_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_1086_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1087_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_1088_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1089_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_1090_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1091_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_1092_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1093_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_1094_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1095_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_1096_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1097_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_1098_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1099_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_1100_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1101_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_1102_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1103_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_1104_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1105_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_1106_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1107_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_1108_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1109_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_1110_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1111_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_1112_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1113_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_1114_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1115_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_1116_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1117_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_1118_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1119_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_1120_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1121_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_1122_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1123_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_1124_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1125_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_1126_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1127_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_1128_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1129_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_1130_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1131_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_1132_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1133_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_1134_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1135_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_1136_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1137_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_1138_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1139_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_1140_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1141_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_1142_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1143_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_1144_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1145_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_1146_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1147_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_1148_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1149_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_1150_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1151_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_1152_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1153_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_1154_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1155_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_1156_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1157_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_1158_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1159_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_1160_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1161_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_1162_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1163_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_1164_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1165_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_1166_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1167_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_1168_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1169_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_1170_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1171_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_1172_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1173_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_1174_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1175_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_1176_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1177_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_1178_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1179_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_1180_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1181_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_1182_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1183_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_1184_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1185_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_1186_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1187_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_1188_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1189_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_1190_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1191_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_1192_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1193_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_1194_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1195_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_1196_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1197_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_1198_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1199_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_1200_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1201_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_1202_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1203_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_1204_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1205_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_1206_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1207_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubContent`'s content state.
GRAVITY_TRANSLATION_BLOCK_1208_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1209_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Content`'s content state.
GRAVITY_TRANSLATION_BLOCK_1210_END
### DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1211_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Trigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_1212_END
### DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1213_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Label`'s content state.
GRAVITY_TRANSLATION_BLOCK_1214_END
### DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuLabelContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1215_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Separator`'s content state.
GRAVITY_TRANSLATION_BLOCK_1216_END
### DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSeparatorContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1217_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.Item`'s content state.
GRAVITY_TRANSLATION_BLOCK_1218_END
### DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuItemContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1219_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.CheckboxItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_1220_END
### DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuCheckboxItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1221_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.RadioItem`'s content state.
GRAVITY_TRANSLATION_BLOCK_1222_END
### DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuRadioItemContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1223_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentContent

This hook returns the `DropdownMenu.SubTrigger`'s content state.
GRAVITY_TRANSLATION_BLOCK_1224_END
### DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContentProps

This type describes the props for `DropdownMenu.useMenuSubTriggerContentContentContentContentContentContentContentContentContentContent`.
GRAVITY_TRANSLATION_BLOCK_1225_END
### DropdownMenu.useMenuSubContentContentContentContentContentContentContentContent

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