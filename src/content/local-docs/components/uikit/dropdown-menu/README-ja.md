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
| `data`                     | メニューから呼び出されるアクションに提供されるペイロード。(コンテキストメニューに便利です。)    |                       `any`                        |               |
| `icon`                     | デフォルトの `switcher` のアイコン。                                                                 |                 `React.ReactNode`                  | 省略記号アイコン |
| `size`                     | デフォルトの `switcher` とメニューの両方に適用されます。                                               |            `'s' \| 'm' \| 'l' \| 'xl'`             |     `'m'`     |
| `disabled`                 | このプロパティを `true` に設定すると、`switcher` ボタンが無効になり、メニューが開けなくなります。 |                     `boolean`                      |               |
| `renderSwitcher`           | メニューのトグルコントロールのレンダリング関数。                                                       |                 `React.ReactNode`                  |               |
| `switcherWrapperClassName` | `switcher` の親コンポーネントの `className` プロパティの値。                           |                      `string`                      |               |
| `defaultSwitcherProps`     | デフォルトの `switcher` プロパティ。                                                                     |                   `ButtonProps`                    |               |
| `defaultSwitcherClassName` | デフォルトの `switcher` の `className` プロパティの値。                                      |                      `string`                      |               |
| `menuProps`                | デフォルトのドロップダウンメニューポップアッププロパティをオーバーライドします。                                              |                    `MenuProps`                     |               |
| `popupProps`               | デフォルトのポップアッププロパティをオーバーライドします。                                                            |                    `PopupProps`                    |               |
| `open`                     | ドロップダウンメニューの表示を切り替えます。                                                                  |                     `boolean`                      |               |
| `onOpenToggle`             | メニューが開閉されたときに呼び出されます。                                                          |                    `() => void`                    |               |
| `onSwitcherClick`          | `switcher` がクリックされたときに呼び出されます。                                                                 |       `React.MouseEventHandler<HTMLElement>`       |               |
| `hideOnScroll`             | 親要素がスクロールされたときにメニューを非表示にするかどうかを指定します。                              |                     `boolean`                      |    `true`     |
| `children`                 | メニューポップアップ内のカスタムコンテンツ。                                                              |                 `React.ReactNode`                  |               |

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
### DropdownMenuSubmenuSection

This type describes a section within a submenu.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenuSubmenuSeparator

This type describes a separator within a submenu.
GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_15_END
### DropdownMenuTrigger

This type describes the trigger for a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenuTriggerProps

This type describes the props for a `DropdownMenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenuContent

This type describes the content of a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenuContentProps

This type describes the props for a `DropdownMenuContent`.
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenuLabel

This type describes a label within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenuLabelProps

This type describes the props for a `DropdownMenuLabel`.
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenuCheckboxItem

This type describes a checkbox item within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenuCheckboxItemProps

This type describes the props for a `DropdownMenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenuRadioItem

This type describes a radio item within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenuRadioItemProps

This type describes the props for a `DropdownMenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenuRadioGroup

This type describes a radio group within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenuRadioGroupProps

This type describes the props for a `DropdownMenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenuSubmenuTrigger

This type describes the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_29_END
### DropdownMenuSubmenuContent

This type describes the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_30_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_31_END
### DropdownMenuPortal

This type describes a portal for a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_32_END
### DropdownMenuPortalProps

This type describes the props for a `DropdownMenuPortal`.
GRAVITY_TRANSLATION_BLOCK_33_END
### DropdownMenuArrow

This type describes an arrow for a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_34_END
### DropdownMenuArrowProps

This type describes the props for a `DropdownMenuArrow`.
GRAVITY_TRANSLATION_BLOCK_35_END
### DropdownMenuScrollArea

This type describes a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_36_END
### DropdownMenuScrollAreaProps

This type describes the props for a `DropdownMenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_37_END
### DropdownMenuViewport

This type describes the viewport of a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_38_END
### DropdownMenuViewportProps

This type describes the props for a `DropdownMenuViewport`.
GRAVITY_TRANSLATION_BLOCK_39_END
### DropdownMenuIndicator

This type describes an indicator within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_40_END
### DropdownMenuIndicatorProps

This type describes the props for a `DropdownMenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_41_END
### DropdownMenuSubmenuIndicator

This type describes an indicator within a submenu.
GRAVITY_TRANSLATION_BLOCK_42_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_43_END
### DropdownMenuSubmenuCheckboxItem

This type describes a checkbox item within a submenu.
GRAVITY_TRANSLATION_BLOCK_44_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_45_END
### DropdownMenuSubmenuRadioItem

This type describes a radio item within a submenu.
GRAVITY_TRANSLATION_BLOCK_46_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_47_END
### DropdownMenuSubmenuRadioGroup

This type describes a radio group within a submenu.
GRAVITY_TRANSLATION_BLOCK_48_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_49_END
### DropdownMenuSubmenuLabel

This type describes a label within a submenu.
GRAVITY_TRANSLATION_BLOCK_50_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_51_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_52_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_53_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_54_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_55_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_56_END
### DropdownMenuSubmenuPortal

This type describes a portal for a submenu.
GRAVITY_TRANSLATION_BLOCK_57_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_58_END
### DropdownMenuSubmenuArrow

This type describes an arrow for a submenu.
GRAVITY_TRANSLATION_BLOCK_59_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_60_END
### DropdownMenuSubmenuScrollArea

This type describes a scrollable area within a submenu.
GRAVITY_TRANSLATION_BLOCK_61_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_62_END
### DropdownMenuSubmenuViewport

This type describes the viewport of a submenu.
GRAVITY_TRANSLATION_BLOCK_63_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_64_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_65_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_66_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_67_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_68_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_69_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_70_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_71_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_72_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_73_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_74_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_75_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_76_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_77_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_78_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_79_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_80_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_81_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_82_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_83_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_84_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_85_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_86_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_87_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_88_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_89_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_90_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_91_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_92_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_93_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_94_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_95_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_96_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_97_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_98_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_99_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_100_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_101_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_102_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_103_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_104_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_105_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_106_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_107_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_108_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_109_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_110_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_111_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_112_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_113_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_114_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_115_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_116_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_117_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_118_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_119_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_120_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_121_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_122_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_123_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_124_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_125_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_126_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_127_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_128_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_129_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_130_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_131_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_132_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_133_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_134_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_135_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_136_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_137_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_138_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_139_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_140_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_141_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_142_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_143_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_144_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_145_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_146_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_147_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_148_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_149_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_150_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_151_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_152_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_153_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_154_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_155_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_156_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_157_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_158_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_159_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_160_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_161_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_162_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_163_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_164_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_165_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_166_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_167_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_168_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_169_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_170_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_171_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_172_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_173_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_174_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_175_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_176_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_177_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_178_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_179_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_180_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_181_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_182_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_183_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_184_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_185_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_186_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_187_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_188_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_189_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_190_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_191_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_192_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_193_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_194_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_195_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_196_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_197_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_198_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_199_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_200_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_201_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_202_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_203_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_204_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_205_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_206_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_207_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_208_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_209_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_210_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_211_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_212_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_213_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_214_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_215_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_216_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_217_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_218_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_219_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_220_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_221_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_222_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_223_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_224_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_225_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_226_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_227_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_228_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_229_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_230_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_231_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_232_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_233_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_234_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_235_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_236_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_237_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_238_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_239_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_240_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_241_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_242_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_243_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_244_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_245_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_246_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_247_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_248_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_249_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_250_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_251_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_252_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_253_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_254_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_255_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_256_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_257_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_258_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_259_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_260_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_261_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_262_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_263_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_264_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_265_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_266_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_267_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_268_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_269_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_270_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_271_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_272_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_273_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_274_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_275_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_276_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_277_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_278_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_279_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_280_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_281_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_282_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_283_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_284_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_285_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_286_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_287_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_288_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_289_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_290_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_291_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_292_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_293_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_294_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_295_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_296_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_297_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_298_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_299_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_300_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_301_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_302_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_303_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_304_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_305_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_306_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_307_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_308_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_309_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_310_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_311_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_312_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_313_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_314_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_315_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_316_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_317_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_318_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_319_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_320_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_321_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_322_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_323_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_324_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_325_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_326_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_327_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_328_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_329_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_330_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_331_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_332_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_333_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_334_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_335_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_336_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_337_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_338_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_339_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_340_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_341_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_342_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_343_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_344_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_345_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_346_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_347_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_348_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_349_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_350_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_351_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_352_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_353_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_354_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_355_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_356_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_357_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_358_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_359_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_360_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_361_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_362_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_363_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_364_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_365_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_366_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_367_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_368_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_369_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_370_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_371_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_372_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_373_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_374_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_375_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_376_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_377_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_378_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_379_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_380_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_381_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_382_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_383_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_384_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_385_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_386_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_387_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_388_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_389_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_390_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_391_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_392_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_393_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_394_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_395_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_396_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_397_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_398_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_399_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_400_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_401_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_402_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_403_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_404_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_405_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_406_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_407_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_408_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_409_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_410_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_411_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_412_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_413_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_414_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_415_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_416_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_417_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_418_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_419_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_420_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_421_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_422_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_423_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_424_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_425_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_426_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_427_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_428_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_429_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_430_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_431_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_432_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_433_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_434_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_435_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_436_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_437_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_438_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_439_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_440_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_441_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_442_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_443_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_444_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_445_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_446_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_447_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_448_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_449_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_450_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_451_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_452_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_453_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_454_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_455_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_456_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_457_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_458_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_459_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_460_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_461_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_462_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_463_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_464_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_465_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_466_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_467_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_468_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_469_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_470_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_471_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_472_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_473_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_474_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_475_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_476_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_477_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_478_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_479_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_480_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_481_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_482_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_483_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_484_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_485_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_486_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_487_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_488_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_489_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_490_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_491_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_492_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_493_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_494_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_495_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_496_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_497_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_498_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_499_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_500_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_501_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_502_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_503_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_504_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_505_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_506_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_507_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_508_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_509_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_510_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_511_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_512_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_513_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_514_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_515_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_516_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_517_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_518_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_519_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_520_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_521_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_522_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_523_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_524_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_525_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_526_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_527_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_528_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_529_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_530_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_531_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_532_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_533_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_534_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_535_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_536_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_537_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_538_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_539_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_540_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_541_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_542_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_543_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_544_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_545_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_546_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_547_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_548_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_549_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_550_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_551_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_552_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_553_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_554_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_555_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_556_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_557_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_558_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_559_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_560_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_561_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_562_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_563_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_564_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_565_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_566_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_567_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_568_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_569_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_570_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_571_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_572_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_573_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_574_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_575_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_576_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_577_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_578_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_579_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_580_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_581_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_582_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_583_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_584_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_585_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_586_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_587_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_588_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_589_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_590_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_591_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_592_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_593_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_594_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_595_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_596_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_597_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_598_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_599_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_600_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_601_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_602_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_603_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_604_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_605_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_606_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_607_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_608_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_609_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_610_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_611_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_612_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_613_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_614_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_615_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_616_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_617_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_618_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_619_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_620_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_621_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_622_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_623_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_624_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_625_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_626_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_627_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_628_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_629_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_630_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_631_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_632_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_633_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_634_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_635_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_636_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_637_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_638_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_639_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_640_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_641_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_642_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_643_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_644_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_645_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_646_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_647_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_648_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_649_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_650_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_651_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_652_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_653_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_654_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_655_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_656_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_657_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_658_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_659_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_660_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_661_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_662_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_663_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_664_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_665_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_666_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_667_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_668_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_669_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_670_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_671_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_672_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_673_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_674_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_675_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_676_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_677_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_678_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_679_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_680_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_681_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_682_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_683_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_684_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_685_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_686_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_687_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_688_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_689_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_690_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_691_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_692_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_693_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_694_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_695_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_696_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_697_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_698_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_699_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_700_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_701_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_702_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_703_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_704_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_705_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_706_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_707_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_708_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_709_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_710_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_711_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_712_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_713_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_714_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_715_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_716_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_717_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_718_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_719_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_720_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_721_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_722_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_723_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_724_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_725_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_726_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_727_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_728_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_729_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_730_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_731_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_732_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_733_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_734_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_735_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_736_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_737_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_738_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_739_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_740_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_741_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_742_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_743_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_744_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_745_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_746_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_747_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_748_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_749_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_750_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_751_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_752_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_753_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_754_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_755_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_756_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_757_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_758_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_759_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_760_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_761_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_762_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_763_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_764_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_765_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_766_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_767_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_768_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_769_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_770_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_771_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_772_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_773_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_774_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_775_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_776_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_777_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_778_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_779_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_780_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_781_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_782_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_783_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_784_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_785_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_786_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_787_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_788_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_789_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_790_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_791_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_792_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_793_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_794_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_795_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_796_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_797_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_798_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_799_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_800_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_801_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_802_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_803_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_804_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_805_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_806_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_807_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_808_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_809_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_810_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_811_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_812_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_813_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_814_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_815_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_816_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_817_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_818_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_819_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_820_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_821_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_822_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_823_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_824_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_825_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_826_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_827_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_828_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_829_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_830_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_831_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_832_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_833_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_834_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_835_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_836_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_837_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_838_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_839_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_840_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_841_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_842_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_843_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_844_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_845_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_846_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_847_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_848_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_849_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_850_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_851_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_852_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_853_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_854_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_855_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_856_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_857_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_858_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_859_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_860_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_861_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_862_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_863_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_864_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_865_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_866_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_867_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_868_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_869_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_870_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_871_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_872_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_873_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_874_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_875_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_876_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_877_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_878_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_879_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_880_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_881_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_882_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_883_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_884_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_885_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_886_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_887_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_888_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_889_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_890_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_891_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_892_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_893_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_894_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_895_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_896_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_897_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_898_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_899_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_900_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_901_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_902_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_903_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_904_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_905_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_906_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_907_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_908_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_909_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_910_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_911_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_912_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_913_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_914_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_915_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_916_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_917_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_918_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_919_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_920_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_921_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_922_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_923_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_924_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_925_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_926_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_927_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_928_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_929_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_930_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_931_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_932_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_933_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_934_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_935_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_936_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_937_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_938_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_939_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_940_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_941_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_942_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_943_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_944_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_945_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_946_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_947_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_948_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_949_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_950_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_951_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_952_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_953_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_954_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_955_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_956_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_957_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_958_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_959_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_960_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_961_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_962_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_963_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_964_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_965_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_966_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_967_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_968_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_969_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_970_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_971_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_972_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_973_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_974_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_975_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_976_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_977_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_978_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_979_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_980_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_981_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_982_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_983_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_984_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_985_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_986_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_987_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_988_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_989_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_990_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_991_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_992_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_993_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_994_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_995_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_996_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_997_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_998_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_999_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1000_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1001_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1002_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1003_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1004_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1005_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1006_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1007_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1008_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1009_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1010_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1011_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1012_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1013_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1014_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1015_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1016_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1017_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1018_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1019_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1020_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1021_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1022_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1023_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1024_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1025_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1026_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1027_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1028_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1029_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1030_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1031_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1032_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1033_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1034_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1035_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1036_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1037_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1038_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1039_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1040_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1041_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1042_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1043_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1044_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1045_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1046_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1047_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1048_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1049_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1050_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1051_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1052_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1053_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1054_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1055_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1056_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1057_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1058_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1059_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1060_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1061_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1062_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1063_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1064_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1065_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1066_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1067_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1068_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1069_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1070_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1071_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1072_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1073_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1074_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1075_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1076_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1077_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1078_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1079_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1080_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1081_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1082_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1083_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1084_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1085_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1086_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1087_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1088_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1089_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1090_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1091_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1092_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1093_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1094_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1095_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1096_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1097_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1098_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1099_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1100_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1101_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1102_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1103_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1104_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1105_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1106_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1107_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1108_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1109_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1110_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1111_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1112_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1113_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1114_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1115_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1116_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1117_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1118_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1119_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1120_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1121_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1122_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1123_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1124_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1125_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1126_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1127_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1128_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1129_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1130_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1131_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1132_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1133_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1134_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1135_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1136_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1137_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1138_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1139_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1140_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1141_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1142_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1143_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1144_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1145_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1146_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1147_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1148_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1149_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1150_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1151_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1152_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1153_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1154_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1155_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1156_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1157_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1158_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1159_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1160_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1161_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1162_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1163_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1164_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1165_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1166_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1167_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1168_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1169_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1170_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1171_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1172_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1173_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1174_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1175_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1176_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1177_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1178_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1179_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1180_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1181_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1182_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1183_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1184_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1185_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1186_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1187_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1188_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1189_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1190_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1191_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1192_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1193_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1194_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1195_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1196_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1197_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1198_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1199_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1200_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1201_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1202_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1203_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1204_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1205_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1206_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1207_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1208_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1209_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1210_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1211_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1212_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1213_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1214_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1215_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1216_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1217_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1218_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1219_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1220_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1221_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1222_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1223_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1224_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1225_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1226_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1227_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1228_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1229_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1230_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1231_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1232_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1233_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1234_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1235_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1236_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1237_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1238_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1239_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1240_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1241_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1242_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1243_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1244_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1245_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1246_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1247_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1248_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1249_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1250_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1251_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1252_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1253_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1254_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1255_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1256_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1257_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1258_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1259_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1260_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1261_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1262_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1263_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1264_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1265_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1266_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1267_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1268_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1269_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1270_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1271_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1272_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1273_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1274_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1275_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1276_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1277_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1278_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1279_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1280_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1281_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1282_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1283_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1284_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1285_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1286_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1287_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1288_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1289_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1290_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1291_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1292_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1293_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1294_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1295_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1296_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1297_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1298_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1299_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1300_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1301_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1302_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1303_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1304_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1305_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1306_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1307_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1308_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1309_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1310_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1311_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1312_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1313_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1314_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1315_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1316_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1317_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1318_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1319_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1320_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1321_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1322_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1323_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1324_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1325_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1326_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1327_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1328_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1329_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1330_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1331_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1332_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1333_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1334_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1335_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1336_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1337_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1338_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1339_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1340_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1341_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1342_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1343_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1344_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1345_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1346_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1347_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1348_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1349_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1350_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1351_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1352_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1353_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1354_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1355_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1356_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1357_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1358_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1359_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1360_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1361_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1362_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1363_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1364_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1365_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1366_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1367_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1368_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1369_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1370_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1371_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1372_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1373_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1374_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1375_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1376_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1377_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1378_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1379_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1380_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1381_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1382_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1383_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1384_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1385_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1386_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1387_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1388_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1389_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1390_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1391_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1392_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1393_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1394_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1395_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1396_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1397_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1398_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1399_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1400_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1401_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1402_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1403_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1404_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1405_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1406_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1407_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1408_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1409_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1410_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1411_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1412_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1413_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1414_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1415_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1416_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1417_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1418_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1419_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1420_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1421_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1422_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1423_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1424_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1425_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1426_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1427_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1428_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1429_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1430_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1431_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1432_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1433_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1434_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1435_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1436_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1437_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1438_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1439_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1440_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1441_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1442_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1443_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1444_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1445_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1446_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1447_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1448_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1449_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1450_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1451_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1452_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1453_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1454_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1455_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1456_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1457_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1458_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1459_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1460_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1461_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1462_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1463_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1464_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1465_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1466_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1467_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1468_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1469_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1470_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1471_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1472_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1473_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1474_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1475_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1476_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1477_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1478_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1479_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1480_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1481_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1482_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1483_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1484_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1485_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1486_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1487_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1488_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1489_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1490_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1491_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1492_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1493_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1494_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1495_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1496_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1497_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1498_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1499_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1500_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1501_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1502_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1503_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1504_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1505_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1506_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1507_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1508_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1509_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1510_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1511_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1512_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1513_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1514_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1515_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1516_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1517_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1518_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1519_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1520_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1521_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1522_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1523_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1524_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1525_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1526_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1527_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1528_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1529_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1530_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1531_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1532_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1533_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1534_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1535_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1536_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1537_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1538_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1539_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1540_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1541_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1542_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1543_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1544_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1545_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1546_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1547_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1548_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1549_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1550_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1551_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1552_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1553_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1554_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1555_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1556_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1557_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1558_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1559_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1560_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1561_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1562_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1563_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1564_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1565_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1566_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1567_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1568_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1569_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1570_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1571_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1572_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1573_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1574_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1575_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1576_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1577_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1578_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1579_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1580_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1581_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1582_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1583_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1584_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1585_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1586_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1587_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1588_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1589_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1590_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1591_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1592_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1593_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1594_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1595_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1596_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1597_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1598_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1599_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1600_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1601_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1602_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1603_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1604_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1605_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1606_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1607_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1608_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1609_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1610_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1611_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1612_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1613_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1614_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1615_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1616_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1617_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1618_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1619_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1620_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1621_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1622_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1623_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1624_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1625_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1626_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1627_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1628_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1629_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1630_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1631_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1632_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1633_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1634_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_1635_END
### DropdownMenuSubmenuRadioGroupProps

This type describes the props for a `DropdownMenuSubmenuRadioGroup`.
GRAVITY_TRANSLATION_BLOCK_1636_END
### DropdownMenuSubmenuLabelProps

This type describes the props for a `DropdownMenuSubmenuLabel`.
GRAVITY_TRANSLATION_BLOCK_1637_END
### DropdownMenuSubmenuSeparatorProps

This type describes the props for a `DropdownMenuSubmenuSeparator`.
GRAVITY_TRANSLATION_BLOCK_1638_END
### DropdownMenuSubmenuItemProps

This type describes the props for a `DropdownMenuSubmenuItem`.
GRAVITY_TRANSLATION_BLOCK_1639_END
### DropdownMenuSubmenuSectionProps

This type describes the props for a `DropdownMenuSubmenuSection`.
GRAVITY_TRANSLATION_BLOCK_1640_END
### DropdownMenuSubmenuTriggerProps

This type describes the props for a `DropdownMenuSubmenuTrigger`.
GRAVITY_TRANSLATION_BLOCK_1641_END
### DropdownMenuSubmenuContentProps

This type describes the props for a `DropdownMenuSubmenuContent`.
GRAVITY_TRANSLATION_BLOCK_1642_END
### DropdownMenuSubmenuPortalProps

This type describes the props for a `DropdownMenuSubmenuPortal`.
GRAVITY_TRANSLATION_BLOCK_1643_END
### DropdownMenuSubmenuArrowProps

This type describes the props for a `DropdownMenuSubmenuArrow`.
GRAVITY_TRANSLATION_BLOCK_1644_END
### DropdownMenuSubmenuScrollAreaProps

This type describes the props for a `DropdownMenuSubmenuScrollArea`.
GRAVITY_TRANSLATION_BLOCK_1645_END
### DropdownMenuSubmenuViewportProps

This type describes the props for a `DropdownMenuSubmenuViewport`.
GRAVITY_TRANSLATION_BLOCK_1646_END
### DropdownMenuSubmenuIndicatorProps

This type describes the props for a `DropdownMenuSubmenuIndicator`.
GRAVITY_TRANSLATION_BLOCK_1647_END
### DropdownMenuSubmenuCheckboxItemProps

This type describes the props for a `DropdownMenuSubmenuCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_1648_END
### DropdownMenuSubmenuRadioItemProps

This type describes the props for a `DropdownMenuSubmenuRadioItem`.
GRAVITY_TRANSLATION_BLOCK_16

| 名前         | 説明                                                                                                                             |                      タイプ                      | デフォルト |
| :----------- | :------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :-----: |
| `text`       | メニュー項目の内容。                                                                                                             |               `React.ReactNode`                |         |
| `action`     | メニュー項目クリックハンドラ。親のドロップダウンメニューコンポーネント（`event`と`data`の両方）からパラメータを受け取ります。              | `(event: React.MouseEvent, data: any) => void` |         |
| `iconStart`  | アイテムコンテンツの前のメニューアイコン。                                                                                         |               `React.ReactNode`                |         |
| `iconEnd`    | アイテムコンテンツの後のメニューアイコン。サブメニューがある場合は無視されます。                                                       |               `React.ReactNode`                |         |
| `hidden`     | アイテムが非表示かどうかを決定します。                                                                                             |                   `boolean`                    |         |
| `disabled`   | アイテムが無効かどうかを決定します。                                                                                               |                   `boolean`                    |         |
| `href`       | このプロパティを持つメニュー項目は、指定された場所へのリンクになります。                                                             |                    `string`                    |         |
| `target`     | `<a>` タグの `target` 属性と同じです。                                                                                             |                    `string`                    |         |
| `rel`        | `<a>` タグの `rel` 属性と同じです。                                                                                                |                    `string`                    |         |
| `extraProps` | 追加のメニュー項目プロパティ。                                                                                                   |                    `object`                    |         |
| `title`      | ツールチップテキスト。                                                                                                           |                    `string`                    |         |
| `className`  | `class` HTML属性の値。                                                                                                           |                    `string`                    |         |
| `items`      | サブメニュー項目。                                                                                                               |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |         |
| `popupProps` | サブメニューポップアッププロパティ。                                                                                             |                    `string`                    |         |
| `path`       | ルートから現在の項目までのインデックスのパス。                                                                                     |                   `number[]`                   |         |
| `closeMenu`  | カスタム `closeMenu` コールバック。メインメニューを閉じる代わりに呼び出すことができ、メインメニューより前のサブメニューを閉じるために使用できます。 |                  `() => void`                  |         |

### SwitcherProps

| 名前        | 説明                                                         |     タイプ     |
| :---------- | :----------------------------------------------------------- | :----------: |
| `onClick`   | スイッチャーがクリックされたときに呼び出されます。                     | `() => void` |
| `onKeyDown` | スイッチャーにフォーカスがあり、アクションキーが押されたときに呼び出されます。 | `() => void` |