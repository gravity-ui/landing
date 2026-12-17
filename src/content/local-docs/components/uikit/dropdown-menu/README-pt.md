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

This component renders a menu that can be triggered by a button or other element. It is a wrapper around the [React Aria Dropdown](https://react-aria.com/docs/dropdown) component.
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenu.Trigger

This component is used to trigger the `DropdownMenu`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`.
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu.Content

This component renders the dropdown menu's content. It is a wrapper around the [React Aria Dropdown.Content](https://react-aria.com/docs/dropdown#content) component.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.Item

This component renders an individual item within the `DropdownMenu.Content`. It is a wrapper around the [React Aria Dropdown.Item](https://react-aria.com/docs/dropdown#item) component.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item within the `DropdownMenu.Content`. It is a wrapper around the [React Aria Dropdown.CheckboxItem](https://react-aria.com/docs/dropdown#checkboxitem) component.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.RadioItem

This component renders a radio item within the `DropdownMenu.Content`. It is a wrapper around the [React Aria Dropdown.RadioItem](https://react-aria.com/docs/dropdown#radioitem) component.
GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenu.Separator

This component renders a separator line within the `DropdownMenu.Content`. It is a wrapper around the [React Aria Dropdown.Separator](https://react-aria.com/docs/dropdown#separator) component.
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenu.Label

This component renders a label within the `DropdownMenu.Content`. It is a wrapper around the [React Aria Dropdown.Label](https://react-aria.com/docs/dropdown#label) component.
GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenu.Group

This component renders a group of items within the `DropdownMenu.Content`. It is a wrapper around the [React Aria Dropdown.Group](https://react-aria.com/docs/dropdown#group) component.
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenu.Sub

This component renders a submenu within the `DropdownMenu.Content`. It is a wrapper around the [React Aria Dropdown.Sub](https://react-aria.com/docs/dropdown#sub) component.
GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenu.SubTrigger

This component is used to trigger a `DropdownMenu.Sub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.SubTrigger](https://react-aria.com/docs/dropdown#subtrigger) component.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenu.SubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.SubContent](https://react-aria.com/docs/dropdown#subcontent) component.
GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenu.SubItem

This component renders an individual item within the `DropdownMenu.SubContent`. It is a wrapper around the [React Aria Dropdown.SubItem](https://react-aria.com/docs/dropdown#subitem) component.
GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal. This is useful for preventing the dropdown from being clipped by its parent elements. It is a wrapper around the [React Aria Dropdown.Portal](https://react-aria.com/docs/dropdown#portal) component.
GRAVITY_TRANSLATION_BLOCK_15_END
### DropdownMenu.Root

This component is the root of the `DropdownMenu`. It is a wrapper around the [React Aria Dropdown.Root](https://react-aria.com/docs/dropdown#root) component.
GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenu.TriggerItem

This component renders a trigger item within the `DropdownMenu.Content`. It is a wrapper around the [React Aria Dropdown.TriggerItem](https://react-aria.com/docs/dropdown#triggeritem) component.
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenu.Cascader

This component renders a cascader within the `DropdownMenu.Content`. It is a wrapper around the [React Aria Dropdown.Cascader](https://react-aria.com/docs/dropdown#cascader) component.
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenu.CascaderTrigger

This component is used to trigger a `DropdownMenu.Cascader`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderTrigger](https://react-aria.com/docs/dropdown#cascadertrigger) component.
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenu.CascaderContent

This component renders the cascader's content. It is a wrapper around the [React Aria Dropdown.CascaderContent](https://react-aria.com/docs/dropdown#cascadercontent) component.
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenu.CascaderItem

This component renders an individual item within the `DropdownMenu.CascaderContent`. It is a wrapper around the [React Aria Dropdown.CascaderItem](https://react-aria.com/docs/dropdown#cascaderitem) component.
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenu.CascaderLabel

This component renders a label within the `DropdownMenu.CascaderContent`. It is a wrapper around the [React Aria Dropdown.CascaderLabel](https://react-aria.com/docs/dropdown#cascaderlabel) component.
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenu.CascaderSeparator

This component renders a separator line within the `DropdownMenu.CascaderContent`. It is a wrapper around the [React Aria Dropdown.CascaderSeparator](https://react-aria.com/docs/dropdown#cascaderseparator) component.
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenu.CascaderGroup

This component renders a group of items within the `DropdownMenu.CascaderContent`. It is a wrapper around the [React Aria Dropdown.CascaderGroup](https://react-aria.com/docs/dropdown#cascadergroup) component.
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenu.CascaderSub

This component renders a submenu within the `DropdownMenu.CascaderContent`. It is a wrapper around the [React Aria Dropdown.CascaderSub](https://react-aria.com/docs/dropdown#cascadersub) component.
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenu.CascaderSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubTrigger](https://react-aria.com/docs/dropdown#cascadersubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenu.CascaderSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubContent](https://react-aria.com/docs/dropdown#cascadersubcontent) component.
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenu.CascaderSubItem

This component renders an individual item within the `DropdownMenu.CascaderSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItem](https://react-aria.com/docs/dropdown#cascadersubitem) component.
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenu.CascaderPortal

This component renders the cascader in a portal. This is useful for preventing the cascader from being clipped by its parent elements. It is a wrapper around the [React Aria Dropdown.CascaderPortal](https://react-aria.com/docs/dropdown#cascaderportal) component.
GRAVITY_TRANSLATION_BLOCK_29_END
### DropdownMenu.CascaderRoot

This component is the root of the `DropdownMenu.Cascader`. It is a wrapper around the [React Aria Dropdown.CascaderRoot](https://react-aria.com/docs/dropdown#cascaderroot) component.
GRAVITY_TRANSLATION_BLOCK_30_END
### DropdownMenu.CascaderTriggerItem

This component renders a trigger item within the `DropdownMenu.CascaderContent`. It is a wrapper around the [React Aria Dropdown.CascaderTriggerItem](https://react-aria.com/docs/dropdown#cascadertriggeritem) component.
GRAVITY_TRANSLATION_BLOCK_31_END
### DropdownMenu.CascaderLabelItem

This component renders a label item within the `DropdownMenu.CascaderContent`. It is a wrapper around the [React Aria Dropdown.CascaderLabelItem](https://react-aria.com/docs/dropdown#cascaderlabelitem) component.
GRAVITY_TRANSLATION_BLOCK_32_END
### DropdownMenu.CascaderCheckboxItem

This component renders a checkbox item within the `DropdownMenu.CascaderContent`. It is a wrapper around the [React Aria Dropdown.CascaderCheckboxItem](https://react-aria.com/docs/dropdown#cascadercheckboxitem) component.
GRAVITY_TRANSLATION_BLOCK_33_END
### DropdownMenu.CascaderRadioItem

This component renders a radio item within the `DropdownMenu.CascaderContent`. It is a wrapper around the [React Aria Dropdown.CascaderRadioItem](https://react-aria.com/docs/dropdown#cascaderradioitem) component.
GRAVITY_TRANSLATION_BLOCK_34_END
### DropdownMenu.CascaderSeparatorItem

This component renders a separator item within the `DropdownMenu.CascaderContent`. It is a wrapper around the [React Aria Dropdown.CascaderSeparatorItem](https://react-aria.com/docs/dropdown#cascaderseparatoritem) component.
GRAVITY_TRANSLATION_BLOCK_35_END
### DropdownMenu.CascaderGroupItem

This component renders a group item within the `DropdownMenu.CascaderContent`. It is a wrapper around the [React Aria Dropdown.CascaderGroupItem](https://react-aria.com/docs/dropdown#cascadergroupitem) component.
GRAVITY_TRANSLATION_BLOCK_36_END
### DropdownMenu.CascaderSubItemTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItem`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemTrigger](https://react-aria.com/docs/dropdown#cascadersubitemtrigger) component.
GRAVITY_TRANSLATION_BLOCK_37_END
### DropdownMenu.CascaderSubItemContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemContent](https://react-aria.com/docs/dropdown#cascadersubitemcontent) component.
GRAVITY_TRANSLATION_BLOCK_38_END
### DropdownMenu.CascaderSubItemLabel

This component renders a label within the `DropdownMenu.CascaderSubItemContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemLabel](https://react-aria.com/docs/dropdown#cascadersubitemlabel) component.
GRAVITY_TRANSLATION_BLOCK_39_END
### DropdownMenu.CascaderSubItemSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSeparator](https://react-aria.com/docs/dropdown#cascadersubitemseparator) component.
GRAVITY_TRANSLATION_BLOCK_40_END
### DropdownMenu.CascaderSubItemCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_41_END
### DropdownMenu.CascaderSubItemRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemRadio](https://react-aria.com/docs/dropdown#cascadersubitemradio) component.
GRAVITY_TRANSLATION_BLOCK_42_END
### DropdownMenu.CascaderSubItemGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemGroup](https://react-aria.com/docs/dropdown#cascadersubitemgroup) component.
GRAVITY_TRANSLATION_BLOCK_43_END
### DropdownMenu.CascaderSubItemSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSub](https://react-aria.com/docs/dropdown#cascadersubitemsub) component.
GRAVITY_TRANSLATION_BLOCK_44_END
### DropdownMenu.CascaderSubItemSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_45_END
### DropdownMenu.CascaderSubItemSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_46_END
### DropdownMenu.CascaderSubItemSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsublabel) component.
GRAVITY_TRANSLATION_BLOCK_47_END
### DropdownMenu.CascaderSubItemSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_48_END
### DropdownMenu.CascaderSubItemSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_49_END
### DropdownMenu.CascaderSubItemSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubradio) component.
GRAVITY_TRANSLATION_BLOCK_50_END
### DropdownMenu.CascaderSubItemSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_51_END
### DropdownMenu.CascaderSubItemSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsub) component.
GRAVITY_TRANSLATION_BLOCK_52_END
### DropdownMenu.CascaderSubItemSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_53_END
### DropdownMenu.CascaderSubItemSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_54_END
### DropdownMenu.CascaderSubItemSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_55_END
### DropdownMenu.CascaderSubItemSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_56_END
### DropdownMenu.CascaderSubItemSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_57_END
### DropdownMenu.CascaderSubItemSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_58_END
### DropdownMenu.CascaderSubItemSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_59_END
### DropdownMenu.CascaderSubItemSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsection) component.
GRAVITY_TRANSLATION_BLOCK_60_END
### DropdownMenu.CascaderSubItemSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectiontrigger) component.
GRAVITY_TRANSLATION_BLOCK_61_END
### DropdownMenu.CascaderSubItemSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_62_END
### DropdownMenu.CascaderSubItemSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionlabel) component.
GRAVITY_TRANSLATION_BLOCK_63_END
### DropdownMenu.CascaderSubItemSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionseparator) component.
GRAVITY_TRANSLATION_BLOCK_64_END
### DropdownMenu.CascaderSubItemSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectioncheckbox) component.
GRAVITY_TRANSLATION_BLOCK_65_END
### DropdownMenu.CascaderSubItemSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionradio) component.
GRAVITY_TRANSLATION_BLOCK_66_END
### DropdownMenu.CascaderSubItemSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_67_END
### DropdownMenu.CascaderSubItemSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsub) component.
GRAVITY_TRANSLATION_BLOCK_68_END
### DropdownMenu.CascaderSubItemSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_69_END
### DropdownMenu.CascaderSubItemSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_70_END
### DropdownMenu.CascaderSubItemSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_71_END
### DropdownMenu.CascaderSubItemSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_72_END
### DropdownMenu.CascaderSubItemSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_73_END
### DropdownMenu.CascaderSubItemSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_74_END
### DropdownMenu.CascaderSubItemSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_75_END
### DropdownMenu.CascaderSubItemSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsub) component.
GRAVITY_TRANSLATION_BLOCK_76_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_77_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_78_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_79_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_80_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_81_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_82_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_83_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_84_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_85_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_86_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_87_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_88_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_89_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_90_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_91_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_92_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_93_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_94_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_95_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_96_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_97_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_98_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_99_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_100_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_101_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_102_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_103_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_104_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_105_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_106_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_107_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_108_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_109_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_110_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_111_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_112_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_113_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_114_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_115_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_116_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_117_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_118_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_119_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_120_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_121_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_122_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_123_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_124_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_125_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_126_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_127_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_128_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_129_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_130_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_131_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_132_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_133_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_134_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_135_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_136_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_137_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_138_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_139_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_140_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_141_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_142_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_143_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_144_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_145_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_146_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_147_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_148_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_149_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_150_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_151_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_152_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_153_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_154_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_155_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_156_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_157_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_158_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_159_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_160_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_161_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_162_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_163_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_164_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_165_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_166_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_167_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_168_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_169_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_170_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_171_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_172_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_173_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_174_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_175_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_176_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_177_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_178_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_179_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_180_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_181_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_182_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_183_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_184_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_185_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_186_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_187_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_188_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_189_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_190_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_191_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_192_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_193_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_194_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_195_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_196_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_197_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_198_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_199_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_200_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_201_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_202_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_203_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_204_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_205_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_206_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_207_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_208_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_209_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_210_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_211_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_212_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_213_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_214_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_215_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_216_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_217_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_218_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_219_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_220_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_221_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_222_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_223_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_224_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_225_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_226_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_227_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_228_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_229_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_230_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_231_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_232_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_233_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_234_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_235_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_236_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_237_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_238_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_239_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_240_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_241_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_242_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_243_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_244_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_245_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_246_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_247_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_248_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_249_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_250_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_251_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_252_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_253_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_254_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_255_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_256_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_257_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_258_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_259_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_260_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_261_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_262_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_263_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_264_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_265_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_266_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_267_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_268_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_269_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_270_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_271_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_272_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_273_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_274_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_275_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_276_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_277_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_278_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_279_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_280_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_281_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_282_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_283_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_284_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_285_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_286_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_287_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_288_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_289_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_290_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_291_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_292_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_293_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_294_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_295_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_296_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_297_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_298_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_299_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_300_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_301_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_302_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_303_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_304_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_305_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_306_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_307_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_308_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_309_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_310_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_311_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_312_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_313_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_314_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_315_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_316_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_317_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_318_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_319_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_320_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_321_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_322_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_323_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_324_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_325_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_326_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_327_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_328_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_329_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_330_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_331_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_332_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_333_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_334_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_335_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_336_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_337_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_338_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_339_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_340_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_341_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_342_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_343_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_344_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_345_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_346_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_347_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_348_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_349_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_350_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_351_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_352_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_353_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_354_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_355_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_356_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_357_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_358_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_359_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_360_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_361_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_362_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_363_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_364_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_365_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_366_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_367_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_368_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_369_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_370_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_371_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_372_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_373_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_374_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_375_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_376_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_377_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_378_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_379_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_380_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_381_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_382_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_383_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_384_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_385_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_386_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_387_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_388_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_389_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_390_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_391_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_392_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_393_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_394_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_395_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_396_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_397_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_398_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_399_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_400_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_401_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_402_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_403_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_404_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_405_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_406_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_407_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_408_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_409_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_410_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_411_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_412_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_413_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_414_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_415_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_416_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_417_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_418_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_419_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_420_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_421_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_422_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_423_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_424_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_425_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_426_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_427_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_428_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_429_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_430_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_431_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_432_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_433_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_434_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_435_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_436_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_437_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_438_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_439_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_440_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_441_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_442_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_443_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_444_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_445_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_446_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_447_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_448_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_449_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_450_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_451_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_452_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_453_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_454_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_455_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_456_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_457_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_458_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_459_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_460_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_461_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_462_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_463_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_464_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_465_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_466_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_467_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_468_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_469_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_470_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_471_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_472_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_473_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_474_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_475_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_476_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_477_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_478_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_479_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_480_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_481_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_482_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_483_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_484_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_485_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_486_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_487_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_488_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_489_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubradio) component.
GRAVITY_TRANSLATION_BLOCK_490_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of items within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubgroup) component.
GRAVITY_TRANSLATION_BLOCK_491_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a submenu within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsub) component.
GRAVITY_TRANSLATION_BLOCK_492_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component is used to trigger a `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be any element that you want to use as a trigger, such as a `Button` or `IconButton`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsectionsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubtrigger) component.
GRAVITY_TRANSLATION_BLOCK_493_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the submenu's content. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcontent) component.
GRAVITY_TRANSLATION_BLOCK_494_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a label within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsublabel) component.
GRAVITY_TRANSLATION_BLOCK_495_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a separator line within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubseparator) component.
GRAVITY_TRANSLATION_BLOCK_496_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox

This component renders a checkbox item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckbox](https://react-aria.com/docs/dropdown#cascadersubitemsubsubsubsubsubsubsubsubsubsubsubsubsubsubsubcheckbox) component.
GRAVITY_TRANSLATION_BLOCK_497_END
### DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio

This component renders a radio item within the `DropdownMenu.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is a wrapper around the [React Aria Dropdown.CascaderSubItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadio](https://react-aria.com/docs/dropdown#cascadersubitemsubsub

| Nome         | Descrição                                                                                                                            |                      Tipo                      | Padrão |
| :----------- | :----------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :-----: |
| `text`       | Conteúdo do item do menu.                                                                                                            |               `React.ReactNode`                |         |
| `action`     | Manipulador de clique do item do menu. Ele recebe os parâmetros do componente pai do menu suspenso (tanto `event` quanto `data`).      | `(event: React.MouseEvent, data: any) => void` |         |
| `iconStart`  | Ícone do item do menu antes do conteúdo do item.                                                                                     |               `React.ReactNode`                |         |
| `iconEnd`    | Ícone do item do menu após o conteúdo do item. Ignorado se o item tiver um submenu.                                                   |               `React.ReactNode`                |         |
| `hidden`     | Determina se o item está oculto.                                                                                                     |                   `boolean`                    |         |
| `disabled`   | Determina se o item está desabilitado.                                                                                               |                   `boolean`                    |         |
| `href`       | O item do menu com esta propriedade se torna um link para o local especificado.                                                       |                    `string`                    |         |
| `target`     | Igual ao atributo `target` da tag `<a>`.                                                                                            |                    `string`                    |         |
| `rel`        | Igual ao atributo `rel` da tag `<a>`.                                                                                               |                    `string`                    |         |
| `extraProps` | Propriedades adicionais do item do menu.                                                                                             |                    `object`                    |         |
| `title`      | Texto da dica de ferramenta.                                                                                                         |                    `string`                    |         |
| `className`  | Valor do atributo HTML `class`.                                                                                                     |                    `string`                    |         |
| `items`      | Itens do submenu.                                                                                                                    |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |         |
| `popupProps` | Propriedades do popup do submenu.                                                                                                    |                    `string`                    |         |
| `path`       | Caminho dos índices da raiz até o item atual.                                                                                        |                   `number[]`                   |         |
| `closeMenu`  | Callback `closeMenu` personalizado. Ele pode ser chamado em vez de fechar o menu principal e usado para fechar submenus antes do menu principal. |                  `() => void`                  |         |

### SwitcherProps

| Nome        | Descrição                                                              |     Tipo     |
| :---------- | :--------------------------------------------------------------------- | :----------: |
| `onClick`   | Chamado quando o seletor é clicado.                                    | `() => void` |
| `onKeyDown` | Chamado quando o seletor está focado e a tecla de ação é pressionada. | `() => void` |