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
| `icon`                     | デフォルトの `switcher` のアイコン。                                                               |                 `React.ReactNode`                  | 省略記号アイコン |
| `size`                     | デフォルトの `switcher` とメニューの両方に適用されます。                                                               |            `'s' \| 'm' \| 'l' \| 'xl'`             |     `'m'`     |
| `disabled`                 | このプロパティを `true` に設定すると、`switcher` ボタンが無効になり、メニューが開かなくなります。                                                               |                     `boolean`                      |               |
| `renderSwitcher`           | メニューのトグルコントロールのレンダリング関数。                                                               |                 `React.ReactNode`                  |               |
| `switcherWrapperClassName` | `switcher` の親コンポーネントの `className` プロパティの値。                                                               |                      `string`                      |               |
| `defaultSwitcherProps`     | デフォルトの `switcher` プロパティ。                                                               |                   `ButtonProps`                    |               |
| `defaultSwitcherClassName` | デフォルトの `switcher` の `className` プロパティの値。                                                               |                      `string`                      |               |
| `menuProps`                | デフォルトのドロップダウンメニューポップアッププロパティをオーバーライドします。                                                               |                    `MenuProps`                     |               |
| `popupProps`               | デフォルトのポップアッププロパティをオーバーライドします。                                                               |                    `PopupProps`                    |               |
| `open`                     | ドロップダウンメニューの表示を切り替えます。                                                               |                     `boolean`                      |               |
| `onOpenToggle`             | メニューが開閉されたときに呼び出されます。                                                               |                    `() => void`                    |               |
| `onSwitcherClick`          | `switcher` がクリックされたときに呼び出されます。                                                               |       `React.MouseEventHandler<HTMLElement>`       |               |
| `hideOnScroll`             | 親要素がスクロールされたときにメニューを非表示にするかどうかを指定します。                                                               |                     `boolean`                      |    `true`     |
| `children`                 | メニューポップアップ内のカスタムコンテンツ。                                                               |                 `React.ReactNode`                  |               |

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
### DropdownMenuContentImpl

This type describes the implementation of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_34_END
### DropdownMenuContentImplProps

This type describes the props for a `DropdownMenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_35_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_36_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_37_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_38_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_39_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_40_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_41_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_42_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_43_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_44_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_45_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_46_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_47_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_48_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_49_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_50_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_51_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_52_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_53_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_54_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_55_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_56_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_57_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_58_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_59_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_60_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_61_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_62_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_63_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of a submenu trigger.
GRAVITY_TRANSLATION_BLOCK_64_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_65_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_66_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_67_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_68_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_69_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_70_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_71_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_72_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_73_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_74_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_75_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_76_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_77_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_78_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_79_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_80_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_81_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_82_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_83_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_84_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_85_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_86_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_87_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_88_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_89_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_90_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_91_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_92_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_93_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_94_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_95_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_96_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_97_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_98_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_99_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_100_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_101_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_102_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_103_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_104_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_105_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_106_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_107_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_108_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_109_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_110_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_111_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_112_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_113_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_114_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_115_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_116_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_117_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_118_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_119_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_120_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_121_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_122_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_123_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_124_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_125_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_126_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_127_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_128_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_129_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_130_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_131_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_132_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_133_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_134_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_135_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_136_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_137_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_138_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_139_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_140_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_141_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_142_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_143_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_144_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_145_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_146_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_147_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_148_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_149_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_150_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_151_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_152_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_153_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_154_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_155_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_156_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_157_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_158_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_159_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_160_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_161_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_162_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_163_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_164_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_165_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_166_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_167_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_168_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_169_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_170_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_171_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_172_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_173_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_174_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_175_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_176_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_177_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_178_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_179_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_180_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_181_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_182_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_183_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_184_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_185_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_186_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_187_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_188_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_189_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_190_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_191_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_192_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_193_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_194_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_195_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_196_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_197_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_198_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_199_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_200_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_201_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_202_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_203_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_204_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_205_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_206_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_207_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_208_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_209_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_210_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_211_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_212_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_213_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_214_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_215_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_216_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_217_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_218_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_219_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_220_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_221_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_222_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_223_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_224_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_225_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_226_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_227_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_228_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_229_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_230_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_231_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_232_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_233_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_234_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_235_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_236_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_237_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_238_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_239_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_240_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_241_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_242_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_243_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_244_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_245_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_246_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_247_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_248_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_249_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_250_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_251_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_252_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_253_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_254_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_255_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_256_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_257_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_258_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_259_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_260_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_261_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_262_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_263_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_264_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_265_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_266_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_267_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_268_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_269_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_270_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_271_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_272_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_273_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_274_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_275_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_276_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_277_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_278_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_279_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_280_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_281_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_282_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_283_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_284_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_285_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_286_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_287_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_288_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_289_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_290_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_291_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_292_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_293_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_294_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_295_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_296_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_297_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_298_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_299_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_300_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_301_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_302_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_303_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_304_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_305_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_306_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_307_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_308_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_309_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_310_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_311_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_312_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_313_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_314_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_315_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_316_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_317_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_318_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_319_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_320_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_321_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_322_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_323_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_324_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_325_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_326_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_327_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_328_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_329_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_330_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_331_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_332_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_333_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_334_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_335_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_336_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_337_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_338_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_339_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_340_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_341_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_342_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_343_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_344_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_345_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_346_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_347_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_348_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_349_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_350_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_351_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_352_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_353_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_354_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_355_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_356_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_357_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_358_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_359_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_360_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_361_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_362_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_363_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_364_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_365_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_366_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_367_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_368_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_369_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_370_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_371_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_372_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_373_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_374_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_375_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_376_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_377_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_378_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_379_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_380_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_381_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_382_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_383_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_384_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_385_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_386_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_387_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_388_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_389_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_390_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_391_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_392_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_393_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_394_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_395_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_396_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_397_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_398_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_399_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_400_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_401_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_402_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_403_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_404_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_405_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_406_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_407_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_408_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_409_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_410_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_411_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_412_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_413_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_414_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_415_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_416_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_417_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_418_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_419_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_420_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_421_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_422_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_423_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_424_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_425_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_426_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_427_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_428_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_429_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_430_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_431_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_432_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_433_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_434_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_435_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_436_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_437_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_438_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_439_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_440_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_441_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_442_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_443_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_444_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_445_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_446_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_447_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_448_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_449_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_450_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_451_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_452_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_453_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_454_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_455_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_456_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_457_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_458_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_459_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_460_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_461_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_462_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_463_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_464_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_465_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_466_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_467_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_468_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_469_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_470_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_471_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_472_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_473_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_474_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_475_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_476_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_477_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_478_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_479_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_480_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_481_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_482_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_483_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_484_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_485_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_486_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_487_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_488_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_489_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_490_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_491_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_492_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_493_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_494_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_495_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_496_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_497_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_498_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_499_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_500_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_501_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_502_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_503_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_504_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_505_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_506_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_507_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_508_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_509_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_510_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_511_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_512_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_513_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_514_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_515_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_516_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_517_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_518_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_519_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_520_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_521_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_522_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_523_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_524_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_525_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_526_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_527_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_528_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_529_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_530_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_531_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_532_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_533_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_534_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_535_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_536_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_537_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_538_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_539_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_540_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_541_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_542_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_543_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_544_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_545_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_546_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_547_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_548_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_549_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_550_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_551_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_552_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_553_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_554_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_555_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_556_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_557_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_558_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_559_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_560_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_561_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_562_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_563_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_564_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_565_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_566_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_567_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_568_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_569_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_570_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_571_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_572_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_573_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_574_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_575_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_576_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_577_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_578_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_579_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_580_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_581_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_582_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_583_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_584_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_585_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_586_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_587_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_588_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_589_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_590_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_591_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_592_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_593_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_594_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_595_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_596_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_597_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_598_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_599_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_600_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_601_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_602_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_603_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_604_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_605_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_606_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_607_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_608_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_609_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_610_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_611_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_612_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_613_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_614_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_615_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_616_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_617_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_618_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_619_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_620_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_621_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_622_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_623_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_624_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_625_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_626_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_627_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_628_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_629_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_630_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_631_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_632_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_633_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_634_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_635_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_636_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_637_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_638_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_639_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_640_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_641_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_642_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_643_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_644_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_645_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_646_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_647_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_648_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_649_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_650_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_651_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_652_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_653_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_654_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_655_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_656_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_657_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_658_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_659_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_660_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_661_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_662_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_663_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_664_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_665_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_666_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_667_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_668_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_669_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_670_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_671_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_672_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_673_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_674_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_675_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_676_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_677_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_678_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_679_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_680_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_681_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_682_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_683_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_684_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_685_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_686_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_687_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_688_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_689_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_690_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_691_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_692_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_693_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_694_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_695_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_696_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_697_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_698_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_699_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_700_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_701_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_702_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_703_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_704_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_705_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_706_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_707_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_708_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_709_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_710_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_711_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_712_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_713_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_714_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_715_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_716_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_717_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_718_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_719_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_720_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_721_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_722_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_723_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_724_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_725_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_726_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_727_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_728_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_729_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_730_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_731_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_732_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_733_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_734_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_735_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_736_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_737_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_738_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_739_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_740_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_741_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_742_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_743_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_744_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_745_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_746_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_747_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_748_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_749_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_750_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_751_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_752_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_753_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_754_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_755_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_756_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_757_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_758_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_759_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_760_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_761_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_762_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_763_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_764_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_765_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_766_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_767_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_768_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_769_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_770_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_771_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_772_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_773_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_774_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_775_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_776_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_777_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_778_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_779_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_780_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_781_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_782_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_783_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_784_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_785_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_786_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_787_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_788_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_789_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_790_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_791_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_792_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_793_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_794_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_795_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_796_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_797_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_798_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_799_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_800_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_801_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_802_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_803_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_804_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_805_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_806_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_807_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_808_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_809_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_810_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_811_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_812_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_813_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_814_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_815_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_816_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_817_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_818_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_819_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_820_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_821_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_822_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_823_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_824_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_825_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_826_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_827_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_828_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_829_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_830_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_831_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_832_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_833_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_834_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_835_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_836_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_837_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_838_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_839_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_840_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_841_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_842_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_843_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_844_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_845_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_846_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_847_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_848_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_849_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_850_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_851_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_852_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_853_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_854_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_855_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_856_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_857_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_858_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_859_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_860_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_861_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_862_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_863_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_864_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_865_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_866_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_867_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_868_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_869_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_870_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_871_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_872_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_873_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_874_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_875_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_876_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_877_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_878_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_879_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_880_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_881_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_882_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_883_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_884_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_885_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_886_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_887_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_888_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_889_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_890_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_891_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_892_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_893_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_894_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_895_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_896_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_897_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_898_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_899_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_900_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_901_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_902_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_903_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_904_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_905_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_906_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_907_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_908_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_909_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_910_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_911_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_912_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_913_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_914_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_915_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_916_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_917_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_918_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_919_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_920_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_921_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_922_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_923_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_924_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_925_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_926_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_927_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_928_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_929_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_930_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_931_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_932_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_933_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_934_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_935_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_936_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_937_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_938_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_939_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_940_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_941_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_942_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_943_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_944_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_945_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_946_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_947_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_948_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_949_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_950_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_951_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_952_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_953_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_954_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_955_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_956_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_957_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_958_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_959_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_960_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_961_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_962_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_963_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_964_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_965_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_966_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_967_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_968_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_969_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_970_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_971_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_972_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_973_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_974_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_975_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_976_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_977_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_978_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_979_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_980_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_981_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_982_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_983_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_984_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_985_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_986_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_987_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_988_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_989_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_990_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_991_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_992_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_993_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_994_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_995_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_996_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_997_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_998_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_999_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1000_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1001_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1002_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1003_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1004_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1005_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1006_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1007_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1008_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1009_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_1010_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_1011_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_1012_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_1013_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_1014_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_1015_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_1016_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_1017_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_1018_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_1019_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_1020_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_1021_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_1022_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_1023_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_1024_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_1025_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1026_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1027_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1028_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1029_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1030_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1031_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1032_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1033_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1034_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1035_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_1036_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_1037_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_1038_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_1039_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_1040_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_1041_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_1042_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_1043_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_1044_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_1045_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_1046_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_1047_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_1048_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_1049_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_1050_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_1051_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1052_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1053_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1054_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1055_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1056_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1057_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1058_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1059_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1060_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1061_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_1062_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_1063_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_1064_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_1065_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_1066_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_1067_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_1068_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_1069_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_1070_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_1071_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_1072_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_1073_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_1074_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_1075_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_1076_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_1077_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1078_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1079_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1080_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1081_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1082_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1083_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1084_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1085_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1086_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1087_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_1088_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_1089_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_1090_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_1091_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_1092_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_1093_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_1094_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_1095_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_1096_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_1097_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_1098_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_1099_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_1100_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_1101_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_1102_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_1103_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1104_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1105_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1106_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1107_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1108_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1109_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1110_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1111_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1112_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1113_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_1114_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_1115_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_1116_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_1117_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_1118_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_1119_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_1120_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_1121_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_1122_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_1123_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_1124_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_1125_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_1126_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_1127_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_1128_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_1129_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1130_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1131_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1132_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1133_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1134_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1135_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1136_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1137_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1138_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1139_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_1140_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_1141_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_1142_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_1143_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_1144_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_1145_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_1146_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_1147_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_1148_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_1149_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_1150_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_1151_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_1152_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_1153_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_1154_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_1155_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1156_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1157_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1158_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1159_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1160_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1161_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1162_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1163_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1164_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1165_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_1166_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_1167_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_1168_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_1169_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_1170_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_1171_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_1172_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_1173_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_1174_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_1175_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_1176_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_1177_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_1178_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_1179_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_1180_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_1181_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1182_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1183_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1184_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1185_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1186_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1187_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1188_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1189_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1190_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1191_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_1192_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_1193_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_1194_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_1195_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_1196_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_1197_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_1198_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_1199_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_1200_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_1201_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_1202_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_1203_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_1204_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_1205_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_1206_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_1207_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1208_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1209_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1210_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1211_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1212_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1213_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1214_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1215_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1216_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1217_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_1218_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_1219_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_1220_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_1221_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_1222_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_1223_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_1224_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_1225_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_1226_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_1227_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_1228_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_1229_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_1230_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_1231_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_1232_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_1233_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1234_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1235_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1236_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1237_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1238_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1239_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1240_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1241_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1242_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1243_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_1244_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_1245_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_1246_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_1247_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_1248_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_1249_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_1250_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_1251_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_1252_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_1253_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_1254_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_1255_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_1256_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_1257_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_1258_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_1259_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1260_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1261_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1262_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1263_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1264_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1265_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1266_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1267_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1268_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1269_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_1270_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_1271_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_1272_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_1273_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_1274_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_1275_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_1276_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_1277_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_1278_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_1279_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_1280_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_1281_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_1282_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_1283_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_1284_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_1285_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1286_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1287_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1288_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1289_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1290_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1291_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1292_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1293_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1294_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1295_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_1296_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_1297_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_1298_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_1299_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_1300_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_1301_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_1302_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_1303_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_1304_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_1305_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_1306_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_1307_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_1308_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_1309_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_1310_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_1311_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1312_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1313_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1314_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1315_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1316_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1317_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1318_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1319_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1320_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1321_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_1322_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_1323_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_1324_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_1325_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_1326_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_1327_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_1328_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_1329_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_1330_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_1331_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_1332_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_1333_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_1334_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_1335_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_1336_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_1337_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1338_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1339_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1340_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1341_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1342_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1343_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1344_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1345_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1346_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1347_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_1348_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_1349_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_1350_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_1351_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_1352_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_1353_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_1354_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_1355_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_1356_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_1357_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_1358_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_1359_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_1360_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_1361_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_1362_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_1363_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1364_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1365_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1366_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1367_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1368_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1369_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1370_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1371_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1372_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1373_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_1374_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_1375_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_1376_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_1377_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_1378_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_1379_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_1380_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_1381_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_1382_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_1383_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_1384_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_1385_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_1386_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_1387_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_1388_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_1389_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1390_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1391_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1392_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1393_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1394_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1395_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1396_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1397_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1398_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1399_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_1400_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_1401_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_1402_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_1403_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_1404_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_1405_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_1406_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_1407_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_1408_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_1409_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_1410_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_1411_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_1412_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_1413_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_1414_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_1415_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1416_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1417_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1418_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1419_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1420_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1421_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1422_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1423_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1424_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1425_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_1426_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_1427_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_1428_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_1429_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_1430_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_1431_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_1432_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_1433_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_1434_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_1435_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_1436_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_1437_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_1438_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_1439_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_1440_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_1441_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1442_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1443_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1444_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1445_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1446_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1447_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1448_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1449_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1450_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1451_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_1452_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_1453_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_1454_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_1455_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_1456_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_1457_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_1458_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_1459_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_1460_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_1461_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_1462_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_1463_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_1464_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_1465_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_1466_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_1467_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1468_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1469_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1470_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1471_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1472_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1473_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1474_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1475_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1476_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1477_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_1478_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_1479_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_1480_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_1481_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_1482_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_1483_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_1484_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_1485_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_1486_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_1487_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_1488_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_1489_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_1490_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_1491_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_1492_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_1493_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1494_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1495_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1496_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1497_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1498_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1499_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1500_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1501_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1502_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1503_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_1504_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_1505_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_1506_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_1507_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_1508_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_1509_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_1510_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_1511_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_1512_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_1513_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_1514_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_1515_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_1516_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_1517_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_1518_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_1519_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1520_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1521_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1522_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1523_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1524_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1525_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1526_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1527_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1528_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1529_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_1530_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_1531_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_1532_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_1533_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_1534_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_1535_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_1536_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_1537_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_1538_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_1539_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_1540_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_1541_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_1542_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_1543_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_1544_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_1545_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1546_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1547_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1548_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1549_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1550_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1551_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1552_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1553_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1554_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1555_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_1556_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_1557_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_1558_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_1559_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_1560_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_1561_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_1562_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_1563_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_1564_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_1565_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_1566_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_1567_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_1568_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_1569_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_1570_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_1571_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1572_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1573_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1574_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1575_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1576_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1577_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1578_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1579_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1580_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1581_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_1582_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_1583_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_1584_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_1585_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_1586_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_1587_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_1588_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_1589_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_1590_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_1591_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_1592_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_1593_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_1594_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_1595_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_1596_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_1597_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1598_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1599_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1600_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1601_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1602_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1603_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1604_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1605_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1606_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1607_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_1608_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_1609_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_1610_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_1611_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_1612_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_1613_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_1614_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_1615_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_1616_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_1617_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_1618_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_1619_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_1620_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_1621_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_1622_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_1623_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1624_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1625_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1626_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1627_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1628_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1629_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1630_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1631_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1632_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1633_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_1634_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_1635_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_1636_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_1637_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_1638_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_1639_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_1640_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_1641_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_1642_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_1643_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_1644_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_1645_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_1646_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_1647_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_1648_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_1649_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1650_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1651_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1652_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1653_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1654_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1655_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1656_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1657_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1658_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSubmenuRadioItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1659_END
### DropdownMenuSubmenuRadioItemImpl

This type describes the implementation of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_1660_END
### DropdownMenuSubmenuRadioGroupImplProps

This type describes the props for a `DropdownMenuSubmenuRadioGroupImpl`.
GRAVITY_TRANSLATION_BLOCK_1661_END
### DropdownMenuSubmenuRadioGroupImpl

This type describes the implementation of a submenu radio group.
GRAVITY_TRANSLATION_BLOCK_1662_END
### DropdownMenuSubmenuShortcutImplProps

This type describes the props for a `DropdownMenuSubmenuShortcutImpl`.
GRAVITY_TRANSLATION_BLOCK_1663_END
### DropdownMenuSubmenuShortcutImpl

This type describes the implementation of a submenu shortcut.
GRAVITY_TRANSLATION_BLOCK_1664_END
### DropdownMenuSubmenuPortalImplProps

This type describes the props for a `DropdownMenuSubmenuPortalImpl`.
GRAVITY_TRANSLATION_BLOCK_1665_END
### DropdownMenuSubmenuPortalImpl

This type describes the implementation of a submenu portal.
GRAVITY_TRANSLATION_BLOCK_1666_END
### DropdownMenuSubmenuViewportImplProps

This type describes the props for a `DropdownMenuSubmenuViewportImpl`.
GRAVITY_TRANSLATION_BLOCK_1667_END
### DropdownMenuSubmenuViewportImpl

This type describes the implementation of the submenu viewport.
GRAVITY_TRANSLATION_BLOCK_1668_END
### DropdownMenuSubmenuArrowImplProps

This type describes the props for a `DropdownMenuSubmenuArrowImpl`.
GRAVITY_TRANSLATION_BLOCK_1669_END
### DropdownMenuSubmenuArrowImpl

This type describes the implementation of the submenu arrow.
GRAVITY_TRANSLATION_BLOCK_1670_END
### DropdownMenuSubmenuScrollAreaImplProps

This type describes the props for a `DropdownMenuSubmenuScrollAreaImpl`.
GRAVITY_TRANSLATION_BLOCK_1671_END
### DropdownMenuSubmenuScrollAreaImpl

This type describes the implementation of the submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_1672_END
### DropdownMenuSubmenuContentImplProps

This type describes the props for a `DropdownMenuSubmenuContentImpl`.
GRAVITY_TRANSLATION_BLOCK_1673_END
### DropdownMenuSubmenuContentImpl

This type describes the implementation of the submenu content.
GRAVITY_TRANSLATION_BLOCK_1674_END
### DropdownMenuSubmenuTriggerImplProps

This type describes the props for a `DropdownMenuSubmenuTriggerImpl`.
GRAVITY_TRANSLATION_BLOCK_1675_END
### DropdownMenuSubmenuTriggerImpl

This type describes the implementation of the submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1676_END
### DropdownMenuSubmenuItemImplProps

This type describes the props for a `DropdownMenuSubmenuItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1677_END
### DropdownMenuSubmenuItemImpl

This type describes the implementation of a submenu item.
GRAVITY_TRANSLATION_BLOCK_1678_END
### DropdownMenuSubmenuLabelImplProps

This type describes the props for a `DropdownMenuSubmenuLabelImpl`.
GRAVITY_TRANSLATION_BLOCK_1679_END
### DropdownMenuSubmenuLabelImpl

This type describes the implementation of a submenu label.
GRAVITY_TRANSLATION_BLOCK_1680_END
### DropdownMenuSubmenuSeparatorImplProps

This type describes the props for a `DropdownMenuSubmenuSeparatorImpl`.
GRAVITY_TRANSLATION_BLOCK_1681_END
### DropdownMenuSubmenuSeparatorImpl

This type describes the implementation of a submenu separator.
GRAVITY_TRANSLATION_BLOCK_1682_END
### DropdownMenuSubmenuCheckboxItemImplProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItemImpl`.
GRAVITY_TRANSLATION_BLOCK_1683_END
### DropdownMenuSubmenuCheckboxItemImpl

This type describes the implementation of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1684_END
### DropdownMenuSubmenuRadioItemImplProps

This type describes the props for a `DropdownMenuSub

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