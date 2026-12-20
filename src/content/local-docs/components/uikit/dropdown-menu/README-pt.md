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
| `icon`                     | Ícone do `switcher` padrão.                                                                    |                 `React.ReactNode`                  | Ícone de reticências |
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

This component is used to render the dropdown menu itself.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.Group

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.Sub

This component is used to create nested submenus.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.SubTrigger

This component is used to render the element that will trigger a submenu.
GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenu.SubContent

This component is used to render the submenu itself.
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
### DropdownMenu.RadioGroup

This component is used to group radio items in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenu.Separator

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenu.Shortcut

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_15_END
### DropdownMenu.Icon

This component is used to render an icon next to a menu item.
GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenu.Portal

This component is used to render the dropdown menu in a different part of the DOM, typically the `body`. This is useful for avoiding CSS stacking context issues.
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenu.ScrollArea

This component is used to create a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenu.Viewport

This component is used to render the viewport of the dropdown menu. This is useful for controlling the size and position of the menu.
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenu.Arrow

This component is used to render an arrow that points from the dropdown menu to the trigger element.
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenu.TriggerItem

This component is used to render a menu item that triggers another action or element.
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenu.ItemIndicator

This component is used to render an indicator for selected items, such as checkboxes or radio buttons.
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenu.SubTriggerItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenu.SubContentItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenu.LabelItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenu.SeparatorItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenu.CheckboxItemIndicator

This component is used to render an indicator for a checkbox item.
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenu.RadioItemIndicator

This component is used to render an indicator for a radio item.
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenu.ShortcutItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_29_END
### DropdownMenu.IconItem

This component is used to render an icon next to a menu item.
GRAVITY_TRANSLATION_BLOCK_30_END
### DropdownMenu.PortalItem

This component is used to render a menu item within a portal.
GRAVITY_TRANSLATION_BLOCK_31_END
### DropdownMenu.ScrollAreaItem

This component is used to render a menu item within a scrollable area.
GRAVITY_TRANSLATION_BLOCK_32_END
### DropdownMenu.ViewportItem

This component is used to render a menu item within the viewport of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_33_END
### DropdownMenu.ArrowItem

This component is used to render an arrow next to a menu item.
GRAVITY_TRANSLATION_BLOCK_34_END
### DropdownMenu.TriggerItemContent

This component is used to render the content of a trigger item.
GRAVITY_TRANSLATION_BLOCK_35_END
### DropdownMenu.SubTriggerItemContent

This component is used to render the content of a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_36_END
### DropdownMenu.SubContentItemContent

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_37_END
### DropdownMenu.LabelItemContent

This component is used to render the content of a label item.
GRAVITY_TRANSLATION_BLOCK_38_END
### DropdownMenu.SeparatorItemContent

This component is used to render the content of a separator item.
GRAVITY_TRANSLATION_BLOCK_39_END
### DropdownMenu.CheckboxItemIndicatorContent

This component is used to render the content of a checkbox item indicator.
GRAVITY_TRANSLATION_BLOCK_40_END
### DropdownMenu.RadioItemIndicatorContent

This component is used to render the content of a radio item indicator.
GRAVITY_TRANSLATION_BLOCK_41_END
### DropdownMenu.ShortcutItemContent

This component is used to render the content of a shortcut item.
GRAVITY_TRANSLATION_BLOCK_42_END
### DropdownMenu.IconItemContent

This component is used to render the content of an icon item.
GRAVITY_TRANSLATION_BLOCK_43_END
### DropdownMenu.PortalItemContent

This component is used to render the content of a portal item.
GRAVITY_TRANSLATION_BLOCK_44_END
### DropdownMenu.ScrollAreaItemContent

This component is used to render the content of a scrollable area item.
GRAVITY_TRANSLATION_BLOCK_45_END
### DropdownMenu.ViewportItemContent

This component is used to render the content of a viewport item.
GRAVITY_TRANSLATION_BLOCK_46_END
### DropdownMenu.ArrowItemContent

This component is used to render the content of an arrow item.
GRAVITY_TRANSLATION_BLOCK_47_END
### DropdownMenu.TriggerItemIndicator

This component is used to render an indicator for a trigger item.
GRAVITY_TRANSLATION_BLOCK_48_END
### DropdownMenu.SubTriggerItemIndicator

This component is used to render an indicator for a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_49_END
### DropdownMenu.SubContentItemIndicator

This component is used to render an indicator for a submenu content item.
GRAVITY_TRANSLATION_BLOCK_50_END
### DropdownMenu.LabelItemIndicator

This component is used to render an indicator for a label item.
GRAVITY_TRANSLATION_BLOCK_51_END
### DropdownMenu.SeparatorItemIndicator

This component is used to render an indicator for a separator item.
GRAVITY_TRANSLATION_BLOCK_52_END
### DropdownMenu.CheckboxItemIndicatorIndicator

This component is used to render an indicator for a checkbox item indicator.
GRAVITY_TRANSLATION_BLOCK_53_END
### DropdownMenu.RadioItemIndicatorIndicator

This component is used to render an indicator for a radio item indicator.
GRAVITY_TRANSLATION_BLOCK_54_END
### DropdownMenu.ShortcutItemIndicator

This component is used to render an indicator for a shortcut item.
GRAVITY_TRANSLATION_BLOCK_55_END
### DropdownMenu.IconItemIndicator

This component is used to render an indicator for an icon item.
GRAVITY_TRANSLATION_BLOCK_56_END
### DropdownMenu.PortalItemIndicator

This component is used to render an indicator for a portal item.
GRAVITY_TRANSLATION_BLOCK_57_END
### DropdownMenu.ScrollAreaItemIndicator

This component is used to render an indicator for a scrollable area item.
GRAVITY_TRANSLATION_BLOCK_58_END
### DropdownMenu.ViewportItemIndicator

This component is used to render an indicator for a viewport item.
GRAVITY_TRANSLATION_BLOCK_59_END
### DropdownMenu.ArrowItemIndicator

This component is used to render an indicator for an arrow item.
GRAVITY_TRANSLATION_BLOCK_60_END
### DropdownMenu.TriggerItemIndicatorContent

This component is used to render the content of a trigger item indicator.
GRAVITY_TRANSLATION_BLOCK_61_END
### DropdownMenu.SubTriggerItemIndicatorContent

This component is used to render the content of a submenu trigger item indicator.
GRAVITY_TRANSLATION_BLOCK_62_END
### DropdownMenu.SubContentItemIndicatorContent

This component is used to render the content of a submenu content item indicator.
GRAVITY_TRANSLATION_BLOCK_63_END
### DropdownMenu.LabelItemIndicatorContent

This component is used to render the content of a label item indicator.
GRAVITY_TRANSLATION_BLOCK_64_END
### DropdownMenu.SeparatorItemIndicatorContent

This component is used to render the content of a separator item indicator.
GRAVITY_TRANSLATION_BLOCK_65_END
### DropdownMenu.CheckboxItemIndicatorIndicatorContent

This component is used to render the content of a checkbox item indicator indicator.
GRAVITY_TRANSLATION_BLOCK_66_END
### DropdownMenu.RadioItemIndicatorIndicatorContent

This component is used to render the content of a radio item indicator indicator.
GRAVITY_TRANSLATION_BLOCK_67_END
### DropdownMenu.ShortcutItemIndicatorContent

This component is used to render the content of a shortcut item indicator.
GRAVITY_TRANSLATION_BLOCK_68_END
### DropdownMenu.IconItemIndicatorContent

This component is used to render the content of an icon item indicator.
GRAVITY_TRANSLATION_BLOCK_69_END
### DropdownMenu.PortalItemIndicatorContent

This component is used to render the content of a portal item indicator.
GRAVITY_TRANSLATION_BLOCK_70_END
### DropdownMenu.ScrollAreaItemIndicatorContent

This component is used to render the content of a scrollable area item indicator.
GRAVITY_TRANSLATION_BLOCK_71_END
### DropdownMenu.ViewportItemIndicatorContent

This component is used to render the content of a viewport item indicator.
GRAVITY_TRANSLATION_BLOCK_72_END
### DropdownMenu.ArrowItemIndicatorContent

This component is used to render the content of an arrow item indicator.
GRAVITY_TRANSLATION_BLOCK_73_END
### DropdownMenu.TriggerItemIndicatorTrigger

This component is used to render a trigger for a trigger item indicator.
GRAVITY_TRANSLATION_BLOCK_74_END
### DropdownMenu.SubTriggerItemIndicatorTrigger

This component is used to render a trigger for a submenu trigger item indicator.
GRAVITY_TRANSLATION_BLOCK_75_END
### DropdownMenu.SubContentItemIndicatorTrigger

This component is used to render a trigger for a submenu content item indicator.
GRAVITY_TRANSLATION_BLOCK_76_END
### DropdownMenu.LabelItemIndicatorTrigger

This component is used to render a trigger for a label item indicator.
GRAVITY_TRANSLATION_BLOCK_77_END
### DropdownMenu.SeparatorItemIndicatorTrigger

This component is used to render a trigger for a separator item indicator.
GRAVITY_TRANSLATION_BLOCK_78_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTrigger

This component is used to render a trigger for a checkbox item indicator indicator.
GRAVITY_TRANSLATION_BLOCK_79_END
### DropdownMenu.RadioItemIndicatorIndicatorTrigger

This component is used to render a trigger for a radio item indicator indicator.
GRAVITY_TRANSLATION_BLOCK_80_END
### DropdownMenu.ShortcutItemIndicatorTrigger

This component is used to render a trigger for a shortcut item indicator.
GRAVITY_TRANSLATION_BLOCK_81_END
### DropdownMenu.IconItemIndicatorTrigger

This component is used to render a trigger for an icon item indicator.
GRAVITY_TRANSLATION_BLOCK_82_END
### DropdownMenu.PortalItemIndicatorTrigger

This component is used to render a trigger for a portal item indicator.
GRAVITY_TRANSLATION_BLOCK_83_END
### DropdownMenu.ScrollAreaItemIndicatorTrigger

This component is used to render a trigger for a scrollable area item indicator.
GRAVITY_TRANSLATION_BLOCK_84_END
### DropdownMenu.ViewportItemIndicatorTrigger

This component is used to render a trigger for a viewport item indicator.
GRAVITY_TRANSLATION_BLOCK_85_END
### DropdownMenu.ArrowItemIndicatorTrigger

This component is used to render a trigger for an arrow item indicator.
GRAVITY_TRANSLATION_BLOCK_86_END
### DropdownMenu.TriggerItemIndicatorTriggerContent

This component is used to render the content of a trigger item indicator trigger.
GRAVITY_TRANSLATION_BLOCK_87_END
### DropdownMenu.SubTriggerItemIndicatorTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger.
GRAVITY_TRANSLATION_BLOCK_88_END
### DropdownMenu.SubContentItemIndicatorTriggerContent

This component is used to render the content of a submenu content item indicator trigger.
GRAVITY_TRANSLATION_BLOCK_89_END
### DropdownMenu.LabelItemIndicatorTriggerContent

This component is used to render the content of a label item indicator trigger.
GRAVITY_TRANSLATION_BLOCK_90_END
### DropdownMenu.SeparatorItemIndicatorTriggerContent

This component is used to render the content of a separator item indicator trigger.
GRAVITY_TRANSLATION_BLOCK_91_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger.
GRAVITY_TRANSLATION_BLOCK_92_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerContent

This component is used to render the content of a radio item indicator indicator trigger.
GRAVITY_TRANSLATION_BLOCK_93_END
### DropdownMenu.ShortcutItemIndicatorTriggerContent

This component is used to render the content of a shortcut item indicator trigger.
GRAVITY_TRANSLATION_BLOCK_94_END
### DropdownMenu.IconItemIndicatorTriggerContent

This component is used to render the content of an icon item indicator trigger.
GRAVITY_TRANSLATION_BLOCK_95_END
### DropdownMenu.PortalItemIndicatorTriggerContent

This component is used to render the content of a portal item indicator trigger.
GRAVITY_TRANSLATION_BLOCK_96_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerContent

This component is used to render the content of a scrollable area item indicator trigger.
GRAVITY_TRANSLATION_BLOCK_97_END
### DropdownMenu.ViewportItemIndicatorTriggerContent

This component is used to render the content of a viewport item indicator trigger.
GRAVITY_TRANSLATION_BLOCK_98_END
### DropdownMenu.ArrowItemIndicatorTriggerContent

This component is used to render the content of an arrow item indicator trigger.
GRAVITY_TRANSLATION_BLOCK_99_END
### DropdownMenu.TriggerItemIndicatorTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger.
GRAVITY_TRANSLATION_BLOCK_100_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger.
GRAVITY_TRANSLATION_BLOCK_101_END
### DropdownMenu.SubContentItemIndicatorTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger.
GRAVITY_TRANSLATION_BLOCK_102_END
### DropdownMenu.LabelItemIndicatorTriggerTrigger

This component is used to render a trigger for a label item indicator trigger.
GRAVITY_TRANSLATION_BLOCK_103_END
### DropdownMenu.SeparatorItemIndicatorTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger.
GRAVITY_TRANSLATION_BLOCK_104_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger.
GRAVITY_TRANSLATION_BLOCK_105_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger.
GRAVITY_TRANSLATION_BLOCK_106_END
### DropdownMenu.ShortcutItemIndicatorTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger.
GRAVITY_TRANSLATION_BLOCK_107_END
### DropdownMenu.IconItemIndicatorTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger.
GRAVITY_TRANSLATION_BLOCK_108_END
### DropdownMenu.PortalItemIndicatorTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger.
GRAVITY_TRANSLATION_BLOCK_109_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger.
GRAVITY_TRANSLATION_BLOCK_110_END
### DropdownMenu.ViewportItemIndicatorTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger.
GRAVITY_TRANSLATION_BLOCK_111_END
### DropdownMenu.ArrowItemIndicatorTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger.
GRAVITY_TRANSLATION_BLOCK_112_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger.
GRAVITY_TRANSLATION_BLOCK_113_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger.
GRAVITY_TRANSLATION_BLOCK_114_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger.
GRAVITY_TRANSLATION_BLOCK_115_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger.
GRAVITY_TRANSLATION_BLOCK_116_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger.
GRAVITY_TRANSLATION_BLOCK_117_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger.
GRAVITY_TRANSLATION_BLOCK_118_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger.
GRAVITY_TRANSLATION_BLOCK_119_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger.
GRAVITY_TRANSLATION_BLOCK_120_END
### DropdownMenu.IconItemIndicatorTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger.
GRAVITY_TRANSLATION_BLOCK_121_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger.
GRAVITY_TRANSLATION_BLOCK_122_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger.
GRAVITY_TRANSLATION_BLOCK_123_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger.
GRAVITY_TRANSLATION_BLOCK_124_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger.
GRAVITY_TRANSLATION_BLOCK_125_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger.
GRAVITY_TRANSLATION_BLOCK_126_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger.
GRAVITY_TRANSLATION_BLOCK_127_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger.
GRAVITY_TRANSLATION_BLOCK_128_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger.
GRAVITY_TRANSLATION_BLOCK_129_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger.
GRAVITY_TRANSLATION_BLOCK_130_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger.
GRAVITY_TRANSLATION_BLOCK_131_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger.
GRAVITY_TRANSLATION_BLOCK_132_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger.
GRAVITY_TRANSLATION_BLOCK_133_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger.
GRAVITY_TRANSLATION_BLOCK_134_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger.
GRAVITY_TRANSLATION_BLOCK_135_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger.
GRAVITY_TRANSLATION_BLOCK_136_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger.
GRAVITY_TRANSLATION_BLOCK_137_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger.
GRAVITY_TRANSLATION_BLOCK_138_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_139_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_140_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_141_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_142_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_143_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_144_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_145_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_146_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_147_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_148_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_149_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_150_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_151_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_152_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_153_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_154_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_155_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_156_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_157_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_158_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_159_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_160_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_161_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_162_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_163_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_164_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_165_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_166_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_167_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_168_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_169_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_170_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_171_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_172_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_173_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_174_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_175_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_176_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_177_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_178_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_179_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_180_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_181_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_182_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_183_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_184_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_185_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_186_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_187_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_188_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_189_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_190_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_191_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_192_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_193_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_194_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_195_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_196_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_197_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_198_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_199_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_200_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_201_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_202_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_203_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_204_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_205_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_206_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_207_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_208_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_209_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_210_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_211_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_212_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_213_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_214_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_215_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_216_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_217_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_218_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_219_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_220_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_221_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_222_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_223_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_224_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_225_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_226_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_227_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_228_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_229_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_230_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_231_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_232_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_233_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_234_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_235_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_236_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_237_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_238_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_239_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_240_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_241_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_242_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_243_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_244_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_245_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_246_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_247_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_248_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_249_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_250_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_251_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_252_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_253_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_254_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_255_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_256_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_257_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_258_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_259_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_260_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_261_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_262_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_263_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_264_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_265_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_266_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_267_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_268_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_269_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_270_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_271_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_272_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_273_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_274_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_275_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_276_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_277_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_278_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_279_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_280_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_281_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_282_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_283_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_284_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_285_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_286_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_287_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_288_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_289_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_290_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_291_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_292_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_293_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_294_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_295_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_296_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_297_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_298_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_299_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_300_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_301_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_302_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_303_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_304_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_305_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_306_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_307_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_308_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_309_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_310_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_311_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_312_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_313_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_314_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_315_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_316_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_317_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_318_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_319_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_320_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_321_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_322_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_323_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_324_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_325_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_326_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_327_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_328_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_329_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_330_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_331_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_332_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_333_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_334_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_335_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_336_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_337_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_338_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_339_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_340_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_341_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_342_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_343_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_344_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_345_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_346_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_347_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_348_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_349_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_350_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_351_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_352_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_353_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_354_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_355_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_356_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_357_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_358_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_359_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_360_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_361_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_362_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_363_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_364_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_365_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_366_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_367_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_368_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_369_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_370_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_371_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_372_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_373_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_374_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_375_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_376_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_377_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_378_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_379_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_380_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_381_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_382_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_383_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_384_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_385_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_386_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_387_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_388_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_389_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_390_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_391_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_392_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_393_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_394_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_395_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_396_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_397_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_398_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_399_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_400_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_401_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_402_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_403_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_404_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_405_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_406_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_407_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_408_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_409_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_410_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_411_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_412_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_413_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_414_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_415_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_416_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_417_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_418_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_419_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_420_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_421_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_422_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_423_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_424_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_425_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_426_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_427_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_428_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_429_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_430_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_431_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_432_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_433_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_434_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_435_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_436_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_437_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_438_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_439_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_440_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_441_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_442_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_443_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_444_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_445_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_446_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_447_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_448_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_449_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_450_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_451_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_452_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_453_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_454_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_455_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_456_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_457_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_458_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_459_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_460_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_461_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_462_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_463_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_464_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_465_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_466_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_467_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_468_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_469_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_470_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_471_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_472_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_473_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_474_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_475_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_476_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_477_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_478_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_479_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_480_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_481_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_482_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_483_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_484_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_485_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_486_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_487_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_488_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_489_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_490_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_491_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_492_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_493_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_494_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_495_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_496_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_497_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_498_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_499_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_500_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_501_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_502_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_503_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_504_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_505_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_506_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_507_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_508_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_509_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_510_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_511_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_512_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_513_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_514_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_515_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_516_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_517_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_518_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_519_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_520_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_521_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_522_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_523_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_524_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_525_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_526_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_527_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_528_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_529_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_530_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_531_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_532_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_533_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_534_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_535_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_536_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_537_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_538_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_539_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_540_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_541_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_542_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_543_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_544_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_545_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_546_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_547_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_548_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_549_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_550_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_551_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_552_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_553_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_554_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_555_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_556_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_557_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_558_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_559_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_560_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_561_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_562_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_563_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_564_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_565_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_566_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_567_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_568_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_569_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_570_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_571_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_572_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_573_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_574_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_575_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_576_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_577_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_578_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_579_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_580_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_581_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_582_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_583_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_584_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_585_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_586_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_587_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_588_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_589_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_590_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_591_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_592_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_593_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_594_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_595_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_596_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_597_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_598_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_599_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_600_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_601_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_602_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_603_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_604_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_605_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_606_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_607_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_608_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_609_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_610_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_611_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_612_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_613_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_614_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_615_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_616_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_617_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_618_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_619_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_620_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_621_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_622_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_623_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_624_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_625_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_626_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_627_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_628_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_629_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_630_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_631_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_632_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_633_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_634_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_635_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_636_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_637_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_638_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_639_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_640_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_641_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_642_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_643_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_644_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_645_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_646_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_647_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_648_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_649_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_650_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_651_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_652_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_653_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_654_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_655_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_656_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_657_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_658_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_659_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_660_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_661_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_662_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_663_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_664_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_665_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_666_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_667_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_668_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_669_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_670_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_671_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_672_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_673_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_674_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_675_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_676_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_677_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_678_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_679_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_680_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_681_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_682_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_683_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_684_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_685_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_686_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_687_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_688_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_689_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_690_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_691_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_692_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_693_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_694_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_695_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_696_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_697_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_698_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_699_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_700_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_701_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_702_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_703_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_704_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_705_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_706_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_707_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_708_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_709_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_710_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_711_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_712_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_713_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_714_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_715_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_716_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_717_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_718_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_719_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_720_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_721_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_722_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_723_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_724_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_725_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_726_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_727_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_728_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_729_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_730_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_731_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_732_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_733_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_734_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_735_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_736_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_737_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_738_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_739_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_740_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_741_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_742_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_743_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_744_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_745_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_746_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_747_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_748_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_749_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_750_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_751_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_752_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_753_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_754_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_755_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_756_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_757_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_758_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_759_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_760_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_761_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_762_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_763_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_764_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_765_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_766_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_767_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_768_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_769_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_770_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_771_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_772_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_773_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_774_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_775_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_776_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_777_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_778_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_779_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_780_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_781_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_782_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_783_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_784_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_785_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_786_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_787_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_788_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_789_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_790_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_791_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_792_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_793_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_794_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_795_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_796_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_797_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_798_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_799_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_800_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_801_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_802_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_803_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_804_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_805_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_806_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_807_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_808_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_809_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_810_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_811_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_812_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_813_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_814_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_815_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_816_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_817_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_818_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_819_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_820_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_821_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_822_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_823_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_824_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_825_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_826_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_827_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_828_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_829_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_830_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_831_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_832_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_833_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_834_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_835_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_836_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_837_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_838_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_839_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_840_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_841_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_842_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_843_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_844_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_845_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_846_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_847_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_848_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_849_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_850_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_851_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_852_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_853_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_854_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_855_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_856_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_857_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_858_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_859_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_860_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_861_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_862_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_863_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_864_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_865_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_866_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_867_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_868_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_869_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_870_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_871_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_872_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_873_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_874_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_875_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_876_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_877_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_878_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_879_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_880_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_881_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_882_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_883_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_884_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_885_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_886_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_887_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_888_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_889_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_890_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_891_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_892_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_893_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_894_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_895_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_896_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_897_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_898_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_899_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_900_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_901_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_902_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_903_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_904_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_905_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_906_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_907_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_908_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_909_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_910_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_911_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_912_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_913_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_914_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_915_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_916_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_917_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_918_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_919_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_920_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_921_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_922_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_923_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_924_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_925_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_926_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_927_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_928_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_929_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_930_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_931_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_932_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_933_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_934_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_935_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_936_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_937_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_938_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_939_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_940_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_941_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_942_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_943_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_944_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_945_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_946_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_947_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_948_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_949_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_950_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_951_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_952_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_953_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_954_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_955_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_956_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_957_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_958_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_959_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_960_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_961_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_962_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_963_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_964_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_965_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_966_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_967_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_968_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_969_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_970_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_971_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_972_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_973_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_974_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_975_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_976_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_977_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_978_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_979_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_980_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_981_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_982_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_983_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_984_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_985_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_986_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_987_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_988_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_989_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_990_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_991_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_992_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_993_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_994_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_995_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_996_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_997_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_998_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_999_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1000_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1001_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1002_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1003_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1004_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1005_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1006_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1007_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1008_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1009_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1010_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1011_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1012_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1013_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1014_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1015_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1016_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1017_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1018_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1019_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1020_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1021_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1022_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1023_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1024_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1025_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1026_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1027_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1028_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1029_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1030_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1031_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1032_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1033_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1034_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1035_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1036_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1037_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1038_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1039_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1040_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1041_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1042_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1043_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1044_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1045_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1046_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1047_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1048_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1049_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1050_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1051_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1052_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1053_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1054_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1055_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1056_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1057_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1058_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1059_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1060_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1061_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1062_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1063_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1064_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1065_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1066_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1067_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1068_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1069_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1070_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1071_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1072_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1073_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1074_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1075_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1076_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1077_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1078_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1079_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1080_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1081_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1082_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1083_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1084_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1085_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1086_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1087_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1088_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1089_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1090_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1091_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1092_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1093_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1094_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1095_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1096_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1097_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1098_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1099_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1100_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1101_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1102_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1103_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a label item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1104_END
### DropdownMenu.SeparatorItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a separator item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1105_END
### DropdownMenu.CheckboxItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a checkbox item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1106_END
### DropdownMenu.RadioItemIndicatorIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a radio item indicator indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1107_END
### DropdownMenu.ShortcutItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a shortcut item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1108_END
### DropdownMenu.IconItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an icon item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1109_END
### DropdownMenu.PortalItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a portal item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1110_END
### DropdownMenu.ScrollAreaItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a scrollable area item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1111_END
### DropdownMenu.ViewportItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of a viewport item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1112_END
### DropdownMenu.ArrowItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerContent

This component is used to render the content of an arrow item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1113_END
### DropdownMenu.TriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1114_END
### DropdownMenu.SubTriggerItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu trigger item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1115_END
### DropdownMenu.SubContentItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

This component is used to render a trigger for a submenu content item indicator trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger trigger.
GRAVITY_TRANSLATION_BLOCK_1116_END
### DropdownMenu.LabelItemIndicatorTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTriggerTrigger

| Nome         | Descrição                                                                                                                            |                      Tipo                      | Padrão |
| :----------- | :----------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :-----: |
| `text`       | Conteúdo do item do menu.                                                                                                            |               `React.ReactNode`                |         |
| `action`     | Manipulador de clique do item do menu. Ele recebe os parâmetros do componente pai do menu suspenso (tanto `event` quanto `data`).      | `(event: React.MouseEvent, data: any) => void` |         |
| `iconStart`  | Ícone do item do menu antes do conteúdo do item.                                                                                     |               `React.ReactNode`                |         |
| `iconEnd`    | Ícone do item do menu após o conteúdo do item. Ignorado se o item tiver um submenu.                                                  |               `React.ReactNode`                |         |
| `hidden`     | Determina se o item está oculto.                                                                                                     |                   `boolean`                    |         |
| `disabled`   | Determina se o item está desabilitado.                                                                                               |                   `boolean`                    |         |
| `href`       | O item do menu com esta propriedade se torna um link para o local especificado.                                                      |                    `string`                    |         |
| `target`     | Igual ao atributo `target` da tag `<a>`.                                                                                            |                    `string`                    |         |
| `rel`        | Igual ao atributo `rel` da tag `<a>`.                                                                                               |                    `string`                    |         |
| `extraProps` | Propriedades adicionais do item do menu.                                                                                             |                    `object`                    |         |
| `title`      | Texto da dica de ferramenta.                                                                                                        |                    `string`                    |         |
| `className`  | Valor do atributo HTML `class`.                                                                                                      |                    `string`                    |         |
| `items`      | Itens do submenu.                                                                                                                    |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |         |
| `popupProps` | Propriedades do popup do submenu.                                                                                                    |                    `string`                    |         |
| `path`       | Caminho dos índices da raiz até o item atual.                                                                                        |                   `number[]`                   |         |
| `closeMenu`  | Callback personalizado `closeMenu`. Ele pode ser chamado em vez de fechar o menu principal e usado para fechar submenus antes do menu principal. |                  `() => void`                  |         |

### SwitcherProps

| Nome        | Descrição                                                              |     Tipo     |
| :---------- | :--------------------------------------------------------------------- | :----------: |
| `onClick`   | Chamado quando o seletor é clicado.                                    | `() => void` |
| `onKeyDown` | Chamado quando o seletor está focado e a tecla de ação é pressionada. | `() => void` |