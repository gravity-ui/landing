O componente `DropdownMenu` oferece agrupamento de itens, submenus e um alternador personalizável. Os itens do menu suspenso são configurados com a propriedade `items`. Por padrão, o alternador do menu é um botão com o ícone de reticências (**⋯**), que pode ser substituído pela propriedade `renderSwitcher`.

```tsx
import {DropdownMenu} from '@gravity-ui/uikit/legacy';
```

GRAVITY_TRANSLATION_BLOCK_1_END

GRAVITY_TRANSLATION_BLOCK_2_END

## Itens agrupados

Os itens do `DropdownMenu` podem ser agrupados e visualmente separados de outros itens do menu, introduzindo arrays de itens do menu aninhados no array `items`.

GRAVITY_TRANSLATION_BLOCK_3_END

GRAVITY_TRANSLATION_BLOCK_4_END

## Submenus

A propriedade `items` em um item individual do menu adiciona sub-itens aninhados a esse item.

Os itens do menu com submenus recebem as seguintes classes adicionais para permitir estilização extra:

- `.g-dropdown-menu-legacy__menu-item_with-submenu`: Para itens com mais de um item aninhado.
- `.g-dropdown-menu-legacy__menu-item_active-parent`: Para o item cujo submenu está atualmente aberto.

GRAVITY_TRANSLATION_BLOCK_5_END

GRAVITY_TRANSLATION_BLOCK_6_END

## Alternador de menu personalizado

Para configurar o alternador do menu, use a propriedade `renderSwitcher`. Pode ser qualquer função que retorne um componente React (ou qualquer `(props: SwitcherProps) => React.ReactNode` em termos de TypeScript, veja [`SwitcherProps`](#switcherprops) abaixo). Por padrão, o alternador do menu é um botão com o ícone de reticências (**⋯**).

GRAVITY_TRANSLATION_BLOCK_7_END

GRAVITY_TRANSLATION_BLOCK_8_END

O exemplo acima é simplificado para demonstrar a ideia do alternador de menu personalizável. Em uma aplicação real, geralmente é recomendado que o alternador de menu clicável seja um componente acessível com teclado e outras tecnologias assistivas, como um botão.

## Ícones personalizados

Você pode adicionar ícones personalizados a um item do `DropdownMenu` usando a propriedade `iconStart` ou `iconEnd`. Por padrão, os itens do `DropdownMenu` não possuem ícones.

Você pode alterar o ícone do alternador do menu com as propriedades `renderSwitcher` do `DropdownMenu`. Por padrão, o alternador do menu é um botão com o ícone de reticências (**⋯**).

GRAVITY_TRANSLATION_BLOCK_9_END

GRAVITY_TRANSLATION_BLOCK_10_END

## Propriedades

| Nome                       | Descrição                                                                                        |                        Tipo                        |    Padrão    |
| :------------------------- | :------------------------------------------------------------------------------------------------- | :------------------------------------------------: | :----------: |
| `items`                    | Matriz de itens. Matrizes aninhadas de itens representam grupos visualmente separados.                        | `(DropdownMenuItem \| DropdownMenuItem[])[] \| []` |              |
| `data`                     | Uma carga útil fornecida às ações chamadas do menu. (Isso pode ser útil para menus de contexto.)    |                       `any`                        |              |
| `icon`                     | Ícone do `switcher` padrão.                                                                    |                 `React.ReactNode`                  | Ícone de elipse |
| `size`                     | Aplicado tanto ao `switcher` padrão quanto ao menu.                                               |            `'s' \| 'm' \| 'l' \| 'xl'`             |     `'m'`     |
| `disabled`                 | Definir esta propriedade como `true` desabilita o botão `switcher` e impede a abertura do menu. |                     `boolean`                      |              |
| `renderSwitcher`           | Função de renderização para o controle de alternância do menu.                                                       |                 `React.ReactNode`                  |              |
| `switcherWrapperClassName` | Valor para a propriedade `className` do componente pai do `switcher`.                           |                      `string`                      |              |
| `defaultSwitcherProps`     | Propriedades padrão do `switcher`.                                                                     |                   `ButtonProps`                    |              |
| `defaultSwitcherClassName` | Valor para a propriedade `className` do `switcher` padrão.                                      |                      `string`                      |              |
| `menuProps`                | Substitui as propriedades padrão do popup do menu suspenso.                                              |                    `MenuProps`                     |              |
| `popupProps`               | Substitui as propriedades padrão do popup.                                                            |                    `PopupProps`                    |              |
| `open`                     | Alterna a visibilidade do menu suspenso.                                                                  |                     `boolean`                      |              |
| `onOpenToggle`             | Chamado quando o menu é aberto ou fechado.                                                          |                    `() => void`                    |              |
| `onSwitcherClick`          | Chamado quando o `switcher` é clicado.                                                                 |       `React.MouseEventHandler<HTMLElement>`       |              |
| `hideOnScroll`             | Especifica se deve ocultar o menu quando um elemento pai é rolado.                              |                     `boolean`                      |    `true`     |
| `children`                 | Conteúdo personalizado dentro do popup do menu.                                                              |                 `React.ReactNode`                  |              |

### DropdownMenuItem

Este tipo descreve itens individuais de menu suspenso.
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This component renders a menu that can be triggered by a button or other element.
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenu.Trigger

This component is used to render the element that will trigger the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu.Content

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.Group

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.Sub

This component is used to create nested submenus.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenu.SubContent

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenu.Label

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenu.Separator

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenu.CheckboxItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenu.RadioItem

This component is used to render a radio item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenu.ScrollArea

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenu.Root

This component is the root of the dropdown menu. It should wrap all other DropdownMenu components.
GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenu.Portal

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and overflow.
GRAVITY_TRANSLATION_BLOCK_15_END
### DropdownMenu.Arrow

This component is used to render an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenu.Viewport

This component is used to render the viewport of the dropdown menu. It is typically used in conjunction with `DropdownMenu.Portal` and `DropdownMenu.Content`.
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenu.ItemIndicator

This component is used to render an indicator for checked or selected items in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenu.RadioGroup

This component is used to group radio items in the dropdown menu, ensuring that only one radio item can be selected at a time within the group.
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenu.SubTriggerProps

Props for the `DropdownMenu.SubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenu.SubContentProps

Props for the `DropdownMenu.SubContent` component.
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenu.CheckboxItemProps

Props for the `DropdownMenu.CheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenu.RadioItemProps

Props for the `DropdownMenu.RadioItem` component.
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenu.ItemProps

Props for the `DropdownMenu.Item` component.
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenu.TriggerProps

Props for the `DropdownMenu.Trigger` component.
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenu.ContentProps

Props for the `DropdownMenu.Content` component.
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenu.GroupProps

Props for the `DropdownMenu.Group` component.
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenu.LabelProps

Props for the `DropdownMenu.Label` component.
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenu.SeparatorProps

Props for the `DropdownMenu.Separator` component.
GRAVITY_TRANSLATION_BLOCK_29_END
### DropdownMenu.RootProps

Props for the `DropdownMenu.Root` component.
GRAVITY_TRANSLATION_BLOCK_30_END
### DropdownMenu.PortalProps

Props for the `DropdownMenu.Portal` component.
GRAVITY_TRANSLATION_BLOCK_31_END
### DropdownMenu.ArrowProps

Props for the `DropdownMenu.Arrow` component.
GRAVITY_TRANSLATION_BLOCK_32_END
### DropdownMenu.ViewportProps

Props for the `DropdownMenu.Viewport` component.
GRAVITY_TRANSLATION_BLOCK_33_END
### DropdownMenu.ItemIndicatorProps

Props for the `DropdownMenu.ItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_34_END
### DropdownMenu.RadioGroupProps

Props for the `DropdownMenu.RadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_35_END
### DropdownMenu.SubProps

Props for the `DropdownMenu.Sub` component.
GRAVITY_TRANSLATION_BLOCK_36_END
### DropdownMenu.ScrollAreaProps

Props for the `DropdownMenu.ScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_37_END
### DropdownMenu.MenuItem

This type describes individual dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_38_END
### DropdownMenu.DropdownMenuItem

This type describes individual dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_39_END
### DropdownMenu.DropdownMenuCheckboxItem

This type describes individual dropdown menu checkbox items.
GRAVITY_TRANSLATION_BLOCK_40_END
### DropdownMenu.DropdownMenuRadioItem

This type describes individual dropdown menu radio items.
GRAVITY_TRANSLATION_BLOCK_41_END
### DropdownMenu.DropdownMenuLabel

This type describes labels for dropdown menu groups.
GRAVITY_TRANSLATION_BLOCK_42_END
### DropdownMenu.DropdownMenuSeparator

This type describes separators for dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_43_END
### DropdownMenu.DropdownMenuTrigger

This type describes the trigger element for a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_44_END
### DropdownMenu.DropdownMenuContent

This type describes the content of a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_45_END
### DropdownMenu.DropdownMenuGroup

This type describes a group of related items within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_46_END
### DropdownMenu.DropdownMenuSub

This type describes a nested submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_47_END
### DropdownMenu.DropdownMenuSubTrigger

This type describes the trigger element for a nested submenu.
GRAVITY_TRANSLATION_BLOCK_48_END
### DropdownMenu.DropdownMenuSubContent

This type describes the content of a nested submenu.
GRAVITY_TRANSLATION_BLOCK_49_END
### DropdownMenu.DropdownMenuScrollArea

This type describes a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_50_END
### DropdownMenu.DropdownMenuPortal

This type describes a portal for rendering dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_51_END
### DropdownMenu.DropdownMenuArrow

This type describes an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_52_END
### DropdownMenu.DropdownMenuViewPort

This type describes the viewport of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_53_END
### DropdownMenu.DropdownMenuItemIndicator

This type describes an indicator for checked or selected items in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_54_END
### DropdownMenu.DropdownMenuRadioGroup

This type describes a group of radio items within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_55_END
### DropdownMenu.DropdownMenuRoot

This type describes the root component of a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_56_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_57_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_58_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_59_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_60_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_61_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_62_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_63_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_64_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_65_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_66_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_67_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_68_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_69_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_70_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_71_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_72_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_73_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_74_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_75_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_76_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_77_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_78_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_79_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_80_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_81_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_82_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_83_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_84_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_85_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_86_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_87_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_88_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_89_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_90_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_91_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_92_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_93_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_94_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_95_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_96_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_97_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_98_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_99_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_100_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_101_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_102_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_103_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_104_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_105_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_106_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_107_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_108_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_109_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_110_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_111_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_112_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_113_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_114_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_115_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_116_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_117_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_118_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_119_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_120_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_121_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_122_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_123_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_124_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_125_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_126_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_127_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_128_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_129_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_130_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_131_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_132_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_133_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_134_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_135_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_136_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_137_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_138_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_139_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_140_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_141_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_142_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_143_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_144_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_145_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_146_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_147_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_148_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_149_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_150_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_151_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_152_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_153_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_154_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_155_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_156_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_157_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_158_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_159_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_160_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_161_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_162_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_163_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_164_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_165_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_166_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_167_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_168_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_169_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_170_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_171_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_172_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_173_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_174_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_175_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_176_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_177_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_178_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_179_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_180_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_181_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_182_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_183_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_184_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_185_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_186_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_187_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_188_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_189_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_190_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_191_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_192_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_193_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_194_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_195_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_196_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_197_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_198_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_199_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_200_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_201_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_202_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_203_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_204_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_205_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_206_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_207_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_208_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_209_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_210_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_211_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_212_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_213_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_214_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_215_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_216_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_217_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_218_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_219_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_220_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_221_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_222_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_223_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_224_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_225_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_226_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_227_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_228_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_229_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_230_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_231_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_232_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_233_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_234_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_235_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_236_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_237_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_238_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_239_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_240_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_241_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_242_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_243_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_244_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_245_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_246_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_247_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_248_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_249_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_250_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_251_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_252_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_253_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_254_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_255_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_256_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_257_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_258_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_259_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_260_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_261_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_262_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_263_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_264_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_265_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_266_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_267_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_268_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_269_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_270_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_271_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_272_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_273_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_274_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_275_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_276_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_277_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_278_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_279_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_280_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_281_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_282_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_283_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_284_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_285_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_286_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_287_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_288_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_289_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_290_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_291_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_292_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_293_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_294_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_295_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_296_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_297_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_298_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_299_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_300_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_301_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_302_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_303_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_304_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_305_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_306_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_307_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_308_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_309_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_310_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_311_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_312_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_313_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_314_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_315_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_316_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_317_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_318_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_319_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_320_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_321_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_322_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_323_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_324_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_325_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_326_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_327_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_328_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_329_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_330_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_331_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_332_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_333_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_334_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_335_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_336_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_337_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_338_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_339_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_340_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_341_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_342_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_343_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_344_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_345_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_346_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_347_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_348_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_349_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_350_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_351_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_352_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_353_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_354_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_355_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_356_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_357_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_358_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_359_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_360_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_361_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_362_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_363_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_364_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_365_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_366_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_367_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_368_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_369_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_370_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_371_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_372_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_373_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_374_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_375_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_376_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_377_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_378_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_379_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_380_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_381_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_382_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_383_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_384_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_385_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_386_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_387_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_388_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_389_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_390_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_391_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_392_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_393_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_394_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_395_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_396_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_397_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_398_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_399_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_400_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_401_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_402_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_403_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_404_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_405_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_406_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_407_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_408_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_409_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_410_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_411_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_412_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_413_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_414_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_415_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_416_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_417_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_418_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_419_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_420_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_421_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_422_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_423_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_424_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_425_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_426_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_427_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_428_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_429_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_430_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_431_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_432_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_433_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_434_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_435_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_436_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_437_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_438_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_439_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_440_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_441_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_442_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_443_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_444_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_445_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_446_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_447_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_448_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_449_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_450_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_451_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_452_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_453_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_454_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_455_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_456_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_457_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_458_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_459_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_460_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_461_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_462_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_463_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_464_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_465_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_466_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_467_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_468_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_469_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_470_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_471_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_472_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_473_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_474_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_475_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_476_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_477_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_478_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_479_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_480_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_481_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_482_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_483_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_484_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_485_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_486_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_487_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_488_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_489_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_490_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_491_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_492_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_493_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_494_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_495_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_496_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_497_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_498_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_499_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_500_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_501_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_502_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_503_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_504_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_505_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_506_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_507_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_508_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_509_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_510_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_511_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_512_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_513_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_514_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_515_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_516_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_517_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_518_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_519_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_520_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_521_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_522_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_523_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_524_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_525_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_526_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_527_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_528_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_529_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_530_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_531_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_532_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_533_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_534_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_535_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_536_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_537_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_538_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_539_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_540_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_541_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_542_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_543_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_544_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_545_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_546_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_547_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_548_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_549_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_550_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_551_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_552_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_553_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_554_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_555_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_556_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_557_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_558_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_559_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_560_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_561_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_562_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_563_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_564_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_565_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_566_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_567_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_568_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_569_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_570_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_571_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_572_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_573_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_574_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_575_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_576_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_577_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_578_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_579_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_580_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_581_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_582_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_583_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_584_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_585_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_586_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_587_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_588_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_589_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_590_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_591_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_592_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_593_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_594_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_595_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_596_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_597_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_598_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_599_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_600_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_601_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_602_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_603_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_604_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_605_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_606_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_607_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_608_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_609_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_610_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_611_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_612_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_613_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_614_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_615_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_616_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_617_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_618_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_619_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_620_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_621_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_622_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_623_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_624_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_625_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_626_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_627_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_628_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_629_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_630_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_631_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_632_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_633_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_634_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_635_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_636_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_637_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_638_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_639_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_640_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_641_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_642_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_643_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_644_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_645_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_646_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_647_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_648_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_649_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_650_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_651_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_652_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_653_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_654_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_655_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_656_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_657_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_658_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_659_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_660_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_661_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_662_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_663_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_664_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_665_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_666_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_667_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_668_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_669_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_670_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_671_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_672_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_673_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_674_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_675_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_676_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_677_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_678_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_679_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_680_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_681_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_682_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_683_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_684_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_685_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_686_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_687_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_688_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_689_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_690_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_691_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_692_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_693_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_694_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_695_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_696_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_697_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_698_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_699_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_700_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_701_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_702_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_703_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_704_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_705_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_706_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_707_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_708_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_709_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_710_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_711_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_712_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_713_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_714_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_715_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_716_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_717_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_718_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_719_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_720_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_721_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_722_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_723_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_724_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_725_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_726_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_727_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_728_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_729_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_730_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_731_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_732_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_733_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_734_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_735_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_736_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_737_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_738_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_739_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_740_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_741_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_742_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_743_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_744_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_745_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_746_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_747_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_748_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_749_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_750_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_751_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_752_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_753_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_754_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_755_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_756_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_757_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_758_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_759_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_760_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_761_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_762_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_763_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_764_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_765_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_766_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_767_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_768_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_769_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_770_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_771_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_772_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_773_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_774_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_775_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_776_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_777_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_778_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_779_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_780_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_781_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_782_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_783_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_784_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_785_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_786_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_787_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_788_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_789_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_790_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_791_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_792_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_793_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_794_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_795_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_796_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_797_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_798_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_799_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_800_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_801_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_802_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_803_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_804_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_805_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_806_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_807_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_808_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_809_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_810_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_811_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_812_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_813_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_814_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_815_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_816_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_817_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_818_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_819_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_820_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_821_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_822_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_823_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_824_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_825_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_826_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_827_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_828_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_829_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_830_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_831_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_832_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_833_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_834_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_835_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_836_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_837_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_838_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_839_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_840_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_841_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_842_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_843_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_844_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_845_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_846_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_847_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_848_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_849_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_850_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_851_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_852_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_853_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_854_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_855_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_856_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_857_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_858_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_859_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_860_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_861_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_862_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_863_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_864_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_865_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_866_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_867_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_868_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_869_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_870_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_871_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_872_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_873_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_874_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_875_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_876_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_877_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_878_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_879_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_880_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_881_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_882_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_883_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_884_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_885_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_886_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_887_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_888_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_889_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_890_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_891_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_892_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_893_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_894_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_895_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_896_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_897_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_898_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_899_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_900_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_901_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_902_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_903_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_904_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_905_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_906_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_907_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_908_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_909_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_910_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_911_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_912_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_913_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_914_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_915_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_916_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_917_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_918_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_919_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_920_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_921_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_922_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_923_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_924_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_925_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_926_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_927_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_928_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_929_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_930_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_931_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_932_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_933_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_934_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_935_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_936_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_937_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_938_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_939_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_940_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_941_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_942_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_943_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_944_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_945_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_946_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_947_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_948_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_949_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_950_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_951_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_952_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_953_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_954_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_955_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_956_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_957_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_958_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_959_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_960_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_961_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_962_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_963_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_964_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_965_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_966_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_967_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_968_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_969_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_970_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_971_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_972_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_973_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_974_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_975_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_976_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_977_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_978_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_979_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_980_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_981_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_982_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_983_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_984_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_985_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_986_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_987_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_988_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_989_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_990_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_991_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_992_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_993_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_994_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_995_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_996_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_997_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_998_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_999_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1000_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1001_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1002_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1003_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1004_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1005_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1006_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_1007_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1008_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1009_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1010_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1011_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1012_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1013_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1014_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_1015_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_1016_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_1017_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_1018_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_1019_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1020_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_1021_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_1022_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1023_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_1024_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1025_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1026_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1027_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1028_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1029_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1030_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1031_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_1032_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1033_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1034_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1035_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1036_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1037_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1038_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1039_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_1040_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_1041_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_1042_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_1043_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_1044_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1045_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_1046_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_1047_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1048_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_1049_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1050_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1051_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1052_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1053_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1054_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1055_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1056_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_1057_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1058_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1059_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1060_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1061_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1062_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1063_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1064_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_1065_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_1066_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_1067_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_1068_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_1069_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1070_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_1071_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_1072_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1073_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_1074_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1075_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1076_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1077_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1078_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1079_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1080_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1081_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_1082_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1083_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1084_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1085_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1086_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1087_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1088_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1089_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_1090_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_1091_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_1092_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_1093_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_1094_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1095_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_1096_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_1097_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1098_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_1099_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1100_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1101_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1102_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1103_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1104_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1105_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1106_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_1107_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1108_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1109_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1110_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1111_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1112_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1113_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1114_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_1115_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_1116_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_1117_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_1118_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_1119_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1120_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_1121_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_1122_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1123_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_1124_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1125_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1126_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1127_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1128_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1129_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1130_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1131_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_1132_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1133_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1134_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1135_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1136_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1137_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1138_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1139_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_1140_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_1141_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_1142_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_1143_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_1144_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1145_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_1146_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_1147_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1148_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_1149_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1150_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1151_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1152_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1153_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1154_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1155_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1156_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_1157_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1158_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1159_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1160_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1161_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1162_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1163_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1164_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_1165_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_1166_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_1167_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_1168_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_1169_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1170_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_1171_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_1172_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1173_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_1174_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1175_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1176_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1177_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1178_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1179_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1180_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1181_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_1182_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1183_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1184_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1185_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1186_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1187_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1188_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1189_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_1190_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_1191_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_1192_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_1193_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_1194_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1195_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_1196_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_1197_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1198_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_1199_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1200_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1201_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1202_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1203_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1204_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1205_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1206_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_1207_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1208_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1209_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1210_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1211_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1212_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1213_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1214_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_1215_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_1216_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_1217_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_1218_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_1219_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1220_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_1221_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_1222_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1223_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_1224_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1225_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1226_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1227_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1228_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1229_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1230_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1231_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_1232_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1233_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1234_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1235_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1236_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1237_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1238_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1239_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_1240_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_1241_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_1242_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_1243_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_1244_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1245_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_1246_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_1247_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1248_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_1249_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1250_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1251_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1252_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1253_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1254_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1255_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1256_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_1257_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1258_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1259_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1260_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1261_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1262_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1263_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1264_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_1265_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_1266_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_1267_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_1268_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_1269_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1270_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_1271_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_1272_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1273_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_1274_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1275_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1276_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1277_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1278_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1279_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1280_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1281_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_1282_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1283_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1284_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1285_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1286_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1287_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1288_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1289_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_1290_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_1291_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_1292_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_1293_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_1294_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1295_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_1296_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_1297_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1298_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_1299_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1300_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1301_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1302_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1303_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1304_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1305_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1306_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_1307_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1308_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1309_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1310_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1311_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1312_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1313_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1314_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_1315_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_1316_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_1317_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_1318_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_1319_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1320_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_1321_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_1322_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1323_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_1324_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1325_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1326_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1327_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1328_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1329_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1330_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1331_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_1332_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1333_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1334_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1335_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1336_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1337_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1338_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1339_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_1340_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_1341_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_1342_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_1343_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_1344_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1345_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_1346_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_1347_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1348_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_1349_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1350_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1351_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1352_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1353_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1354_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1355_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1356_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_1357_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1358_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1359_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1360_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1361_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1362_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1363_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1364_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_1365_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_1366_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_1367_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_1368_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_1369_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1370_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_1371_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_1372_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1373_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_1374_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1375_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1376_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1377_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1378_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1379_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1380_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1381_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_1382_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1383_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1384_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1385_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1386_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1387_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1388_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1389_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_1390_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_1391_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_1392_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_1393_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_1394_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1395_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_1396_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_1397_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1398_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_1399_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1400_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1401_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1402_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1403_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1404_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1405_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1406_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_1407_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1408_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1409_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1410_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1411_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1412_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1413_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1414_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_1415_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_1416_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_1417_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_1418_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_1419_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1420_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_1421_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_1422_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1423_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_1424_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1425_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1426_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1427_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1428_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1429_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1430_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1431_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_1432_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1433_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1434_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1435_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1436_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1437_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1438_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1439_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_1440_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_1441_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_1442_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_1443_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_1444_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1445_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_1446_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_1447_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1448_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_1449_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1450_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1451_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1452_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1453_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1454_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1455_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1456_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_1457_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1458_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1459_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1460_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1461_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1462_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1463_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1464_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_1465_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_1466_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_1467_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_1468_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_1469_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1470_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_1471_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_1472_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1473_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_1474_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1475_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1476_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1477_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1478_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1479_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1480_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1481_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_1482_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1483_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1484_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1485_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1486_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1487_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1488_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1489_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_1490_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_1491_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_1492_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_1493_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_1494_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1495_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_1496_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_1497_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1498_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_1499_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1500_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1501_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1502_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1503_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1504_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1505_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1506_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_1507_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1508_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1509_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1510_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1511_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1512_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1513_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1514_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_1515_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_1516_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_1517_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_1518_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_1519_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1520_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_1521_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_1522_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1523_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_1524_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1525_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1526_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1527_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1528_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1529_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1530_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1531_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_1532_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1533_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1534_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1535_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1536_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1537_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1538_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1539_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_1540_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_1541_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_1542_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_1543_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_1544_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1545_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_1546_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_1547_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1548_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_1549_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1550_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1551_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1552_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1553_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1554_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1555_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1556_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_1557_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1558_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1559_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1560_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1561_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1562_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1563_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1564_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_1565_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_1566_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_1567_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_1568_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_1569_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1570_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_1571_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_1572_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1573_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_1574_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1575_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1576_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1577_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1578_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1579_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1580_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1581_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_1582_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1583_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1584_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1585_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1586_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1587_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1588_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1589_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_1590_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_1591_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_1592_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_1593_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_1594_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1595_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_1596_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_1597_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1598_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_1599_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1600_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1601_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1602_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1603_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1604_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1605_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1606_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_1607_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1608_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1609_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1610_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1611_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1612_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1613_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1614_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_1615_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_1616_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_1617_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_1618_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_1619_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1620_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_1621_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_1622_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1623_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_1624_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1625_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1626_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1627_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1628_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1629_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1630_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1631_END
### DropdownMenu.DropdownMenuRootProps

Props for the `DropdownMenu.DropdownMenuRoot` component.
GRAVITY_TRANSLATION_BLOCK_1632_END
### DropdownMenu.DropdownMenuPortalProps

Props for the `DropdownMenu.DropdownMenuPortal` component.
GRAVITY_TRANSLATION_BLOCK_1633_END
### DropdownMenu.DropdownMenuArrowProps

Props for the `DropdownMenu.DropdownMenuArrow` component.
GRAVITY_TRANSLATION_BLOCK_1634_END
### DropdownMenu.DropdownMenuViewPortProps

Props for the `DropdownMenu.DropdownMenuViewPort` component.
GRAVITY_TRANSLATION_BLOCK_1635_END
### DropdownMenu.DropdownMenuItemIndicatorProps

Props for the `DropdownMenu.DropdownMenuItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_1636_END
### DropdownMenu.DropdownMenuRadioGroupProps

Props for the `DropdownMenu.DropdownMenuRadioGroup` component.
GRAVITY_TRANSLATION_BLOCK_1637_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenuSub` component.
GRAVITY_TRANSLATION_BLOCK_1638_END
### DropdownMenu.DropdownMenuScrollAreaProps

Props for the `DropdownMenu.DropdownMenuScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_1639_END
### DropdownMenu.DropdownMenuCheckboxItemProps

Props for the `DropdownMenu.DropdownMenuCheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_1640_END
### DropdownMenu.DropdownMenuRadioItemProps

Props for the `DropdownMenu.DropdownMenuRadioItem` component.
GRAVITY_TRANSLATION_BLOCK_1641_END
### DropdownMenu.DropdownMenuItemProps

Props for the `DropdownMenu.DropdownMenuItem` component.
GRAVITY_TRANSLATION_BLOCK_1642_END
### DropdownMenu.DropdownMenuLabelProps

Props for the `DropdownMenu.DropdownMenuLabel` component.
GRAVITY_TRANSLATION_BLOCK_1643_END
### DropdownMenu.DropdownMenuSeparatorProps

Props for the `DropdownMenu.DropdownMenuSeparator` component.
GRAVITY_TRANSLATION_BLOCK_1644_END
### DropdownMenu.DropdownMenuTriggerProps

Props for the `DropdownMenu.DropdownMenuTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1645_END
### DropdownMenu.DropdownMenuContentProps

Props for the `DropdownMenu.DropdownMenuContent` component.
GRAVITY_TRANSLATION_BLOCK_1646_END
### DropdownMenu.DropdownMenuGroupProps

Props for the `DropdownMenu.DropdownMenuGroup` component.
GRAVITY_TRANSLATION_BLOCK_1647_END
### DropdownMenu.DropdownMenuSubTriggerProps

Props for the `DropdownMenu.DropdownMenuSubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_1648_END
### DropdownMenu.DropdownMenuSubContentProps

Props for the `DropdownMenu.DropdownMenuSubContent` component.
GRAVITY_TRANSLATION_BLOCK_1649_END
### DropdownMenu.DropdownMenuSubProps

Props for the `DropdownMenu.DropdownMenu

| Nome         | Descrição                                                                                                                             |                      Tipo                      | Padrão |
| :----------- | :------------------------------------------------------------------------------------------------------------------------------------ | :--------------------------------------------: | :-----: |
| `text`       | Conteúdo do item do menu.                                                                                                             |               `React.ReactNode`                |         |
| `action`     | Manipulador de clique do item do menu. Ele recebe os parâmetros do componente pai do menu suspenso (tanto `event` quanto `data`).      | `(event: React.MouseEvent, data: any) => void` |         |
| `iconStart`  | Ícone do item do menu antes do conteúdo do item.                                                                                      |               `React.ReactNode`                |         |
| `iconEnd`    | Ícone do item do menu após o conteúdo do item. Ignorado se o item tiver um submenu.                                                    |               `React.ReactNode`                |         |
| `hidden`     | Determina se o item está oculto.                                                                                                      |                   `boolean`                    |         |
| `disabled`   | Determina se o item está desabilitado.                                                                                                |                   `boolean`                    |         |
| `href`       | O item do menu com esta propriedade se torna um link para o local especificado.                                                        |                    `string`                    |         |
| `target`     | Igual ao atributo `target` da tag `<a>`.                                                                                             |                    `string`                    |         |
| `rel`        | Igual ao atributo `rel` da tag `<a>`.                                                                                                |                    `string`                    |         |
| `extraProps` | Propriedades adicionais do item do menu.                                                                                              |                    `object`                    |         |
| `title`      | Texto da dica de ferramenta.                                                                                                          |                    `string`                    |         |
| `className`  | Valor do atributo HTML `class`.                                                                                                        |                    `string`                    |         |
| `items`      | Itens do submenu.                                                                                                                     |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |         |
| `popupProps` | Propriedades do popup do submenu.                                                                                                     |                    `string`                    |         |
| `path`       | Caminho dos índices da raiz até o item atual.                                                                                         |                   `number[]`                   |         |
| `closeMenu`  | Callback `closeMenu` personalizado. Ele pode ser chamado em vez de fechar o menu principal e usado para fechar submenus antes do menu principal. |                  `() => void`                  |         |

### SwitcherProps

| Nome        | Descrição                                                              |     Tipo     |
| :---------- | :--------------------------------------------------------------------- | :----------: |
| `onClick`   | Chamado quando o seletor é clicado.                                    | `() => void` |
| `onKeyDown` | Chamado quando o seletor está focado e a tecla de ação é pressionada. | `() => void` |