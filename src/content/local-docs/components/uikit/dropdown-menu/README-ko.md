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

위의 예는 사용자 정의 가능한 메뉴 토글의 아이디어를 보여주기 위해 지나치게 단순화되었습니다. 실제 애플리케이션에서는 클릭 가능한 메뉴 토글이 키보드 및 버튼과 같은 기타 보조 기술로 액세스할 수 있는 컴포넌트여야 합니다.

## 사용자 정의 아이콘

`iconStart` 또는 `iconEnd` 속성을 사용하여 `DropdownMenu` 항목에 사용자 정의 아이콘을 추가할 수 있습니다. 기본적으로 `DropdownMenu` 항목에는 아이콘이 없습니다.

`DropdownMenu`의 `renderSwitcher` 속성을 사용하여 메뉴 토글 아이콘을 변경할 수 있습니다. 기본적으로 메뉴 토글은 타원형 아이콘(**⋯**)이 있는 버튼입니다.

GRAVITY_TRANSLATION_BLOCK_8_END

GRAVITY_TRANSLATION_BLOCK_9_END

## 속성

GRAVITY_TRANSLATION_BLOCK_10_END

| 이름                       | 설명                                                                                             |                        타입                        | 기본값 |
| :------------------------- | :----------------------------------------------------------------------------------------------- | :------------------------------------------------: | :----: |
| `items`                    | 항목 배열. 중첩된 항목 배열은 시각적으로 구분된 그룹을 나타냅니다.                                | `(DropdownMenuItem \| DropdownMenuItem[])[] \| []` |        |
| `data`                     | 메뉴에서 호출된 액션에 제공되는 페이로드입니다. (컨텍스트 메뉴에 유용할 수 있습니다.)               |                       `any`                        |        |
| `icon`                     | 기본 `switcher`의 아이콘입니다.                                                                  |                 `React.ReactNode`                  | 타원 아이콘 |
| `size`                     | 기본 `switcher`와 메뉴 모두에 적용됩니다.                                                         |            `'s' \| 'm' \| 'l' \| 'xl'`             |  `'m'` |
| `disabled`                 | 이 속성을 `true`로 설정하면 `switcher` 버튼이 비활성화되고 메뉴가 열리지 않습니다.                 |                     `boolean`                      |        |
| `renderSwitcher`           | 메뉴 토글 컨트롤을 위한 렌더링 함수입니다.                                                         |                 `React.ReactNode`                  |        |
| `switcherWrapperClassName` | `switcher`의 부모 컴포넌트의 `className` 속성에 대한 값입니다.                                    |                      `string`                      |        |
| `defaultSwitcherProps`     | 기본 `switcher` 속성입니다.                                                                      |                   `ButtonProps`                    |        |
| `defaultSwitcherClassName` | 기본 `switcher`의 `className` 속성에 대한 값입니다.                                               |                      `string`                      |        |
| `menuProps`                | 기본 드롭다운 메뉴 팝업 속성을 재정의합니다.                                                     |                    `MenuProps`                     |        |
| `popupProps`               | 기본 팝업 속성을 재정의합니다.                                                                   |                    `PopupProps`                    |        |
| `open`                     | 드롭다운 메뉴 표시를 토글합니다.                                                                 |                     `boolean`                      |        |
| `onOpenToggle`             | 메뉴가 열리거나 닫힐 때 호출됩니다.                                                              |                    `() => void`                    |        |
| `onSwitcherClick`          | `switcher`를 클릭할 때 호출됩니다.                                                               |       `React.MouseEventHandler<HTMLElement>`       |        |
| `hideOnScroll`             | 부모 요소가 스크롤될 때 메뉴를 숨길지 여부를 지정합니다.                                          |                     `boolean`                      |  `true` |
| `children`                 | 메뉴 팝업 내부의 사용자 정의 콘텐츠입니다.                                                        |                 `React.ReactNode`                  |        |

### DropdownMenuItem

이 타입은 개별 드롭다운 메뉴 항목을 설명합니다.
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This component renders a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_15_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_29_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_30_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_31_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_32_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_33_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_34_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_35_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_36_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_37_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_38_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_39_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_40_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_41_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_42_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_43_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_44_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_45_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_46_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_47_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_48_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_49_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_50_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_51_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_52_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_53_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_54_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_55_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_56_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_57_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_58_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_59_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_60_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_61_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_62_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_63_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_64_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_65_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_66_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_67_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_68_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_69_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_70_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_71_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_72_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_73_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_74_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_75_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_76_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_77_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_78_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_79_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_80_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_81_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_82_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_83_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_84_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_85_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_86_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_87_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_88_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_89_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_90_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_91_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_92_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_93_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_94_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_95_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_96_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_97_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_98_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_99_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_100_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_101_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_102_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_103_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_104_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_105_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_106_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_107_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_108_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_109_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_110_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_111_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_112_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_113_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_114_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_115_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_116_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_117_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_118_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_119_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_120_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_121_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_122_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_123_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_124_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_125_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_126_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_127_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_128_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_129_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_130_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_131_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_132_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_133_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_134_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_135_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_136_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_137_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_138_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_139_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_140_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_141_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_142_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_143_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_144_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_145_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_146_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_147_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_148_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_149_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_150_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_151_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_152_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_153_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_154_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_155_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_156_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_157_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_158_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_159_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_160_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_161_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_162_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_163_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_164_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_165_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_166_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_167_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_168_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_169_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_170_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_171_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_172_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_173_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_174_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_175_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_176_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_177_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_178_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_179_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_180_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_181_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_182_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_183_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_184_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_185_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_186_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_187_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_188_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_189_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_190_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_191_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_192_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_193_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_194_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_195_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_196_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_197_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_198_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_199_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_200_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_201_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_202_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_203_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_204_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_205_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_206_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_207_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_208_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_209_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_210_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_211_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_212_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_213_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_214_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_215_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_216_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_217_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_218_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_219_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_220_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_221_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_222_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_223_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_224_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_225_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_226_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_227_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_228_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_229_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_230_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_231_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_232_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_233_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_234_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_235_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_236_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_237_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_238_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_239_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_240_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_241_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_242_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_243_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_244_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_245_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_246_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_247_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_248_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_249_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_250_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_251_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_252_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_253_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_254_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_255_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_256_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_257_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_258_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_259_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_260_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_261_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_262_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_263_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_264_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_265_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_266_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_267_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_268_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_269_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_270_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_271_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_272_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_273_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_274_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_275_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_276_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_277_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_278_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_279_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_280_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_281_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_282_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_283_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_284_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_285_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_286_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_287_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_288_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_289_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_290_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_291_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_292_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_293_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_294_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_295_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_296_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_297_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_298_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_299_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_300_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_301_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_302_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_303_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_304_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_305_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_306_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_307_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_308_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_309_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_310_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_311_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_312_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_313_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_314_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_315_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_316_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_317_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_318_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_319_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_320_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_321_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_322_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_323_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_324_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_325_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_326_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_327_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_328_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_329_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_330_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_331_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_332_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_333_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_334_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_335_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_336_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_337_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_338_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_339_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_340_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_341_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_342_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_343_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_344_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_345_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_346_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_347_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_348_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_349_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_350_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_351_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_352_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_353_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_354_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_355_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_356_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_357_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_358_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_359_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_360_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_361_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_362_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_363_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_364_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_365_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_366_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_367_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_368_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_369_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_370_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_371_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_372_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_373_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_374_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_375_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_376_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_377_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_378_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_379_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_380_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_381_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_382_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_383_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_384_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_385_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_386_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_387_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_388_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_389_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_390_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_391_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_392_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_393_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_394_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_395_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_396_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_397_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_398_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_399_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_400_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_401_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_402_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_403_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_404_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_405_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_406_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_407_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_408_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_409_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_410_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_411_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_412_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_413_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_414_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_415_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_416_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_417_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_418_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_419_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_420_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_421_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_422_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_423_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_424_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_425_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_426_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_427_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_428_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_429_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_430_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_431_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_432_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_433_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_434_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_435_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_436_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_437_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_438_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_439_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_440_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_441_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_442_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_443_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_444_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_445_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_446_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_447_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_448_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_449_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_450_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_451_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_452_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_453_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_454_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_455_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_456_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_457_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_458_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_459_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_460_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_461_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_462_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_463_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_464_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_465_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_466_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_467_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_468_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_469_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_470_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_471_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_472_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_473_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_474_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_475_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_476_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_477_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_478_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_479_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_480_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_481_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_482_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_483_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_484_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_485_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_486_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_487_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_488_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_489_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_490_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_491_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_492_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_493_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_494_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_495_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_496_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_497_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_498_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_499_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_500_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_501_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_502_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_503_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_504_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_505_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_506_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_507_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_508_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_509_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_510_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_511_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_512_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_513_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_514_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_515_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_516_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_517_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_518_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_519_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_520_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_521_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_522_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_523_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_524_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_525_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_526_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_527_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_528_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_529_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_530_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_531_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_532_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_533_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_534_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_535_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_536_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_537_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_538_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_539_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_540_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_541_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_542_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_543_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_544_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_545_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_546_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_547_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_548_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_549_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_550_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_551_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_552_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_553_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_554_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_555_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_556_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_557_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_558_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_559_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_560_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_561_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_562_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_563_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_564_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_565_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_566_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_567_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_568_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_569_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_570_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_571_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_572_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_573_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_574_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_575_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_576_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_577_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_578_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_579_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_580_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_581_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_582_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_583_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_584_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_585_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_586_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_587_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_588_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_589_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_590_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_591_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_592_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_593_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_594_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_595_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_596_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_597_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_598_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_599_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_600_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_601_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_602_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_603_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_604_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_605_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_606_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_607_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_608_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_609_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_610_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_611_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_612_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_613_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_614_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_615_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_616_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_617_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_618_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_619_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_620_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_621_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_622_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_623_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_624_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_625_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_626_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_627_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_628_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_629_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_630_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_631_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_632_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_633_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_634_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_635_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_636_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_637_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_638_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_639_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_640_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_641_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_642_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_643_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_644_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_645_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_646_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_647_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_648_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_649_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_650_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_651_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_652_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_653_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_654_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_655_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_656_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_657_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_658_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_659_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_660_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_661_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_662_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_663_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_664_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_665_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_666_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_667_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_668_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_669_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_670_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_671_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_672_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_673_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_674_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_675_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_676_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_677_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_678_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_679_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_680_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_681_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_682_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_683_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_684_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_685_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_686_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_687_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_688_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_689_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_690_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_691_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_692_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_693_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_694_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_695_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_696_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_697_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_698_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_699_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_700_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_701_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_702_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_703_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_704_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_705_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_706_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_707_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_708_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_709_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_710_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_711_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_712_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_713_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_714_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_715_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_716_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_717_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_718_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_719_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_720_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_721_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_722_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_723_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_724_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_725_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_726_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_727_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_728_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_729_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_730_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_731_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_732_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_733_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_734_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_735_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_736_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_737_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_738_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_739_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_740_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_741_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_742_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_743_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_744_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_745_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_746_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_747_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_748_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_749_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_750_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_751_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_752_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_753_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_754_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_755_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_756_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_757_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_758_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_759_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_760_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_761_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_762_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_763_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_764_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_765_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_766_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_767_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_768_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_769_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_770_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_771_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_772_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_773_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_774_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_775_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_776_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_777_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_778_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_779_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_780_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_781_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_782_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_783_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_784_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_785_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_786_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_787_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_788_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_789_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_790_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_791_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_792_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_793_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_794_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_795_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_796_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_797_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_798_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_799_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_800_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_801_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_802_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_803_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_804_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_805_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_806_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_807_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_808_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_809_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_810_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_811_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_812_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_813_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_814_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_815_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_816_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_817_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_818_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_819_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_820_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_821_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_822_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_823_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_824_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_825_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_826_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_827_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_828_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_829_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_830_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_831_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_832_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_833_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_834_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_835_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_836_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_837_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_838_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_839_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_840_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_841_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_842_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_843_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_844_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_845_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_846_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_847_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_848_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_849_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_850_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_851_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_852_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_853_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_854_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_855_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_856_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_857_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_858_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_859_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_860_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_861_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_862_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_863_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_864_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_865_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_866_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_867_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_868_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_869_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_870_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_871_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_872_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_873_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_874_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_875_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_876_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_877_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_878_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_879_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_880_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_881_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_882_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_883_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_884_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_885_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_886_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_887_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_888_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_889_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_890_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_891_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_892_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_893_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_894_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_895_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_896_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_897_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_898_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_899_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_900_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_901_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_902_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_903_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_904_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_905_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_906_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_907_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_908_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_909_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_910_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_911_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_912_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_913_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_914_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_915_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_916_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_917_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_918_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_919_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_920_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_921_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_922_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_923_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_924_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_925_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_926_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_927_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_928_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_929_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_930_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_931_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_932_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_933_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_934_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_935_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_936_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_937_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_938_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_939_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_940_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_941_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_942_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_943_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_944_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_945_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_946_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_947_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_948_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_949_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_950_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_951_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_952_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_953_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_954_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_955_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_956_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_957_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_958_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_959_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_960_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_961_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_962_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_963_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_964_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_965_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_966_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_967_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_968_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_969_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_970_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_971_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_972_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_973_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_974_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_975_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_976_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_977_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_978_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_979_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_980_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_981_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_982_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_983_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_984_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_985_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_986_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_987_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_988_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_989_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_990_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_991_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_992_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_993_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_994_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_995_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_996_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_997_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_998_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_999_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1000_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1001_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1002_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1003_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1004_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1005_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1006_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1007_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1008_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1009_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1010_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1011_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1012_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1013_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1014_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1015_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1016_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1017_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1018_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1019_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1020_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1021_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1022_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1023_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1024_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1025_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1026_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1027_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1028_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1029_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1030_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1031_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1032_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1033_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1034_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1035_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1036_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1037_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1038_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1039_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1040_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1041_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1042_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1043_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1044_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1045_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1046_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1047_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1048_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1049_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1050_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1051_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1052_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1053_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1054_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1055_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1056_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1057_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1058_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1059_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1060_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1061_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1062_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1063_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1064_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1065_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1066_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1067_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1068_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1069_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1070_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1071_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1072_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1073_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1074_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1075_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1076_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1077_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1078_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1079_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1080_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1081_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1082_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1083_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1084_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1085_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1086_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1087_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1088_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1089_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1090_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1091_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1092_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1093_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1094_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1095_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1096_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1097_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1098_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1099_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1100_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1101_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1102_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1103_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1104_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1105_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1106_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1107_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1108_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1109_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1110_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1111_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1112_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1113_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1114_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1115_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1116_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1117_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1118_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1119_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1120_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1121_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1122_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1123_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1124_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1125_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1126_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1127_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1128_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1129_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1130_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1131_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1132_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1133_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1134_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1135_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1136_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1137_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1138_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1139_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1140_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1141_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1142_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1143_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1144_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1145_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1146_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1147_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1148_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1149_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1150_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1151_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1152_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1153_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1154_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1155_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1156_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1157_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1158_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1159_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1160_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1161_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1162_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1163_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1164_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1165_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1166_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1167_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1168_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1169_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1170_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1171_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1172_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1173_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1174_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1175_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1176_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1177_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1178_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1179_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1180_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1181_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1182_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1183_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1184_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1185_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1186_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1187_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1188_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1189_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1190_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1191_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1192_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1193_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1194_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1195_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1196_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1197_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1198_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1199_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1200_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1201_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1202_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1203_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1204_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1205_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1206_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1207_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1208_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1209_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1210_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1211_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1212_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1213_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1214_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1215_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1216_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1217_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1218_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1219_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1220_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1221_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1222_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1223_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1224_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1225_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1226_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1227_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1228_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1229_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1230_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1231_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1232_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1233_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1234_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1235_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1236_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1237_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1238_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1239_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1240_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1241_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1242_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1243_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1244_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1245_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1246_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1247_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1248_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1249_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1250_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1251_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1252_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1253_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1254_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1255_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1256_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1257_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1258_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1259_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1260_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1261_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1262_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1263_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1264_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1265_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1266_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1267_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1268_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1269_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1270_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1271_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1272_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1273_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1274_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1275_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1276_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1277_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1278_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1279_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1280_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1281_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1282_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1283_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1284_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1285_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1286_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1287_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1288_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1289_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1290_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1291_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1292_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1293_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1294_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1295_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1296_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1297_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1298_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1299_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1300_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1301_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1302_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1303_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1304_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1305_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1306_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1307_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1308_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1309_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1310_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1311_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1312_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1313_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1314_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1315_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1316_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1317_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1318_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1319_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1320_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1321_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1322_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1323_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1324_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1325_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1326_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1327_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1328_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1329_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1330_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1331_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1332_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1333_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1334_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1335_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1336_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1337_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1338_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1339_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1340_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1341_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1342_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1343_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1344_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1345_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1346_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1347_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1348_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1349_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1350_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1351_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1352_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1353_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1354_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1355_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1356_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1357_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1358_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1359_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1360_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1361_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1362_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1363_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1364_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1365_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1366_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1367_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1368_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1369_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1370_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1371_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1372_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1373_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1374_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1375_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1376_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1377_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1378_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1379_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1380_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1381_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1382_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1383_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1384_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1385_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1386_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1387_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1388_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1389_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1390_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1391_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1392_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1393_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1394_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1395_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1396_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1397_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1398_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1399_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1400_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1401_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1402_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1403_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1404_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1405_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1406_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1407_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1408_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1409_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1410_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1411_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1412_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1413_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1414_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1415_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1416_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1417_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1418_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1419_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1420_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1421_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1422_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1423_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1424_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1425_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1426_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1427_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1428_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1429_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1430_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1431_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1432_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1433_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1434_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1435_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1436_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1437_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1438_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1439_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1440_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1441_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1442_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1443_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1444_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1445_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1446_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1447_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1448_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1449_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1450_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1451_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1452_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1453_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1454_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1455_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1456_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1457_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1458_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1459_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1460_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1461_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1462_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1463_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1464_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1465_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1466_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1467_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1468_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1469_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1470_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1471_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1472_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1473_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1474_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1475_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1476_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1477_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1478_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1479_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1480_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1481_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1482_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1483_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1484_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1485_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1486_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1487_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1488_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1489_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1490_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1491_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1492_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1493_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1494_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1495_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1496_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1497_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1498_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1499_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1500_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1501_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1502_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1503_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1504_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1505_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1506_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1507_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1508_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1509_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1510_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1511_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1512_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1513_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1514_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1515_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1516_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1517_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1518_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1519_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1520_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1521_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1522_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1523_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1524_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1525_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1526_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1527_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1528_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1529_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1530_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1531_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1532_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1533_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1534_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1535_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1536_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1537_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1538_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1539_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1540_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1541_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1542_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1543_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1544_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1545_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1546_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1547_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1548_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1549_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1550_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1551_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1552_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1553_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1554_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1555_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1556_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1557_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1558_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1559_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1560_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1561_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1562_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1563_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1564_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1565_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1566_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1567_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1568_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1569_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1570_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1571_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1572_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1573_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1574_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1575_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1576_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1577_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1578_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1579_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1580_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1581_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1582_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1583_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1584_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1585_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1586_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1587_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1588_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1589_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1590_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1591_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1592_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1593_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1594_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1595_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1596_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1597_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1598_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1599_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1600_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1601_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1602_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1603_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1604_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1605_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1606_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1607_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1608_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1609_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1610_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1611_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1612_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1613_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1614_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1615_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1616_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1617_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1618_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1619_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1620_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1621_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1622_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1623_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1624_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1625_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1626_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1627_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1628_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1629_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1630_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1631_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1632_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1633_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1634_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1635_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1636_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1637_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1638_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1639_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1640_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1641_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1642_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1643_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1644_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1645_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1646_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1647_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1648_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1649_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1650_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1651_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1652_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1653_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1654_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1655_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1656_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1657_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1658_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1659_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1660_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1661_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1662_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1663_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1664_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1665_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1666_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1667_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1668_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1669_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1670_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1671_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1672_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1673_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1674_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1675_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1676_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1677_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1678_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1679_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1680_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1681_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1682_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1683_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1684_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1685_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1686_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1687_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1688_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1689_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1690_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1691_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1692_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1693_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1694_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1695_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1696_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1697_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1698_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1699_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1700_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1701_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1702_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1703_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1704_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1705_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1706_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1707_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1708_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1709_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1710_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1711_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1712_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1713_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1714_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1715_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1716_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1717_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1718_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1719_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1720_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1721_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1722_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1723_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1724_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1725_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1726_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1727_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1728_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1729_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1730_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1731_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1732_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1733_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1734_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1735_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1736_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1737_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1738_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1739_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1740_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1741_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1742_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1743_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1744_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1745_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1746_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1747_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1748_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1749_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1750_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1751_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1752_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1753_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1754_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1755_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1756_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1757_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1758_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1759_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1760_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1761_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1762_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1763_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1764_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1765_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1766_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1767_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1768_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1769_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1770_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1771_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1772_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1773_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1774_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1775_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1776_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1777_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1778_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1779_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1780_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1781_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1782_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1783_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1784_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1785_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1786_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1787_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1788_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1789_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1790_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1791_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1792_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1793_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1794_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1795_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1796_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1797_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1798_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1799_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1800_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1801_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1802_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1803_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1804_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1805_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1806_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1807_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1808_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1809_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1810_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1811_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1812_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1813_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1814_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1815_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1816_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1817_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1818_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1819_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1820_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1821_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1822_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1823_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1824_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1825_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1826_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1827_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1828_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1829_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1830_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1831_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1832_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1833_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1834_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1835_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1836_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1837_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1838_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1839_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1840_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1841_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1842_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1843_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1844_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1845_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1846_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1847_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1848_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1849_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1850_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1851_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1852_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1853_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1854_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1855_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1856_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1857_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1858_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1859_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1860_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1861_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1862_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1863_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1864_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1865_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1866_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1867_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1868_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1869_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1870_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1871_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1872_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1873_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1874_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1875_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1876_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1877_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1878_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1879_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1880_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1881_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1882_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1883_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1884_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1885_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1886_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1887_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1888_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1889_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1890_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1891_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1892_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1893_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1894_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1895_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1896_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1897_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1898_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1899_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1900_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1901_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1902_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1903_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1904_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1905_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1906_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1907_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1908_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1909_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1910_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1911_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1912_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1913_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1914_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1915_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1916_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1917_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1918_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1919_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1920_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1921_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1922_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1923_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1924_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1925_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_1926_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1927_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1928_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1929_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1930_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1931_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1932_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1933_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_1934_

| 이름         | 설명                                                                                                                            |                      타입                      | 기본값 |
| :----------- | :------------------------------------------------------------------------------------------------------------------------------ | :--------------------------------------------: | :-----: |
| `text`       | 메뉴 항목 내용.                                                                                                                |               `React.ReactNode`                |         |
| `action`     | 메뉴 항목 클릭 핸들러. 상위 드롭다운 메뉴 컴포넌트의 파라미터(`event` 및 `data`)를 받습니다.                                     | `(event: React.MouseEvent, data: any) => void` |         |
| `iconStart`  | 메뉴 항목 내용 앞에 오는 아이콘.                                                                                               |               `React.ReactNode`                |         |
| `iconEnd`    | 메뉴 항목 내용 뒤에 오는 아이콘. 항목에 하위 메뉴가 있는 경우 무시됩니다.                                                       |               `React.ReactNode`                |         |
| `hidden`     | 항목이 숨겨져 있는지 여부를 결정합니다.                                                                                         |                   `boolean`                    |         |
| `disabled`   | 항목이 비활성화되어 있는지 여부를 결정합니다.                                                                                   |                   `boolean`                    |         |
| `href`       | 이 속성을 가진 메뉴 항목은 지정된 위치로 연결되는 링크가 됩니다.                                                               |                    `string`                    |         |
| `target`     | `<a>` 태그의 `target` 속성과 동일합니다.                                                                                        |                    `string`                    |         |
| `rel`        | `<a>` 태그의 `rel` 속성과 동일합니다.                                                                                           |                    `string`                    |         |
| `extraProps` | 추가 메뉴 항목 속성.                                                                                                            |                    `object`                    |         |
| `title`      | 툴팁 텍스트.                                                                                                                    |                    `string`                    |         |
| `className`  | `class` HTML 속성 값.                                                                                                           |                    `string`                    |         |
| `items`      | 하위 메뉴 항목.                                                                                                                 |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |         |
| `popupProps` | 하위 메뉴 팝업 속성.                                                                                                            |                    `string`                    |         |
| `path`       | 루트에서 현재 항목까지의 인덱스 경로.                                                                                           |                   `number[]`                   |         |
| `closeMenu`  | 사용자 정의 `closeMenu` 콜백. 메인 메뉴를 닫는 대신 호출하여 메인 메뉴 이전의 하위 메뉴를 닫는 데 사용할 수 있습니다.             |                  `() => void`                  |         |

### SwitcherProps

| 이름        | 설명                                                         |     타입     |
| :---------- | :----------------------------------------------------------- | :----------: |
| `onClick`   | 스위처를 클릭했을 때 호출됩니다.                           | `() => void` |
| `onKeyDown` | 스위처에 포커스가 있고 액션 키가 눌렸을 때 호출됩니다. | `() => void` |