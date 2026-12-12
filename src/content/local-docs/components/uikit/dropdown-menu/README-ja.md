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
| `icon`                     | デフォルトの `switcher` のアイコン。                                                                       |                 `React.ReactNode`                  | 省略記号アイコン |
| `size`                     | デフォルトの `switcher` とメニューの両方に適用されます。                                                               |            `'s' \| 'm' \| 'l' \| 'xl'`             |     `'m'`     |
| `disabled`                 | このプロパティを `true` に設定すると、`switcher` ボタンが無効になり、メニューが開かなくなります。                                                              |                     `boolean`                      |               |
| `renderSwitcher`           | メニューのトグルコントロールのレンダリング関数。                                                                   |                 `React.ReactNode`                  |               |
| `switcherWrapperClassName` | `switcher` の親コンポーネントの `className` プロパティの値。                                                              |                      `string`                      |               |
| `defaultSwitcherProps`     | デフォルトの `switcher` プロパティ。                                                                     |                   `ButtonProps`                    |               |
| `defaultSwitcherClassName` | デフォルトの `switcher` の `className` プロパティの値。                                                              |                      `string`                      |               |
| `menuProps`                | デフォルトのドロップダウンメニューポップアッププロパティをオーバーライドします。                                                                   |                    `MenuProps`                     |               |
| `popupProps`               | デフォルトのポップアッププロパティをオーバーライドします。                                                                   |                    `PopupProps`                    |               |
| `open`                     | ドロップダウンメニューの表示を切り替えます。                                                                     |                     `boolean`                      |               |
| `onOpenToggle`             | メニューが開閉されたときに呼び出されます。                                                                     |                    `() => void`                    |               |
| `onSwitcherClick`          | `switcher` がクリックされたときに呼び出されます。                                                                   |       `React.MouseEventHandler<HTMLElement>`       |               |
| `hideOnScroll`             | 親要素がスクロールされたときにメニューを非表示にするかどうかを指定します。                                                                   |                     `boolean`                      |    `true`     |
| `children`                 | メニューポップアップ内のカスタムコンテンツ。                                                                   |                 `React.ReactNode`                  |               |

### DropdownMenuItem

この型は、個々のドロップダウンメニュー項目を表します。
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This type describes a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenu.Item

This type describes individual dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu.Separator

This type describes a separator in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.Trigger

This type describes the trigger for a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.Content

This type describes the content of a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.CheckboxItem

This type describes a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenu.RadioItem

This type describes a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenu.Sub

This type describes a submenu in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenu.SubTrigger

This type describes the trigger for a submenu in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenu.SubContent

This type describes the content of a submenu in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenu.Group

This type describes a group of items in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenu.Label

This type describes a label for a group of items in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenu.Shortcut

This type describes a shortcut for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenu.Portal

This type describes a portal for a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_15_END
### DropdownMenu.Root

This type describes the root of a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenu.useMenuPosition

This hook is used to position the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenu.useMenuState

This hook is used to manage the state of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenu.useMenuItem

This hook is used to manage the state of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenu.useMenuTrigger

This hook is used to manage the state of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenu.useMenuContent

This hook is used to manage the state of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenu.useMenuCheckboxItem

This hook is used to manage the state of a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenu.useMenuRadioItem

This hook is used to manage the state of a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenu.useMenuSub

This hook is used to manage the state of a submenu in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenu.useMenuSubTrigger

This hook is used to manage the state of a submenu trigger in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenu.useMenuSubContent

This hook is used to manage the state of a submenu content in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenu.useMenuGroup

This hook is used to manage the state of a group of items in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenu.useMenuLabel

This hook is used to manage the state of a label for a group of items in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenu.useMenuShortcut

This hook is used to manage the state of a shortcut for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_29_END
### DropdownMenu.useMenuPortal

This hook is used to manage the state of a portal for a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_30_END
### DropdownMenu.useMenuRoot

This hook is used to manage the state of the root of a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_31_END
### DropdownMenu.RootProps

Props for the root of a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_32_END
### DropdownMenu.TriggerProps

Props for the trigger of a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_33_END
### DropdownMenu.ContentProps

Props for the content of a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_34_END
### DropdownMenu.ItemProps

Props for an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_35_END
### DropdownMenu.SeparatorProps

Props for a separator in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_36_END
### DropdownMenu.CheckboxItemProps

Props for a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_37_END
### DropdownMenu.RadioItemProps

Props for a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_38_END
### DropdownMenu.SubProps

Props for a submenu in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_39_END
### DropdownMenu.SubTriggerProps

Props for the trigger of a submenu in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_40_END
### DropdownMenu.SubContentProps

Props for the content of a submenu in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_41_END
### DropdownMenu.GroupProps

Props for a group of items in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_42_END
### DropdownMenu.LabelProps

Props for a label for a group of items in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_43_END
### DropdownMenu.ShortcutProps

Props for a shortcut for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_44_END
### DropdownMenu.PortalProps

Props for a portal for a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_45_END
### DropdownMenu.useMenuPositionProps

Props for the `useMenuPosition` hook.
GRAVITY_TRANSLATION_BLOCK_46_END
### DropdownMenu.useMenuStateProps

Props for the `useMenuState` hook.
GRAVITY_TRANSLATION_BLOCK_47_END
### DropdownMenu.useMenuItemProps

Props for the `useMenuItem` hook.
GRAVITY_TRANSLATION_BLOCK_48_END
### DropdownMenu.useMenuTriggerProps

Props for the `useMenuTrigger` hook.
GRAVITY_TRANSLATION_BLOCK_49_END
### DropdownMenu.useMenuContentProps

Props for the `useMenuContent` hook.
GRAVITY_TRANSLATION_BLOCK_50_END
### DropdownMenu.useMenuCheckboxItemProps

Props for the `useMenuCheckboxItem` hook.
GRAVITY_TRANSLATION_BLOCK_51_END
### DropdownMenu.useMenuRadioItemProps

Props for the `useMenuRadioItem` hook.
GRAVITY_TRANSLATION_BLOCK_52_END
### DropdownMenu.useMenuSubProps

Props for the `useMenuSub` hook.
GRAVITY_TRANSLATION_BLOCK_53_END
### DropdownMenu.useMenuSubTriggerProps

Props for the `useMenuSubTrigger` hook.
GRAVITY_TRANSLATION_BLOCK_54_END
### DropdownMenu.useMenuSubContentProps

Props for the `useMenuSubContent` hook.
GRAVITY_TRANSLATION_BLOCK_55_END
### DropdownMenu.useMenuGroupProps

Props for the `useMenuGroup` hook.
GRAVITY_TRANSLATION_BLOCK_56_END
### DropdownMenu.useMenuLabelProps

Props for the `useMenuLabel` hook.
GRAVITY_TRANSLATION_BLOCK_57_END
### DropdownMenu.useMenuShortcutProps

Props for the `useMenuShortcut` hook.
GRAVITY_TRANSLATION_BLOCK_58_END
### DropdownMenu.useMenuPortalProps

Props for the `useMenuPortal` hook.
GRAVITY_TRANSLATION_BLOCK_59_END
### DropdownMenu.useMenuRootProps

Props for the `useMenuRoot` hook.
GRAVITY_TRANSLATION_BLOCK_60_END
### DropdownMenu.useMenuPositionReturn

Return value of the `useMenuPosition` hook.
GRAVITY_TRANSLATION_BLOCK_61_END
### DropdownMenu.useMenuStateReturn

Return value of the `useMenuState` hook.
GRAVITY_TRANSLATION_BLOCK_62_END
### DropdownMenu.useMenuItemReturn

Return value of the `useMenuItem` hook.
GRAVITY_TRANSLATION_BLOCK_63_END
### DropdownMenu.useMenuTriggerReturn

Return value of the `useMenuTrigger` hook.
GRAVITY_TRANSLATION_BLOCK_64_END
### DropdownMenu.useMenuContentReturn

Return value of the `useMenuContent` hook.
GRAVITY_TRANSLATION_BLOCK_65_END
### DropdownMenu.useMenuCheckboxItemReturn

Return value of the `useMenuCheckboxItem` hook.
GRAVITY_TRANSLATION_BLOCK_66_END
### DropdownMenu.useMenuRadioItemReturn

Return value of the `useMenuRadioItem` hook.
GRAVITY_TRANSLATION_BLOCK_67_END
### DropdownMenu.useMenuSubReturn

Return value of the `useMenuSub` hook.
GRAVITY_TRANSLATION_BLOCK_68_END
### DropdownMenu.useMenuSubTriggerReturn

Return value of the `useMenuSubTrigger` hook.
GRAVITY_TRANSLATION_BLOCK_69_END
### DropdownMenu.useMenuSubContentReturn

Return value of the `useMenuSubContent` hook.
GRAVITY_TRANSLATION_BLOCK_70_END
### DropdownMenu.useMenuGroupReturn

Return value of the `useMenuGroup` hook.
GRAVITY_TRANSLATION_BLOCK_71_END
### DropdownMenu.useMenuLabelReturn

Return value of the `useMenuLabel` hook.
GRAVITY_TRANSLATION_BLOCK_72_END
### DropdownMenu.useMenuShortcutReturn

Return value of the `useMenuShortcut` hook.
GRAVITY_TRANSLATION_BLOCK_73_END
### DropdownMenu.useMenuPortalReturn

Return value of the `useMenuPortal` hook.
GRAVITY_TRANSLATION_BLOCK_74_END
### DropdownMenu.useMenuRootReturn

Return value of the `useMenuRoot` hook.
GRAVITY_TRANSLATION_BLOCK_75_END
### DropdownMenu.useMenuPositionArg

Argument for the `useMenuPosition` hook.
GRAVITY_TRANSLATION_BLOCK_76_END
### DropdownMenu.useMenuStateArg

Argument for the `useMenuState` hook.
GRAVITY_TRANSLATION_BLOCK_77_END
### DropdownMenu.useMenuItemArg

Argument for the `useMenuItem` hook.
GRAVITY_TRANSLATION_BLOCK_78_END
### DropdownMenu.useMenuTriggerArg

Argument for the `useMenuTrigger` hook.
GRAVITY_TRANSLATION_BLOCK_79_END
### DropdownMenu.useMenuContentArg

Argument for the `useMenuContent` hook.
GRAVITY_TRANSLATION_BLOCK_80_END
### DropdownMenu.useMenuCheckboxItemArg

Argument for the `useMenuCheckboxItem` hook.
GRAVITY_TRANSLATION_BLOCK_81_END
### DropdownMenu.useMenuRadioItemArg

Argument for the `useMenuRadioItem` hook.
GRAVITY_TRANSLATION_BLOCK_82_END
### DropdownMenu.useMenuSubArg

Argument for the `useMenuSub` hook.
GRAVITY_TRANSLATION_BLOCK_83_END
### DropdownMenu.useMenuSubTriggerArg

Argument for the `useMenuSubTrigger` hook.
GRAVITY_TRANSLATION_BLOCK_84_END
### DropdownMenu.useMenuSubContentArg

Argument for the `useMenuSubContent` hook.
GRAVITY_TRANSLATION_BLOCK_85_END
### DropdownMenu.useMenuGroupArg

Argument for the `useMenuGroup` hook.
GRAVITY_TRANSLATION_BLOCK_86_END
### DropdownMenu.useMenuLabelArg

Argument for the `useMenuLabel` hook.
GRAVITY_TRANSLATION_BLOCK_87_END
### DropdownMenu.useMenuShortcutArg

Argument for the `useMenuShortcut` hook.
GRAVITY_TRANSLATION_BLOCK_88_END
### DropdownMenu.useMenuPortalArg

Argument for the `useMenuPortal` hook.
GRAVITY_TRANSLATION_BLOCK_89_END
### DropdownMenu.useMenuRootArg

Argument for the `useMenuRoot` hook.
GRAVITY_TRANSLATION_BLOCK_90_END
### DropdownMenu.useMenuPositionArgObject

Object argument for the `useMenuPosition` hook.
GRAVITY_TRANSLATION_BLOCK_91_END
### DropdownMenu.useMenuStateArgObject

Object argument for the `useMenuState` hook.
GRAVITY_TRANSLATION_BLOCK_92_END
### DropdownMenu.useMenuItemArgObject

Object argument for the `useMenuItem` hook.
GRAVITY_TRANSLATION_BLOCK_93_END
### DropdownMenu.useMenuTriggerArgObject

Object argument for the `useMenuTrigger` hook.
GRAVITY_TRANSLATION_BLOCK_94_END
### DropdownMenu.useMenuContentArgObject

Object argument for the `useMenuContent` hook.
GRAVITY_TRANSLATION_BLOCK_95_END
### DropdownMenu.useMenuCheckboxItemArgObject

Object argument for the `useMenuCheckboxItem` hook.
GRAVITY_TRANSLATION_BLOCK_96_END
### DropdownMenu.useMenuRadioItemArgObject

Object argument for the `useMenuRadioItem` hook.
GRAVITY_TRANSLATION_BLOCK_97_END
### DropdownMenu.useMenuSubArgObject

Object argument for the `useMenuSub` hook.
GRAVITY_TRANSLATION_BLOCK_98_END
### DropdownMenu.useMenuSubTriggerArgObject

Object argument for the `useMenuSubTrigger` hook.
GRAVITY_TRANSLATION_BLOCK_99_END
### DropdownMenu.useMenuSubContentArgObject

Object argument for the `useMenuSubContent` hook.
GRAVITY_TRANSLATION_BLOCK_100_END
### DropdownMenu.useMenuGroupArgObject

Object argument for the `useMenuGroup` hook.
GRAVITY_TRANSLATION_BLOCK_101_END
### DropdownMenu.useMenuLabelArgObject

Object argument for the `useMenuLabel` hook.
GRAVITY_TRANSLATION_BLOCK_102_END
### DropdownMenu.useMenuShortcutArgObject

Object argument for the `useMenuShortcut` hook.
GRAVITY_TRANSLATION_BLOCK_103_END
### DropdownMenu.useMenuPortalArgObject

Object argument for the `useMenuPortal` hook.
GRAVITY_TRANSLATION_BLOCK_104_END
### DropdownMenu.useMenuRootArgObject

Object argument for the `useMenuRoot` hook.
GRAVITY_TRANSLATION_BLOCK_105_END
### DropdownMenu.useMenuPositionArgObjectWithDefaults

Object argument for the `useMenuPosition` hook with defaults.
GRAVITY_TRANSLATION_BLOCK_106_END
### DropdownMenu.useMenuStateArgObjectWithDefaults

Object argument for the `useMenuState` hook with defaults.
GRAVITY_TRANSLATION_BLOCK_107_END
### DropdownMenu.useMenuItemArgObjectWithDefaults

Object argument for the `useMenuItem` hook with defaults.
GRAVITY_TRANSLATION_BLOCK_108_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaults

Object argument for the `useMenuTrigger` hook with defaults.
GRAVITY_TRANSLATION_BLOCK_109_END
### DropdownMenu.useMenuContentArgObjectWithDefaults

Object argument for the `useMenuContent` hook with defaults.
GRAVITY_TRANSLATION_BLOCK_110_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaults

Object argument for the `useMenuCheckboxItem` hook with defaults.
GRAVITY_TRANSLATION_BLOCK_111_END
### DropdownMenu.useMenuRadioItemArgObjectWithDefaults

Object argument for the `useMenuRadioItem` hook with defaults.
GRAVITY_TRANSLATION_BLOCK_112_END
### DropdownMenu.useMenuSubArgObjectWithDefaults

Object argument for the `useMenuSub` hook with defaults.
GRAVITY_TRANSLATION_BLOCK_113_END
### DropdownMenu.useMenuSubTriggerArgObjectWithDefaults

Object argument for the `useMenuSubTrigger` hook with defaults.
GRAVITY_TRANSLATION_BLOCK_114_END
### DropdownMenu.useMenuSubContentArgObjectWithDefaults

Object argument for the `useMenuSubContent` hook with defaults.
GRAVITY_TRANSLATION_BLOCK_115_END
### DropdownMenu.useMenuGroupArgObjectWithDefaults

Object argument for the `useMenuGroup` hook with defaults.
GRAVITY_TRANSLATION_BLOCK_116_END
### DropdownMenu.useMenuLabelArgObjectWithDefaults

Object argument for the `useMenuLabel` hook with defaults.
GRAVITY_TRANSLATION_BLOCK_117_END
### DropdownMenu.useMenuShortcutArgObjectWithDefaults

Object argument for the `useMenuShortcut` hook with defaults.
GRAVITY_TRANSLATION_BLOCK_118_END
### DropdownMenu.useMenuPortalArgObjectWithDefaults

Object argument for the `useMenuPortal` hook with defaults.
GRAVITY_TRANSLATION_BLOCK_119_END
### DropdownMenu.useMenuRootArgObjectWithDefaults

Object argument for the `useMenuRoot` hook with defaults.
GRAVITY_TRANSLATION_BLOCK_120_END
### DropdownMenu.useMenuPositionReturnObject

Object return value of the `useMenuPosition` hook.
GRAVITY_TRANSLATION_BLOCK_121_END
### DropdownMenu.useMenuStateReturnObject

Object return value of the `useMenuState` hook.
GRAVITY_TRANSLATION_BLOCK_122_END
### DropdownMenu.useMenuItemReturnObject

Object return value of the `useMenuItem` hook.
GRAVITY_TRANSLATION_BLOCK_123_END
### DropdownMenu.useMenuTriggerReturnObject

Object return value of the `useMenuTrigger` hook.
GRAVITY_TRANSLATION_BLOCK_124_END
### DropdownMenu.useMenuContentReturnObject

Object return value of the `useMenuContent` hook.
GRAVITY_TRANSLATION_BLOCK_125_END
### DropdownMenu.useMenuCheckboxItemReturnObject

Object return value of the `useMenuCheckboxItem` hook.
GRAVITY_TRANSLATION_BLOCK_126_END
### DropdownMenu.useMenuRadioItemReturnObject

Object return value of the `useMenuRadioItem` hook.
GRAVITY_TRANSLATION_BLOCK_127_END
### DropdownMenu.useMenuSubReturnObject

Object return value of the `useMenuSub` hook.
GRAVITY_TRANSLATION_BLOCK_128_END
### DropdownMenu.useMenuSubTriggerReturnObject

Object return value of the `useMenuSubTrigger` hook.
GRAVITY_TRANSLATION_BLOCK_129_END
### DropdownMenu.useMenuSubContentReturnObject

Object return value of the `useMenuSubContent` hook.
GRAVITY_TRANSLATION_BLOCK_130_END
### DropdownMenu.useMenuGroupReturnObject

Object return value of the `useMenuGroup` hook.
GRAVITY_TRANSLATION_BLOCK_131_END
### DropdownMenu.useMenuLabelReturnObject

Object return value of the `useMenuLabel` hook.
GRAVITY_TRANSLATION_BLOCK_132_END
### DropdownMenu.useMenuShortcutReturnObject

Object return value of the `useMenuShortcut` hook.
GRAVITY_TRANSLATION_BLOCK_133_END
### DropdownMenu.useMenuPortalReturnObject

Object return value of the `useMenuPortal` hook.
GRAVITY_TRANSLATION_BLOCK_134_END
### DropdownMenu.useMenuRootReturnObject

Object return value of the `useMenuRoot` hook.
GRAVITY_TRANSLATION_BLOCK_135_END
### DropdownMenu.useMenuPositionArgObjectWithDefaultsAndReturnObject

Object argument for the `useMenuPosition` hook with defaults and return object.
GRAVITY_TRANSLATION_BLOCK_136_END
### DropdownMenu.useMenuStateArgObjectWithDefaultsAndReturnObject

Object argument for the `useMenuState` hook with defaults and return object.
GRAVITY_TRANSLATION_BLOCK_137_END
### DropdownMenu.useMenuItemArgObjectWithDefaultsAndReturnObject

Object argument for the `useMenuItem` hook with defaults and return object.
GRAVITY_TRANSLATION_BLOCK_138_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaultsAndReturnObject

Object argument for the `useMenuTrigger` hook with defaults and return object.
GRAVITY_TRANSLATION_BLOCK_139_END
### DropdownMenu.useMenuContentArgObjectWithDefaultsAndReturnObject

Object argument for the `useMenuContent` hook with defaults and return object.
GRAVITY_TRANSLATION_BLOCK_140_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaultsAndReturnObject

Object argument for the `useMenuCheckboxItem` hook with defaults and return object.
GRAVITY_TRANSLATION_BLOCK_141_END
### DropdownMenu.useMenuRadioItemArgObjectWithDefaultsAndReturnObject

Object argument for the `useMenuRadioItem` hook with defaults and return object.
GRAVITY_TRANSLATION_BLOCK_142_END
### DropdownMenu.useMenuSubArgObjectWithDefaultsAndReturnObject

Object argument for the `useMenuSub` hook with defaults and return object.
GRAVITY_TRANSLATION_BLOCK_143_END
### DropdownMenu.useMenuSubTriggerArgObjectWithDefaultsAndReturnObject

Object argument for the `useMenuSubTrigger` hook with defaults and return object.
GRAVITY_TRANSLATION_BLOCK_144_END
### DropdownMenu.useMenuSubContentArgObjectWithDefaultsAndReturnObject

Object argument for the `useMenuSubContent` hook with defaults and return object.
GRAVITY_TRANSLATION_BLOCK_145_END
### DropdownMenu.useMenuGroupArgObjectWithDefaultsAndReturnObject

Object argument for the `useMenuGroup` hook with defaults and return object.
GRAVITY_TRANSLATION_BLOCK_146_END
### DropdownMenu.useMenuLabelArgObjectWithDefaultsAndReturnObject

Object argument for the `useMenuLabel` hook with defaults and return object.
GRAVITY_TRANSLATION_BLOCK_147_END
### DropdownMenu.useMenuShortcutArgObjectWithDefaultsAndReturnObject

Object argument for the `useMenuShortcut` hook with defaults and return object.
GRAVITY_TRANSLATION_BLOCK_148_END
### DropdownMenu.useMenuPortalArgObjectWithDefaultsAndReturnObject

Object argument for the `useMenuPortal` hook with defaults and return object.
GRAVITY_TRANSLATION_BLOCK_149_END
### DropdownMenu.useMenuRootArgObjectWithDefaultsAndReturnObject

Object argument for the `useMenuRoot` hook with defaults and return object.
GRAVITY_TRANSLATION_BLOCK_150_END
### DropdownMenu.useMenuPositionArgObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPosition` hook with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_151_END
### DropdownMenu.useMenuStateArgObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuState` hook with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_152_END
### DropdownMenu.useMenuItemArgObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuItem` hook with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_153_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuTrigger` hook with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_154_END
### DropdownMenu.useMenuContentArgObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuContent` hook with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_155_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuCheckboxItem` hook with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_156_END
### DropdownMenu.useMenuRadioItemArgObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRadioItem` hook with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_157_END
### DropdownMenu.useMenuSubArgObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSub` hook with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_158_END
### DropdownMenu.useMenuSubTriggerArgObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubTrigger` hook with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_159_END
### DropdownMenu.useMenuSubContentArgObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubContent` hook with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_160_END
### DropdownMenu.useMenuGroupArgObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuGroup` hook with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_161_END
### DropdownMenu.useMenuLabelArgObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuLabel` hook with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_162_END
### DropdownMenu.useMenuShortcutArgObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuShortcut` hook with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_163_END
### DropdownMenu.useMenuPortalArgObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPortal` hook with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_164_END
### DropdownMenu.useMenuRootArgObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRoot` hook with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_165_END
### DropdownMenu.useMenuPositionArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPosition` hook with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_166_END
### DropdownMenu.useMenuStateArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuState` hook with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_167_END
### DropdownMenu.useMenuItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuItem` hook with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_168_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuTrigger` hook with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_169_END
### DropdownMenu.useMenuContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuContent` hook with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_170_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuCheckboxItem` hook with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_171_END
### DropdownMenu.useMenuRadioItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRadioItem` hook with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_172_END
### DropdownMenu.useMenuSubArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSub` hook with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_173_END
### DropdownMenu.useMenuSubTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubTrigger` hook with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_174_END
### DropdownMenu.useMenuSubContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubContent` hook with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_175_END
### DropdownMenu.useMenuGroupArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuGroup` hook with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_176_END
### DropdownMenu.useMenuLabelArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuLabel` hook with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_177_END
### DropdownMenu.useMenuShortcutArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuShortcut` hook with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_178_END
### DropdownMenu.useMenuPortalArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPortal` hook with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_179_END
### DropdownMenu.useMenuRootArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRoot` hook with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_180_END
### DropdownMenu.useMenuPositionArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPosition` hook with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_181_END
### DropdownMenu.useMenuStateArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuState` hook with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_182_END
### DropdownMenu.useMenuItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_183_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_184_END
### DropdownMenu.useMenuContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_185_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuCheckboxItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_186_END
### DropdownMenu.useMenuRadioItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRadioItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_187_END
### DropdownMenu.useMenuSubArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSub` hook with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_188_END
### DropdownMenu.useMenuSubTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_189_END
### DropdownMenu.useMenuSubContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_190_END
### DropdownMenu.useMenuGroupArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuGroup` hook with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_191_END
### DropdownMenu.useMenuLabelArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuLabel` hook with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_192_END
### DropdownMenu.useMenuShortcutArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuShortcut` hook with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_193_END
### DropdownMenu.useMenuPortalArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPortal` hook with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_194_END
### DropdownMenu.useMenuRootArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRoot` hook with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_195_END
### DropdownMenu.useMenuPositionArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPosition` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_196_END
### DropdownMenu.useMenuStateArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuState` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_197_END
### DropdownMenu.useMenuItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_198_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_199_END
### DropdownMenu.useMenuContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_200_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuCheckboxItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_201_END
### DropdownMenu.useMenuRadioItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRadioItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_202_END
### DropdownMenu.useMenuSubArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSub` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_203_END
### DropdownMenu.useMenuSubTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_204_END
### DropdownMenu.useMenuSubContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_205_END
### DropdownMenu.useMenuGroupArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuGroup` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_206_END
### DropdownMenu.useMenuLabelArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuLabel` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_207_END
### DropdownMenu.useMenuShortcutArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuShortcut` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_208_END
### DropdownMenu.useMenuPortalArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPortal` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_209_END
### DropdownMenu.useMenuRootArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRoot` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_210_END
### DropdownMenu.useMenuPositionArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPosition` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_211_END
### DropdownMenu.useMenuStateArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuState` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_212_END
### DropdownMenu.useMenuItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_213_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_214_END
### DropdownMenu.useMenuContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_215_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuCheckboxItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_216_END
### DropdownMenu.useMenuRadioItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRadioItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_217_END
### DropdownMenu.useMenuSubArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSub` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_218_END
### DropdownMenu.useMenuSubTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_219_END
### DropdownMenu.useMenuSubContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_220_END
### DropdownMenu.useMenuGroupArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuGroup` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_221_END
### DropdownMenu.useMenuLabelArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuLabel` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_222_END
### DropdownMenu.useMenuShortcutArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuShortcut` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_223_END
### DropdownMenu.useMenuPortalArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPortal` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_224_END
### DropdownMenu.useMenuRootArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRoot` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_225_END
### DropdownMenu.useMenuPositionArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPosition` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_226_END
### DropdownMenu.useMenuStateArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuState` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_227_END
### DropdownMenu.useMenuItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_228_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_229_END
### DropdownMenu.useMenuContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_230_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuCheckboxItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_231_END
### DropdownMenu.useMenuRadioItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRadioItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_232_END
### DropdownMenu.useMenuSubArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSub` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_233_END
### DropdownMenu.useMenuSubTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_234_END
### DropdownMenu.useMenuSubContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_235_END
### DropdownMenu.useMenuGroupArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuGroup` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_236_END
### DropdownMenu.useMenuLabelArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuLabel` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_237_END
### DropdownMenu.useMenuShortcutArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuShortcut` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_238_END
### DropdownMenu.useMenuPortalArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPortal` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_239_END
### DropdownMenu.useMenuRootArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRoot` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_240_END
### DropdownMenu.useMenuPositionArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPosition` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_241_END
### DropdownMenu.useMenuStateArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuState` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_242_END
### DropdownMenu.useMenuItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_243_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_244_END
### DropdownMenu.useMenuContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_245_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuCheckboxItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_246_END
### DropdownMenu.useMenuRadioItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRadioItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_247_END
### DropdownMenu.useMenuSubArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSub` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_248_END
### DropdownMenu.useMenuSubTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_249_END
### DropdownMenu.useMenuSubContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_250_END
### DropdownMenu.useMenuGroupArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuGroup` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_251_END
### DropdownMenu.useMenuLabelArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuLabel` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_252_END
### DropdownMenu.useMenuShortcutArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuShortcut` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_253_END
### DropdownMenu.useMenuPortalArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPortal` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_254_END
### DropdownMenu.useMenuRootArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRoot` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_255_END
### DropdownMenu.useMenuPositionArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPosition` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_256_END
### DropdownMenu.useMenuStateArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuState` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_257_END
### DropdownMenu.useMenuItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_258_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_259_END
### DropdownMenu.useMenuContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_260_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuCheckboxItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_261_END
### DropdownMenu.useMenuRadioItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRadioItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_262_END
### DropdownMenu.useMenuSubArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSub` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_263_END
### DropdownMenu.useMenuSubTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_264_END
### DropdownMenu.useMenuSubContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_265_END
### DropdownMenu.useMenuGroupArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuGroup` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_266_END
### DropdownMenu.useMenuLabelArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuLabel` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_267_END
### DropdownMenu.useMenuShortcutArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuShortcut` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_268_END
### DropdownMenu.useMenuPortalArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPortal` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_269_END
### DropdownMenu.useMenuRootArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRoot` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_270_END
### DropdownMenu.useMenuPositionArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPosition` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_271_END
### DropdownMenu.useMenuStateArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuState` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_272_END
### DropdownMenu.useMenuItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_273_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_274_END
### DropdownMenu.useMenuContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_275_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuCheckboxItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_276_END
### DropdownMenu.useMenuRadioItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRadioItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_277_END
### DropdownMenu.useMenuSubArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSub` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_278_END
### DropdownMenu.useMenuSubTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_279_END
### DropdownMenu.useMenuSubContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_280_END
### DropdownMenu.useMenuGroupArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuGroup` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_281_END
### DropdownMenu.useMenuLabelArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuLabel` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_282_END
### DropdownMenu.useMenuShortcutArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuShortcut` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_283_END
### DropdownMenu.useMenuPortalArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPortal` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_284_END
### DropdownMenu.useMenuRootArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRoot` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_285_END
### DropdownMenu.useMenuPositionArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPosition` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_286_END
### DropdownMenu.useMenuStateArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuState` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_287_END
### DropdownMenu.useMenuItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_288_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_289_END
### DropdownMenu.useMenuContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_290_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuCheckboxItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_291_END
### DropdownMenu.useMenuRadioItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRadioItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_292_END
### DropdownMenu.useMenuSubArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSub` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_293_END
### DropdownMenu.useMenuSubTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_294_END
### DropdownMenu.useMenuSubContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_295_END
### DropdownMenu.useMenuGroupArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuGroup` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_296_END
### DropdownMenu.useMenuLabelArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuLabel` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_297_END
### DropdownMenu.useMenuShortcutArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuShortcut` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_298_END
### DropdownMenu.useMenuPortalArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPortal` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_299_END
### DropdownMenu.useMenuRootArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRoot` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_300_END
### DropdownMenu.useMenuPositionArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPosition` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_301_END
### DropdownMenu.useMenuStateArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuState` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_302_END
### DropdownMenu.useMenuItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_303_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_304_END
### DropdownMenu.useMenuContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_305_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuCheckboxItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_306_END
### DropdownMenu.useMenuRadioItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRadioItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_307_END
### DropdownMenu.useMenuSubArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSub` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_308_END
### DropdownMenu.useMenuSubTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_309_END
### DropdownMenu.useMenuSubContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_310_END
### DropdownMenu.useMenuGroupArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuGroup` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_311_END
### DropdownMenu.useMenuLabelArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuLabel` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_312_END
### DropdownMenu.useMenuShortcutArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuShortcut` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_313_END
### DropdownMenu.useMenuPortalArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPortal` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_314_END
### DropdownMenu.useMenuRootArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRoot` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_315_END
### DropdownMenu.useMenuPositionArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPosition` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_316_END
### DropdownMenu.useMenuStateArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuState` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_317_END
### DropdownMenu.useMenuItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_318_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_319_END
### DropdownMenu.useMenuContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_320_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuCheckboxItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_321_END
### DropdownMenu.useMenuRadioItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRadioItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_322_END
### DropdownMenu.useMenuSubArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSub` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_323_END
### DropdownMenu.useMenuSubTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_324_END
### DropdownMenu.useMenuSubContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_325_END
### DropdownMenu.useMenuGroupArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuGroup` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_326_END
### DropdownMenu.useMenuLabelArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuLabel` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_327_END
### DropdownMenu.useMenuShortcutArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuShortcut` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_328_END
### DropdownMenu.useMenuPortalArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPortal` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_329_END
### DropdownMenu.useMenuRootArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRoot` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_330_END
### DropdownMenu.useMenuPositionArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPosition` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_331_END
### DropdownMenu.useMenuStateArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuState` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_332_END
### DropdownMenu.useMenuItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_333_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_334_END
### DropdownMenu.useMenuContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_335_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuCheckboxItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_336_END
### DropdownMenu.useMenuRadioItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRadioItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_337_END
### DropdownMenu.useMenuSubArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSub` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_338_END
### DropdownMenu.useMenuSubTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_339_END
### DropdownMenu.useMenuSubContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_340_END
### DropdownMenu.useMenuGroupArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuGroup` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_341_END
### DropdownMenu.useMenuLabelArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuLabel` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_342_END
### DropdownMenu.useMenuShortcutArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuShortcut` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_343_END
### DropdownMenu.useMenuPortalArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPortal` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_344_END
### DropdownMenu.useMenuRootArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRoot` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_345_END
### DropdownMenu.useMenuPositionArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPosition` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_346_END
### DropdownMenu.useMenuStateArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuState` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_347_END
### DropdownMenu.useMenuItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_348_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_349_END
### DropdownMenu.useMenuContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_350_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuCheckboxItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_351_END
### DropdownMenu.useMenuRadioItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRadioItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_352_END
### DropdownMenu.useMenuSubArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSub` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_353_END
### DropdownMenu.useMenuSubTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_354_END
### DropdownMenu.useMenuSubContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_355_END
### DropdownMenu.useMenuGroupArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuGroup` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_356_END
### DropdownMenu.useMenuLabelArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuLabel` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_357_END
### DropdownMenu.useMenuShortcutArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuShortcut` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_358_END
### DropdownMenu.useMenuPortalArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPortal` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_359_END
### DropdownMenu.useMenuRootArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRoot` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_360_END
### DropdownMenu.useMenuPositionArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPosition` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_361_END
### DropdownMenu.useMenuStateArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuState` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_362_END
### DropdownMenu.useMenuItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_363_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_364_END
### DropdownMenu.useMenuContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_365_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuCheckboxItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_366_END
### DropdownMenu.useMenuRadioItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRadioItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_367_END
### DropdownMenu.useMenuSubArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSub` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_368_END
### DropdownMenu.useMenuSubTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_369_END
### DropdownMenu.useMenuSubContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_370_END
### DropdownMenu.useMenuGroupArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuGroup` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_371_END
### DropdownMenu.useMenuLabelArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuLabel` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_372_END
### DropdownMenu.useMenuShortcutArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuShortcut` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_373_END
### DropdownMenu.useMenuPortalArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPortal` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_374_END
### DropdownMenu.useMenuRootArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRoot` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_375_END
### DropdownMenu.useMenuPositionArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPosition` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_376_END
### DropdownMenu.useMenuStateArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuState` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_377_END
### DropdownMenu.useMenuItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_378_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_379_END
### DropdownMenu.useMenuContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_380_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuCheckboxItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_381_END
### DropdownMenu.useMenuRadioItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRadioItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_382_END
### DropdownMenu.useMenuSubArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSub` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_383_END
### DropdownMenu.useMenuSubTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_384_END
### DropdownMenu.useMenuSubContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_385_END
### DropdownMenu.useMenuGroupArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuGroup` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_386_END
### DropdownMenu.useMenuLabelArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuLabel` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_387_END
### DropdownMenu.useMenuShortcutArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuShortcut` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_388_END
### DropdownMenu.useMenuPortalArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPortal` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_389_END
### DropdownMenu.useMenuRootArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRoot` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_390_END
### DropdownMenu.useMenuPositionArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPosition` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_391_END
### DropdownMenu.useMenuStateArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuState` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_392_END
### DropdownMenu.useMenuItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_393_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_394_END
### DropdownMenu.useMenuContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_395_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuCheckboxItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_396_END
### DropdownMenu.useMenuRadioItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRadioItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_397_END
### DropdownMenu.useMenuSubArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSub` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_398_END
### DropdownMenu.useMenuSubTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_399_END
### DropdownMenu.useMenuSubContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_400_END
### DropdownMenu.useMenuGroupArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuGroup` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_401_END
### DropdownMenu.useMenuLabelArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuLabel` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_402_END
### DropdownMenu.useMenuShortcutArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuShortcut` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_403_END
### DropdownMenu.useMenuPortalArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPortal` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_404_END
### DropdownMenu.useMenuRootArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRoot` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_405_END
### DropdownMenu.useMenuPositionArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPosition` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_406_END
### DropdownMenu.useMenuStateArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuState` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_407_END
### DropdownMenu.useMenuItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_408_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_409_END
### DropdownMenu.useMenuContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_410_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuCheckboxItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_411_END
### DropdownMenu.useMenuRadioItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRadioItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_412_END
### DropdownMenu.useMenuSubArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSub` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_413_END
### DropdownMenu.useMenuSubTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_414_END
### DropdownMenu.useMenuSubContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_415_END
### DropdownMenu.useMenuGroupArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuGroup` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_416_END
### DropdownMenu.useMenuLabelArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuLabel` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_417_END
### DropdownMenu.useMenuShortcutArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuShortcut` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_418_END
### DropdownMenu.useMenuPortalArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPortal` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_419_END
### DropdownMenu.useMenuRootArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRoot` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_420_END
### DropdownMenu.useMenuPositionArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPosition` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_421_END
### DropdownMenu.useMenuStateArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuState` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_422_END
### DropdownMenu.useMenuItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_423_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_424_END
### DropdownMenu.useMenuContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_425_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuCheckboxItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_426_END
### DropdownMenu.useMenuRadioItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRadioItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_427_END
### DropdownMenu.useMenuSubArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSub` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_428_END
### DropdownMenu.useMenuSubTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_429_END
### DropdownMenu.useMenuSubContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_430_END
### DropdownMenu.useMenuGroupArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuGroup` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_431_END
### DropdownMenu.useMenuLabelArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuLabel` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_432_END
### DropdownMenu.useMenuShortcutArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuShortcut` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_433_END
### DropdownMenu.useMenuPortalArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPortal` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_434_END
### DropdownMenu.useMenuRootArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRoot` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_435_END
### DropdownMenu.useMenuPositionArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPosition` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_436_END
### DropdownMenu.useMenuStateArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuState` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_437_END
### DropdownMenu.useMenuItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_438_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_439_END
### DropdownMenu.useMenuContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_440_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuCheckboxItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_441_END
### DropdownMenu.useMenuRadioItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRadioItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_442_END
### DropdownMenu.useMenuSubArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSub` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_443_END
### DropdownMenu.useMenuSubTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_444_END
### DropdownMenu.useMenuSubContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_445_END
### DropdownMenu.useMenuGroupArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuGroup` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_446_END
### DropdownMenu.useMenuLabelArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuLabel` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_447_END
### DropdownMenu.useMenuShortcutArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuShortcut` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_448_END
### DropdownMenu.useMenuPortalArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPortal` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_449_END
### DropdownMenu.useMenuRootArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRoot` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_450_END
### DropdownMenu.useMenuPositionArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPosition` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_451_END
### DropdownMenu.useMenuStateArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuState` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_452_END
### DropdownMenu.useMenuItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_453_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_454_END
### DropdownMenu.useMenuContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_455_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuCheckboxItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_456_END
### DropdownMenu.useMenuRadioItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRadioItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_457_END
### DropdownMenu.useMenuSubArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSub` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_458_END
### DropdownMenu.useMenuSubTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_459_END
### DropdownMenu.useMenuSubContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_460_END
### DropdownMenu.useMenuGroupArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuGroup` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_461_END
### DropdownMenu.useMenuLabelArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuLabel` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_462_END
### DropdownMenu.useMenuShortcutArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuShortcut` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_463_END
### DropdownMenu.useMenuPortalArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPortal` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_464_END
### DropdownMenu.useMenuRootArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRoot` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_465_END
### DropdownMenu.useMenuPositionArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPosition` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_466_END
### DropdownMenu.useMenuStateArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuState` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_467_END
### DropdownMenu.useMenuItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_468_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_469_END
### DropdownMenu.useMenuContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_470_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuCheckboxItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_471_END
### DropdownMenu.useMenuRadioItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRadioItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_472_END
### DropdownMenu.useMenuSubArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSub` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_473_END
### DropdownMenu.useMenuSubTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_474_END
### DropdownMenu.useMenuSubContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_475_END
### DropdownMenu.useMenuGroupArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuGroup` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_476_END
### DropdownMenu.useMenuLabelArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuLabel` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_477_END
### DropdownMenu.useMenuShortcutArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuShortcut` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_478_END
### DropdownMenu.useMenuPortalArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPortal` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_479_END
### DropdownMenu.useMenuRootArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRoot` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_480_END
### DropdownMenu.useMenuPositionArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPosition` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_481_END
### DropdownMenu.useMenuStateArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuState` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_482_END
### DropdownMenu.useMenuItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_483_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_484_END
### DropdownMenu.useMenuContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_485_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuCheckboxItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_486_END
### DropdownMenu.useMenuRadioItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRadioItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_487_END
### DropdownMenu.useMenuSubArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSub` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_488_END
### DropdownMenu.useMenuSubTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_489_END
### DropdownMenu.useMenuSubContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_490_END
### DropdownMenu.useMenuGroupArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuGroup` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_491_END
### DropdownMenu.useMenuLabelArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuLabel` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_492_END
### DropdownMenu.useMenuShortcutArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuShortcut` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_493_END
### DropdownMenu.useMenuPortalArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPortal` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_494_END
### DropdownMenu.useMenuRootArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRoot` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_495_END
### DropdownMenu.useMenuPositionArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPosition` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_496_END
### DropdownMenu.useMenuStateArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuState` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_497_END
### DropdownMenu.useMenuItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_498_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_499_END
### DropdownMenu.useMenuContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_500_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuCheckboxItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_501_END
### DropdownMenu.useMenuRadioItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRadioItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_502_END
### DropdownMenu.useMenuSubArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSub` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_503_END
### DropdownMenu.useMenuSubTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_504_END
### DropdownMenu.useMenuSubContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuSubContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_505_END
### DropdownMenu.useMenuGroupArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuGroup` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_506_END
### DropdownMenu.useMenuLabelArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuLabel` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_507_END
### DropdownMenu.useMenuShortcutArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuShortcut` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_508_END
### DropdownMenu.useMenuPortalArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPortal` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_509_END
### DropdownMenu.useMenuRootArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuRoot` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_510_END
### DropdownMenu.useMenuPositionArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuPosition` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_511_END
### DropdownMenu.useMenuStateArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuState` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_512_END
### DropdownMenu.useMenuItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuItem` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_513_END
### DropdownMenu.useMenuTriggerArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuTrigger` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_514_END
### DropdownMenu.useMenuContentArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

Object argument for the `useMenuContent` hook with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults and return object with defaults.
GRAVITY_TRANSLATION_BLOCK_515_END
### DropdownMenu.useMenuCheckboxItemArgObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaultsAndReturnObjectWithDefaults

| 名前         | 説明                                                                                                                            |                      タイプ                      | デフォルト |
| :----------- | :------------------------------------------------------------------------------------------------------------------------------ | :--------------------------------------------: | :-----: |
| `text`       | メニュー項目の内容。                                                                                                            |               `React.ReactNode`                |         |
| `action`     | メニュー項目クリックハンドラ。親のドロップダウンメニューコンポーネント（`event`と`data`の両方）からパラメータを受け取ります。              | `(event: React.MouseEvent, data: any) => void` |         |
| `iconStart`  | アイテムコンテンツの前のメニューアイコン。                                                                                        |               `React.ReactNode`                |         |
| `iconEnd`    | アイテムコンテンツの後のメニューアイコン。サブメニューがある場合は無視されます。                                                      |               `React.ReactNode`                |         |
| `hidden`     | アイテムが非表示かどうかを決定します。                                                                                          |                   `boolean`                    |         |
| `disabled`   | アイテムが無効かどうかを決定します。                                                                                            |                   `boolean`                    |         |
| `href`       | このプロパティを持つメニュー項目は、指定された場所へのリンクになります。                                                            |                    `string`                    |         |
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

| 名前        | 説明                                                     |     型     |
| :---------- | :------------------------------------------------------- | :----------: |
| `onClick`   | スイッチャーがクリックされたときに呼び出されます。                               | `() => void` |
| `onKeyDown` | スイッチャーにフォーカスがあり、アクションキーが押されたときに呼び出されます。 | `() => void` |