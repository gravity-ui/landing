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
### DropdownMenu.Item

This component renders an individual dropdown menu item. It is a wrapper around `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu.Separator

This component renders a separator line between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.Trigger

This component renders the element that triggers the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenu.CheckboxItem

This component renders a dropdown menu item with a checkbox.
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenu.RadioItem

This component renders a dropdown menu item with a radio button.
GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenu.Sub

This component renders a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenu.SubTrigger

This component renders the element that triggers a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenu.Portal

This component renders the dropdown menu content in a portal. This is useful for controlling the stacking order of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_15_END
### DropdownMenu.Root

This component is the root of the dropdown menu. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenu.useMenuState

This hook provides access to the open/closed state of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenu.useMenuItemState

This hook provides access to the state of an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenu.useMenuTriggerState

This hook provides access to the state of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenu.useMenuContentState

This hook provides access to the state of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenu.useMenuLabelState

This hook provides access to the state of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenu.useMenuCheckboxItemState

This hook provides access to the state of a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenu.useMenuRadioItemState

This hook provides access to the state of a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenu.useMenuSubState

This hook provides access to the state of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenu.useMenuSubTriggerState

This hook provides access to the state of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenu.useMenuSubContentState

This hook provides access to the state of a nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenu.useMenuGroupState

This hook provides access to the state of a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenu.useMenuPortalState

This hook provides access to the state of a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenu.useMenuScrollAreaState

This hook provides access to the state of a scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_29_END
### DropdownMenu.RootProps

Props for the `DropdownMenu.Root` component.
GRAVITY_TRANSLATION_BLOCK_30_END
### DropdownMenu.TriggerProps

Props for the `DropdownMenu.Trigger` component.
GRAVITY_TRANSLATION_BLOCK_31_END
### DropdownMenu.ContentProps

Props for the `DropdownMenu.Content` component.
GRAVITY_TRANSLATION_BLOCK_32_END
### DropdownMenu.ItemProps

Props for the `DropdownMenu.Item` component.
GRAVITY_TRANSLATION_BLOCK_33_END
### DropdownMenu.SeparatorProps

Props for the `DropdownMenu.Separator` component.
GRAVITY_TRANSLATION_BLOCK_34_END
### DropdownMenu.LabelProps

Props for the `DropdownMenu.Label` component.
GRAVITY_TRANSLATION_BLOCK_35_END
### DropdownMenu.CheckboxItemProps

Props for the `DropdownMenu.CheckboxItem` component.
GRAVITY_TRANSLATION_BLOCK_36_END
### DropdownMenu.RadioItemProps

Props for the `DropdownMenu.RadioItem` component.
GRAVITY_TRANSLATION_BLOCK_37_END
### DropdownMenu.SubProps

Props for the `DropdownMenu.Sub` component.
GRAVITY_TRANSLATION_BLOCK_38_END
### DropdownMenu.SubTriggerProps

Props for the `DropdownMenu.SubTrigger` component.
GRAVITY_TRANSLATION_BLOCK_39_END
### DropdownMenu.SubContentProps

Props for the `DropdownMenu.SubContent` component.
GRAVITY_TRANSLATION_BLOCK_40_END
### DropdownMenu.GroupProps

Props for the `DropdownMenu.Group` component.
GRAVITY_TRANSLATION_BLOCK_41_END
### DropdownMenu.PortalProps

Props for the `DropdownMenu.Portal` component.
GRAVITY_TRANSLATION_BLOCK_42_END
### DropdownMenu.ScrollAreaProps

Props for the `DropdownMenu.ScrollArea` component.
GRAVITY_TRANSLATION_BLOCK_43_END
### DropdownMenu.useMenuStateReturn

Return value of the `DropdownMenu.useMenuState` hook.
GRAVITY_TRANSLATION_BLOCK_44_END
### DropdownMenu.useMenuItemStateReturn

Return value of the `DropdownMenu.useMenuItemState` hook.
GRAVITY_TRANSLATION_BLOCK_45_END
### DropdownMenu.useMenuTriggerStateReturn

Return value of the `DropdownMenu.useMenuTriggerState` hook.
GRAVITY_TRANSLATION_BLOCK_46_END
### DropdownMenu.useMenuContentStateReturn

Return value of the `DropdownMenu.useMenuContentState` hook.
GRAVITY_TRANSLATION_BLOCK_47_END
### DropdownMenu.useMenuLabelStateReturn

Return value of the `DropdownMenu.useMenuLabelState` hook.
GRAVITY_TRANSLATION_BLOCK_48_END
### DropdownMenu.useMenuCheckboxItemStateReturn

Return value of the `DropdownMenu.useMenuCheckboxItemState` hook.
GRAVITY_TRANSLATION_BLOCK_49_END
### DropdownMenu.useMenuRadioItemStateReturn

Return value of the `DropdownMenu.useMenuRadioItemState` hook.
GRAVITY_TRANSLATION_BLOCK_50_END
### DropdownMenu.useMenuSubStateReturn

Return value of the `DropdownMenu.useMenuSubState` hook.
GRAVITY_TRANSLATION_BLOCK_51_END
### DropdownMenu.useMenuSubTriggerStateReturn

Return value of the `DropdownMenu.useMenuSubTriggerState` hook.
GRAVITY_TRANSLATION_BLOCK_52_END
### DropdownMenu.useMenuSubContentStateReturn

Return value of the `DropdownMenu.useMenuSubContentState` hook.
GRAVITY_TRANSLATION_BLOCK_53_END
### DropdownMenu.useMenuGroupStateReturn

Return value of the `DropdownMenu.useMenuGroupState` hook.
GRAVITY_TRANSLATION_BLOCK_54_END
### DropdownMenu.useMenuPortalStateReturn

Return value of the `DropdownMenu.useMenuPortalState` hook.
GRAVITY_TRANSLATION_BLOCK_55_END
### DropdownMenu.useMenuScrollAreaStateReturn

Return value of the `DropdownMenu.useMenuScrollAreaState` hook.
GRAVITY_TRANSLATION_BLOCK_56_END
### DropdownMenu.MenuState

The state of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_57_END
### DropdownMenu.MenuItemState

The state of an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_58_END
### DropdownMenu.MenuTriggerState

The state of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_59_END
### DropdownMenu.MenuContentState

The state of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_60_END
### DropdownMenu.MenuLabelState

The state of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_61_END
### DropdownMenu.MenuCheckboxItemState

The state of a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_62_END
### DropdownMenu.MenuRadioItemState

The state of a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_63_END
### DropdownMenu.MenuSubState

The state of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_64_END
### DropdownMenu.MenuSubTriggerState

The state of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_65_END
### DropdownMenu.MenuSubContentState

The state of a nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_66_END
### DropdownMenu.MenuGroupState

The state of a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_67_END
### DropdownMenu.MenuPortalState

The state of a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_68_END
### DropdownMenu.MenuScrollAreaState

The state of a scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_69_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a dropdown menu item, such as a checkmark or radio button.
GRAVITY_TRANSLATION_BLOCK_70_END
### DropdownMenu.ItemIndicatorProps

Props for the `DropdownMenu.ItemIndicator` component.
GRAVITY_TRANSLATION_BLOCK_71_END
### DropdownMenu.ItemIndicatorState

The state of a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_72_END
### DropdownMenu.useMenuItemIndicatorState

This hook provides access to the state of a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_73_END
### DropdownMenu.useMenuItemIndicatorStateReturn

Return value of the `DropdownMenu.useMenuItemIndicatorState` hook.
GRAVITY_TRANSLATION_BLOCK_74_END
### DropdownMenu.CheckboxIndicator

This component renders a checkbox indicator for a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_75_END
### DropdownMenu.CheckboxIndicatorProps

Props for the `DropdownMenu.CheckboxIndicator` component.
GRAVITY_TRANSLATION_BLOCK_76_END
### DropdownMenu.RadioIndicator

This component renders a radio button indicator for a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_77_END
### DropdownMenu.RadioIndicatorProps

Props for the `DropdownMenu.RadioIndicator` component.
GRAVITY_TRANSLATION_BLOCK_78_END
### DropdownMenu.SubIndicator

This component renders an indicator for a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_79_END
### DropdownMenu.SubIndicatorProps

Props for the `DropdownMenu.SubIndicator` component.
GRAVITY_TRANSLATION_BLOCK_80_END
### DropdownMenu.SubIndicatorState

The state of a nested dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_81_END
### DropdownMenu.useMenuSubIndicatorState

This hook provides access to the state of a nested dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_82_END
### DropdownMenu.useMenuSubIndicatorStateReturn

Return value of the `DropdownMenu.useMenuSubIndicatorState` hook.
GRAVITY_TRANSLATION_BLOCK_83_END
### DropdownMenu.Root

This component is the root of the dropdown menu. It is responsible for managing the open/closed state of the menu.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item>Item 1</DropdownMenu.Item>
        <DropdownMenu.Item>Item 2</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_84_END
### DropdownMenu.Trigger

This component renders the element that triggers the dropdown menu.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item>Item 1</DropdownMenu.Item>
        <DropdownMenu.Item>Item 2</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_85_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item>Item 1</DropdownMenu.Item>
        <DropdownMenu.Item>Item 2</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_86_END
### DropdownMenu.Item

This component renders an individual dropdown menu item. It is a wrapper around `DropdownMenuItem`.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item>Item 1</DropdownMenu.Item>
        <DropdownMenu.Item>Item 2</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_87_END
### DropdownMenu.Separator

This component renders a separator line between dropdown menu items.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item>Item 1</DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item>Item 2</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_88_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Label>Category</DropdownMenu.Label>
        <DropdownMenu.Item>Item 1</DropdownMenu.Item>
        <DropdownMenu.Item>Item 2</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_89_END
### DropdownMenu.CheckboxItem

This component renders a dropdown menu item with a checkbox.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.CheckboxItem checked={true}>
          <DropdownMenu.ItemIndicator>
            {/* Checkbox indicator */}
          </DropdownMenu.ItemIndicator>
          Option 1
        </DropdownMenu.CheckboxItem>
        <DropdownMenu.CheckboxItem>
          <DropdownMenu.ItemIndicator>
            {/* Checkbox indicator */}
          </DropdownMenu.ItemIndicator>
          Option 2
        </DropdownMenu.CheckboxItem>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_90_END
### DropdownMenu.RadioItem

This component renders a dropdown menu item with a radio button.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  const [value, setValue] = React.useState("1");

  return (
    <DropdownMenu.Root value={value} onValueChange={setValue}>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.RadioItem value="1">
          <DropdownMenu.ItemIndicator>
            {/* Radio indicator */}
          </DropdownMenu.ItemIndicator>
          Option 1
        </DropdownMenu.RadioItem>
        <DropdownMenu.RadioItem value="2">
          <DropdownMenu.ItemIndicator>
            {/* Radio indicator */}
          </DropdownMenu.ItemIndicator>
          Option 2
        </DropdownMenu.RadioItem>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_91_END
### DropdownMenu.Sub

This component renders a nested dropdown menu.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Sub>
          <DropdownMenu.SubTrigger>Submenu</DropdownMenu.SubTrigger>
          <DropdownMenu.SubContent>
            <DropdownMenu.Item>Subitem 1</DropdownMenu.Item>
            <DropdownMenu.Item>Subitem 2</DropdownMenu.Item>
          </DropdownMenu.SubContent>
        </DropdownMenu.Sub>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_92_END
### DropdownMenu.SubTrigger

This component renders the element that triggers a nested dropdown menu.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Sub>
          <DropdownMenu.SubTrigger>Submenu</DropdownMenu.SubTrigger>
          <DropdownMenu.SubContent>
            <DropdownMenu.Item>Subitem 1</DropdownMenu.Item>
            <DropdownMenu.Item>Subitem 2</DropdownMenu.Item>
          </DropdownMenu.SubContent>
        </DropdownMenu.Sub>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_93_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Sub>
          <DropdownMenu.SubTrigger>Submenu</DropdownMenu.SubTrigger>
          <DropdownMenu.SubContent>
            <DropdownMenu.Item>Subitem 1</DropdownMenu.Item>
            <DropdownMenu.Item>Subitem 2</DropdownMenu.Item>
          </DropdownMenu.SubContent>
        </DropdownMenu.Sub>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_94_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Group>
          <DropdownMenu.Item>Item 1</DropdownMenu.Item>
          <DropdownMenu.Item>Item 2</DropdownMenu.Item>
        </DropdownMenu.Group>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_95_END
### DropdownMenu.Portal

This component renders the dropdown menu content in a portal. This is useful for controlling the stacking order of the dropdown menu.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Item 1</DropdownMenu.Item>
          <DropdownMenu.Item>Item 2</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_96_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within the dropdown menu content.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.ScrollArea>
          <DropdownMenu.Item>Item 1</DropdownMenu.Item>
          <DropdownMenu.Item>Item 2</DropdownMenu.Item>
          {/* ... more items */}
        </DropdownMenu.ScrollArea>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_97_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a dropdown menu item, such as a checkmark or radio button.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.CheckboxItem checked={true}>
          <DropdownMenu.ItemIndicator>
            {/* Checkbox indicator */}
          </DropdownMenu.ItemIndicator>
          Option 1
        </DropdownMenu.CheckboxItem>
        <DropdownMenu.RadioItem value="1">
          <DropdownMenu.ItemIndicator>
            {/* Radio indicator */}
          </DropdownMenu.ItemIndicator>
          Option 2
        </DropdownMenu.RadioItem>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_98_END
### DropdownMenu.CheckboxIndicator

This component renders a checkbox indicator for a `DropdownMenu.CheckboxItem`.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.CheckboxItem checked={true}>
          <DropdownMenu.CheckboxIndicator>
            {/* Checkbox indicator */}
          </DropdownMenu.CheckboxIndicator>
          Option 1
        </DropdownMenu.CheckboxItem>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_99_END
### DropdownMenu.RadioIndicator

This component renders a radio button indicator for a `DropdownMenu.RadioItem`.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  const [value, setValue] = React.useState("1");

  return (
    <DropdownMenu.Root value={value} onValueChange={setValue}>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.RadioItem value="1">
          <DropdownMenu.RadioIndicator>
            {/* Radio indicator */}
          </DropdownMenu.RadioIndicator>
          Option 1
        </DropdownMenu.RadioItem>
        <DropdownMenu.RadioItem value="2">
          <DropdownMenu.RadioIndicator>
            {/* Radio indicator */}
          </DropdownMenu.RadioIndicator>
          Option 2
        </DropdownMenu.RadioItem>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_100_END
### DropdownMenu.SubIndicator

This component renders an indicator for a nested dropdown menu trigger.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Sub>
          <DropdownMenu.SubTrigger>
            Submenu
            <DropdownMenu.SubIndicator>
              {/* Submenu indicator */}
            </DropdownMenu.SubIndicator>
          </DropdownMenu.SubTrigger>
          <DropdownMenu.SubContent>
            <DropdownMenu.Item>Subitem 1</DropdownMenu.Item>
            <DropdownMenu.Item>Subitem 2</DropdownMenu.Item>
          </DropdownMenu.SubContent>
        </DropdownMenu.Sub>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_101_END
### DropdownMenu.useMenuState

This hook provides access to the open/closed state of the dropdown menu.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  const { open } = DropdownMenu.useMenuState();

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        {open && <p>Menu is open</p>}
        <DropdownMenu.Item>Item 1</DropdownMenu.Item>
        <DropdownMenu.Item>Item 2</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_102_END
### DropdownMenu.useMenuItemState

This hook provides access to the state of an individual dropdown menu item.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  const { disabled } = DropdownMenu.useMenuItemState();

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item disabled={disabled}>Item 1</DropdownMenu.Item>
        <DropdownMenu.Item>Item 2</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_103_END
### DropdownMenu.useMenuTriggerState

This hook provides access to the state of the dropdown menu trigger.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  const { active } = DropdownMenu.useMenuTriggerState();

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger style={{ fontWeight: active ? "bold" : "normal" }}>
        Open
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item>Item 1</DropdownMenu.Item>
        <DropdownMenu.Item>Item 2</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_104_END
### DropdownMenu.useMenuContentState

This hook provides access to the state of the dropdown menu content.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  const { side, align } = DropdownMenu.useMenuContentState();

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content side={side} align={align}>
        <DropdownMenu.Item>Item 1</DropdownMenu.Item>
        <DropdownMenu.Item>Item 2</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_105_END
### DropdownMenu.useMenuLabelState

This hook provides access to the state of a dropdown menu label.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  const { disabled } = DropdownMenu.useMenuLabelState();

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Label disabled={disabled}>Category</DropdownMenu.Label>
        <DropdownMenu.Item>Item 1</DropdownMenu.Item>
        <DropdownMenu.Item>Item 2</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_106_END
### DropdownMenu.useMenuCheckboxItemState

This hook provides access to the state of a dropdown menu checkbox item.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  const { checked } = DropdownMenu.useMenuCheckboxItemState();

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.CheckboxItem>
          <DropdownMenu.ItemIndicator>
            {checked && "✓"}
          </DropdownMenu.ItemIndicator>
          Option 1
        </DropdownMenu.CheckboxItem>
        <DropdownMenu.CheckboxItem>
          <DropdownMenu.ItemIndicator>
            {checked && "✓"}
          </DropdownMenu.ItemIndicator>
          Option 2
        </DropdownMenu.CheckboxItem>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_107_END
### DropdownMenu.useMenuRadioItemState

This hook provides access to the state of a dropdown menu radio item.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  const { checked } = DropdownMenu.useMenuRadioItemState();

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.RadioItem value="1">
          <DropdownMenu.ItemIndicator>
            {checked && "•"}
          </DropdownMenu.ItemIndicator>
          Option 1
        </DropdownMenu.RadioItem>
        <DropdownMenu.RadioItem value="2">
          <DropdownMenu.ItemIndicator>
            {checked && "•"}
          </DropdownMenu.ItemIndicator>
          Option 2
        </DropdownMenu.RadioItem>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_108_END
### DropdownMenu.useMenuSubState

This hook provides access to the state of a nested dropdown menu.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  const { open } = DropdownMenu.useMenuSubState();

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Sub>
          <DropdownMenu.SubTrigger>
            Submenu
          </DropdownMenu.SubTrigger>
          {open && (
            <DropdownMenu.SubContent>
              <DropdownMenu.Item>Subitem 1</DropdownMenu.Item>
              <DropdownMenu.Item>Subitem 2</DropdownMenu.Item>
            </DropdownMenu.SubContent>
          )}
        </DropdownMenu.Sub>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_109_END
### DropdownMenu.useMenuSubTriggerState

This hook provides access to the state of a nested dropdown menu trigger.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  const { active } = DropdownMenu.useMenuSubTriggerState();

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Sub>
          <DropdownMenu.SubTrigger style={{ fontWeight: active ? "bold" : "normal" }}>
            Submenu
          </DropdownMenu.SubTrigger>
          <DropdownMenu.SubContent>
            <DropdownMenu.Item>Subitem 1</DropdownMenu.Item>
            <DropdownMenu.Item>Subitem 2</DropdownMenu.Item>
          </DropdownMenu.SubContent>
        </DropdownMenu.Sub>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_110_END
### DropdownMenu.useMenuSubContentState

This hook provides access to the state of a nested dropdown menu content.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  const { side, align } = DropdownMenu.useMenuSubContentState();

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Sub>
          <DropdownMenu.SubTrigger>Submenu</DropdownMenu.SubTrigger>
          <DropdownMenu.SubContent side={side} align={align}>
            <DropdownMenu.Item>Subitem 1</DropdownMenu.Item>
            <DropdownMenu.Item>Subitem 2</DropdownMenu.Item>
          </DropdownMenu.SubContent>
        </DropdownMenu.Sub>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_111_END
### DropdownMenu.useMenuGroupState

This hook provides access to the state of a dropdown menu group.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  const { disabled } = DropdownMenu.useMenuGroupState();

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Group disabled={disabled}>
          <DropdownMenu.Item>Item 1</DropdownMenu.Item>
          <DropdownMenu.Item>Item 2</DropdownMenu.Item>
        </DropdownMenu.Group>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_112_END
### DropdownMenu.useMenuPortalState

This hook provides access to the state of a dropdown menu portal.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  const { forceMount } = DropdownMenu.useMenuPortalState();

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Portal forceMount={forceMount}>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Item 1</DropdownMenu.Item>
          <DropdownMenu.Item>Item 2</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_113_END
### DropdownMenu.useMenuScrollAreaState

This hook provides access to the state of a scrollable area within the dropdown menu content.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  const { scrollArea } = DropdownMenu.useMenuScrollAreaState();

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.ScrollArea ref={scrollArea}>
          <DropdownMenu.Item>Item 1</DropdownMenu.Item>
          <DropdownMenu.Item>Item 2</DropdownMenu.Item>
          {/* ... more items */}
        </DropdownMenu.ScrollArea>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_114_END
### DropdownMenu.useMenuItemIndicatorState

This hook provides access to the state of a dropdown menu item indicator.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  const { active } = DropdownMenu.useMenuItemIndicatorState();

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.CheckboxItem>
          <DropdownMenu.ItemIndicator style={{ opacity: active ? 1 : 0 }}>
            ✓
          </DropdownMenu.ItemIndicator>
          Option 1
        </DropdownMenu.CheckboxItem>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_115_END
### DropdownMenu.useMenuSubIndicatorState

This hook provides access to the state of a nested dropdown menu indicator.

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

function MyDropdownMenu() {
  const { active } = DropdownMenu.useMenuSubIndicatorState();

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Sub>
          <DropdownMenu.SubTrigger>
            Submenu
            <DropdownMenu.SubIndicator style={{ transform: active ? "rotate(90deg)" : "rotate(0deg)" }}>
              {">"}
            </DropdownMenu.SubIndicator>
          </DropdownMenu.SubTrigger>
          <DropdownMenu.SubContent>
            <DropdownMenu.Item>Subitem 1</DropdownMenu.Item>
            <DropdownMenu.Item>Subitem 2</DropdownMenu.Item>
          </DropdownMenu.SubContent>
        </DropdownMenu.Sub>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_116_END
### DropdownMenu.RootProps

Props for the `DropdownMenu.Root` component.

| Prop name | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | `undefined` | Whether the dropdown menu is open. |
| `onOpenChange` | `(open: boolean) => void` | `undefined` | Callback fired when the dropdown menu is opened or closed. |
| `modal` | `boolean` | `false` | Whether the dropdown menu is modal. |
| `dir` | `"ltr" | "rtl"` | `undefined` | The text direction of the dropdown menu. |
| `defaultOpen` | `boolean` | `undefined` | The initial open state of the dropdown menu. |
| `closeOnEscapeKeyDown` | `boolean` | `true` | Whether to close the dropdown menu when the escape key is pressed. |
| `closeOnOutsideClick` | `boolean` | `true` | Whether to close the dropdown menu when the user clicks outside of it. |
| `onCloseAutoFocus` | `(event: Event) => void` | `undefined` | Callback fired when the dropdown menu is closed and focus should be restored. |
| `onOpenAutoFocus` | `(event: Event) => void` | `undefined` | Callback fired when the dropdown menu is opened and focus should be moved. |
| `id` | `string` | `undefined` | The ID of the dropdown menu. |
GRAVITY_TRANSLATION_BLOCK_117_END
### DropdownMenu.TriggerProps

Props for the `DropdownMenu.Trigger` component.

| Prop name | Type | Default | Description |
|---|---|---|---|
| `asChild` | `boolean` | `false` | When `true`, the `DropdownMenu.Trigger` will render a primitive element provided by the `children` prop. The `{...props}` will be applied to the child element. |
GRAVITY_TRANSLATION_BLOCK_118_END
### DropdownMenu.ContentProps

Props for the `DropdownMenu.Content` component.

| Prop name | Type | Default | Description |
|---|---|---|---|
| `side` | `"top" | "right" | "bottom" | "left"` | `undefined` | The side of the trigger element to render the dropdown menu content. |
| `sideOffset` | `number` | `0` | The offset in pixels from the side of the trigger element. |
| `align` | `"start" | "center" | "end"` | `undefined` | The alignment of the dropdown menu content relative to the trigger element. |
| `alignOffset` | `number` | `0` | The offset in pixels from the alignment of the trigger element. |
| `avoidCollisions` | `boolean` | `true` | Whether to avoid collisions with the viewport edges. |
| `collisionBoundary` | `Element | null` | `undefined` | The element to use as the collision boundary. |
| `collisionPadding` | `number | { top: number; right: number; bottom: number; left: number; }` | `0` | The padding in pixels to add to the collision boundary. |
| `arrowOffset` | `number` | `0` | The offset in pixels from the arrow of the dropdown menu content. |
| `sticky` | `"normal" | "always"` | `"normal"` | Whether the dropdown menu content should stick to the trigger element. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the dropdown menu content when it is detached from the trigger element. |
| `onPlaced` | `(placement: Placement) => void` | `undefined` | Callback fired when the dropdown menu content is placed. |
| `id` | `string` | `undefined` | The ID of the dropdown menu content. |
GRAVITY_TRANSLATION_BLOCK_119_END
### DropdownMenu.ItemProps

Props for the `DropdownMenu.Item` component.

| Prop name | Type | Default | Description |
|---|---|---|---|
| `disabled` | `boolean` | `false` | Whether the dropdown menu item is disabled. |
| `onSelect` | `(event: Event) => void` | `undefined` | Callback fired when the dropdown menu item is selected. |
| `asChild` | `boolean` | `false` | When `true`, the `DropdownMenu.Item` will render a primitive element provided by the `children` prop. The `{...props}` will be applied to the child element. |
| `id` | `string` | `undefined` | The ID of the dropdown menu item. |
GRAVITY_TRANSLATION_BLOCK_120_END
### DropdownMenu.SeparatorProps

Props for the `DropdownMenu.Separator` component.

| Prop name | Type | Default | Description |
|---|---|---|---|
| `asChild` | `boolean` | `false` | When `true`, the `DropdownMenu.Separator` will render a primitive element provided by the `children` prop. The `{...props}` will be applied to the child element. |
GRAVITY_TRANSLATION_BLOCK_121_END
### DropdownMenu.LabelProps

Props for the `DropdownMenu.Label` component.

| Prop name | Type | Default | Description |
|---|---|---|---|
| `disabled` | `boolean` | `false` | Whether the dropdown menu label is disabled. |
| `asChild` | `boolean` | `false` | When `true`, the `DropdownMenu.Label` will render a primitive element provided by the `children` prop. The `{...props}` will be applied to the child element. |
GRAVITY_TRANSLATION_BLOCK_122_END
### DropdownMenu.CheckboxItemProps

Props for the `DropdownMenu.CheckboxItem` component.

| Prop name | Type | Default | Description |
|---|---|---|---|
| `checked` | `boolean | "indeterminate"` | `false` | Whether the checkbox is checked. |
| `onCheckedChange` | `(checked: boolean | "indeterminate") => void` | `undefined` | Callback fired when the checkbox is checked or unchecked. |
| `disabled` | `boolean` | `false` | Whether the dropdown menu item is disabled. |
| `onSelect` | `(event: Event) => void` | `undefined` | Callback fired when the dropdown menu item is selected. |
| `asChild` | `boolean` | `false` | When `true`, the `DropdownMenu.CheckboxItem` will render a primitive element provided by the `children` prop. The `{...props}` will be applied to the child element. |
| `id` | `string` | `undefined` | The ID of the dropdown menu checkbox item. |
GRAVITY_TRANSLATION_BLOCK_123_END
### DropdownMenu.RadioItemProps

Props for the `DropdownMenu.RadioItem` component.

| Prop name | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | `undefined` | The value of the radio button. |
| `disabled` | `boolean` | `false` | Whether the dropdown menu item is disabled. |
| `onSelect` | `(event: Event) => void` | `undefined` | Callback fired when the dropdown menu item is selected. |
| `asChild` | `boolean` | `false` | When `true`, the `DropdownMenu.RadioItem` will render a primitive element provided by the `children` prop. The `{...props}` will be applied to the child element. |
| `id` | `string` | `undefined` | The ID of the dropdown menu radio item. |
GRAVITY_TRANSLATION_BLOCK_124_END
### DropdownMenu.SubProps

Props for the `DropdownMenu.Sub` component.

| Prop name | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | `undefined` | Whether the nested dropdown menu is open. |
| `onOpenChange` | `(open: boolean) => void` | `undefined` | Callback fired when the nested dropdown menu is opened or closed. |
| `defaultOpen` | `boolean` | `undefined` | The initial open state of the nested dropdown menu. |
| `delayGroupOpen` | `number` | `0` | The delay in milliseconds before opening the nested dropdown menu. |
| `delayGroupClose` | `number` | `0` | The delay in milliseconds before closing the nested dropdown menu. |
| `dir` | `"ltr" | "rtl"` | `undefined` | The text direction of the nested dropdown menu. |
| `id` | `string` | `undefined` | The ID of the nested dropdown menu. |
GRAVITY_TRANSLATION_BLOCK_125_END
### DropdownMenu.SubTriggerProps

Props for the `DropdownMenu.SubTrigger` component.

| Prop name | Type | Default | Description |
|---|---|---|---|
| `disabled` | `boolean` | `false` | Whether the nested dropdown menu trigger is disabled. |
| `asChild` | `boolean` | `false` | When `true`, the `DropdownMenu.SubTrigger` will render a primitive element provided by the `children` prop. The `{...props}` will be applied to the child element. |
| `id` | `string` | `undefined` | The ID of the nested dropdown menu trigger. |
GRAVITY_TRANSLATION_BLOCK_126_END
### DropdownMenu.SubContentProps

Props for the `DropdownMenu.SubContent` component.

| Prop name | Type | Default | Description |
|---|---|---|---|
| `side` | `"top" | "right" | "bottom" | "left"` | `undefined` | The side of the sub-trigger element to render the nested dropdown menu content. |
| `sideOffset` | `number` | `0` | The offset in pixels from the side of the sub-trigger element. |
| `align` | `"start" | "center" | "end"` | `undefined` | The alignment of the nested dropdown menu content relative to the sub-trigger element. |
| `alignOffset` | `number` | `0` | The offset in pixels from the alignment of the sub-trigger element. |
| `avoidCollisions` | `boolean` | `true` | Whether to avoid collisions with the viewport edges. |
| `collisionBoundary` | `Element | null` | `undefined` | The element to use as the collision boundary. |
| `collisionPadding` | `number | { top: number; right: number; bottom: number; left: number; }` | `0` | The padding in pixels to add to the collision boundary. |
| `arrowOffset` | `number` | `0` | The offset in pixels from the arrow of the nested dropdown menu content. |
| `sticky` | `"normal" | "always"` | `"normal"` | Whether the nested dropdown menu content should stick to the sub-trigger element. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the nested dropdown menu content when it is detached from the sub-trigger element. |
| `onPlaced` | `(placement: Placement) => void` | `undefined` | Callback fired when the nested dropdown menu content is placed. |
| `id` | `string` | `undefined` | The ID of the nested dropdown menu content. |
GRAVITY_TRANSLATION_BLOCK_127_END
### DropdownMenu.GroupProps

Props for the `DropdownMenu.Group` component.

| Prop name | Type | Default | Description |
|---|---|---|---|
| `disabled` | `boolean` | `false` | Whether the dropdown menu group is disabled. |
| `asChild` | `boolean` | `false` | When `true`, the `DropdownMenu.Group` will render a primitive element provided by the `children` prop. The `{...props}` will be applied to the child element. |
GRAVITY_TRANSLATION_BLOCK_128_END
### DropdownMenu.PortalProps

Props for the `DropdownMenu.Portal` component.

| Prop name | Type | Default | Description |
|---|---|---|---|
| `forceMount` | `boolean` | `undefined` | When `true`, the portal content will be rendered even when the dropdown menu is closed. |
| `container` | `Element` | `document.body` | The container element to render the portal into. |
GRAVITY_TRANSLATION_BLOCK_129_END
### DropdownMenu.ScrollAreaProps

Props for the `DropdownMenu.ScrollArea` component.

| Prop name | Type | Default | Description |
|---|---|---|---|
| `scrollbars` | `"vertical" | "horizontal" | "both" | "none"` | `"vertical"` | The scrollbars to display. |
| `type` | `"auto" | "always" | "scroll" | "hover"` | `"auto"` | The type of scrollbars to display. |
| `asChild` | `boolean` | `false` | When `true`, the `DropdownMenu.ScrollArea` will render a primitive element provided by the `children` prop. The `{...props}` will be applied to the child element. |
GRAVITY_TRANSLATION_BLOCK_130_END
### DropdownMenu.useMenuStateReturn

Return value of the `DropdownMenu.useMenuState` hook.

| Property | Type | Description |
|---|---|---|
| `open` | `boolean` | Whether the dropdown menu is open. |
| `setOpen` | `(open: boolean) => void` | Function to set the open state of the dropdown menu. |
GRAVITY_TRANSLATION_BLOCK_131_END
### DropdownMenu.useMenuItemStateReturn

Return value of the `DropdownMenu.useMenuItemState` hook.

| Property | Type | Description |
|---|---|---|
| `disabled` | `boolean` | Whether the dropdown menu item is disabled. |
| `active` | `boolean` | Whether the dropdown menu item is active. |
| `onSelect` | `(event: Event) => void` | Callback fired when the dropdown menu item is selected. |
GRAVITY_TRANSLATION_BLOCK_132_END
### DropdownMenu.useMenuTriggerStateReturn

Return value of the `DropdownMenu.useMenuTriggerState` hook.

| Property | Type | Description |
|---|---|---|
| `active` | `boolean` | Whether the dropdown menu trigger is active. |
| `disabled` | `boolean` | Whether the dropdown menu trigger is disabled. |
GRAVITY_TRANSLATION_BLOCK_133_END
### DropdownMenu.useMenuContentStateReturn

Return value of the `DropdownMenu.useMenuContentState` hook.

| Property | Type | Description |
|---|---|---|
| `side` | `"top" | "right" | "bottom" | "left"` | The side of the trigger element where the dropdown menu content is rendered. |
| `align` | `"start" | "center" | "end"` | The alignment of the dropdown menu content relative to the trigger element. |
| `placement` | `Placement` | The final placement of the dropdown menu content. |
| `updatePosition` | `() => void` | Function to update the position of the dropdown menu content. |
GRAVITY_TRANSLATION_BLOCK_134_END
### DropdownMenu.useMenuLabelStateReturn

Return value of the `DropdownMenu.useMenuLabelState` hook.

| Property | Type | Description |
|---|---|---|
| `disabled` | `boolean` | Whether the dropdown menu label is disabled. |
GRAVITY_TRANSLATION_BLOCK_135_END
### DropdownMenu.useMenuCheckboxItemStateReturn

Return value of the `DropdownMenu.useMenuCheckboxItemState` hook.

| Property | Type | Description |
|---|---|---|
| `checked` | `boolean | "indeterminate"` | Whether the checkbox is checked. |
| `onCheckedChange` | `(checked: boolean | "indeterminate") => void` | Callback fired when the checkbox is checked or unchecked. |
GRAVITY_TRANSLATION_BLOCK_136_END
### DropdownMenu.useMenuRadioItemStateReturn

Return value of the `DropdownMenu.useMenuRadioItemState` hook.

| Property | Type | Description |
|---|---|---|
| `checked` | `boolean` | Whether the radio button is checked. |
| `onCheckedChange` | `(checked: boolean) => void` | Callback fired when the radio button is checked or unchecked. |
GRAVITY_TRANSLATION_BLOCK_137_END
### DropdownMenu.useMenuSubStateReturn

Return value of the `DropdownMenu.useMenuSubState` hook.

| Property | Type | Description |
|---|---|---|
| `open` | `boolean` | Whether the nested dropdown menu is open. |
| `setOpen` | `(open: boolean) => void` | Function to set the open state of the nested dropdown menu. |
GRAVITY_TRANSLATION_BLOCK_138_END
### DropdownMenu.useMenuSubTriggerStateReturn

Return value of the `DropdownMenu.useMenuSubTriggerState` hook.

| Property | Type | Description |
|---|---|---|
| `active` | `boolean` | Whether the nested dropdown menu trigger is active. |
| `disabled` | `boolean` | Whether the nested dropdown menu trigger is disabled. |
GRAVITY_TRANSLATION_BLOCK_139_END
### DropdownMenu.useMenuSubContentStateReturn

Return value of the `DropdownMenu.useMenuSubContentState` hook.

| Property | Type | Description |
|---|---|---|
| `side` | `"top" | "right" | "bottom" | "left"` | The side of the sub-trigger element where the nested dropdown menu content is rendered. |
| `align` | `"start" | "center" | "end"` | The alignment of the nested dropdown menu content relative to the sub-trigger element. |
| `placement` | `Placement` | The final placement of the nested dropdown menu content. |
| `updatePosition` | `() => void` | Function to update the position of the nested dropdown menu content. |
GRAVITY_TRANSLATION_BLOCK_140_END
### DropdownMenu.useMenuGroupStateReturn

Return value of the `DropdownMenu.useMenuGroupState` hook.

| Property | Type | Description |
|---|---|---|
| `disabled` | `boolean` | Whether the dropdown menu group is disabled. |
GRAVITY_TRANSLATION_BLOCK_141_END
### DropdownMenu.useMenuPortalStateReturn

Return value of the `DropdownMenu.useMenuPortalState` hook.

| Property | Type | Description |
|---|---|---|
| `forceMount` | `boolean` | Whether the portal content is forced to mount. |
GRAVITY_TRANSLATION_BLOCK_142_END
### DropdownMenu.useMenuScrollAreaStateReturn

Return value of the `DropdownMenu.useMenuScrollAreaState` hook.

| Property | Type | Description |
|---|---|---|
| `scrollArea` | `React.RefObject<HTMLDivElement>` | A ref to the scrollable area element. |
GRAVITY_TRANSLATION_BLOCK_143_END
### DropdownMenu.useMenuItemIndicatorStateReturn

Return value of the `DropdownMenu.useMenuItemIndicatorState` hook.

| Property | Type | Description |
|---|---|---|
| `active` | `boolean` | Whether the menu item indicator is active. |
GRAVITY_TRANSLATION_BLOCK_144_END
### DropdownMenu.useMenuSubIndicatorStateReturn

Return value of the `DropdownMenu.useMenuSubIndicatorState` hook.

| Property | Type | Description |
|---|---|---|
| `active` | `boolean` | Whether the sub-indicator is active. |
GRAVITY_TRANSLATION_BLOCK_145_END
### DropdownMenu.ItemIndicatorProps

Props for the `DropdownMenu.ItemIndicator` component.

| Prop name | Type | Default | Description |
|---|---|---|---|
| `asChild` | `boolean` | `false` | When `true`, the `DropdownMenu.ItemIndicator` will render a primitive element provided by the `children` prop. The `{...props}` will be applied to the child element. |
GRAVITY_TRANSLATION_BLOCK_146_END
### DropdownMenu.CheckboxIndicatorProps

Props for the `DropdownMenu.CheckboxIndicator` component.

| Prop name | Type | Default | Description |
|---|---|---|---|
| `asChild` | `boolean` | `false` | When `true`, the `DropdownMenu.CheckboxIndicator` will render a primitive element provided by the `children` prop. The `{...props}` will be applied to the child element. |
GRAVITY_TRANSLATION_BLOCK_147_END
### DropdownMenu.RadioIndicatorProps

Props for the `DropdownMenu.RadioIndicator` component.

| Prop name | Type | Default | Description |
|---|---|---|---|
| `asChild` | `boolean` | `false` | When `true`, the `DropdownMenu.RadioIndicator` will render a primitive element provided by the `children` prop. The `{...props}` will be applied to the child element. |
GRAVITY_TRANSLATION_BLOCK_148_END
### DropdownMenu.SubIndicatorProps

Props for the `DropdownMenu.SubIndicator` component.

| Prop name | Type | Default | Description |
|---|---|---|---|
| `asChild` | `boolean` | `false` | When `true`, the `DropdownMenu.SubIndicator` will render a primitive element provided by the `children` prop. The `{...props}` will be applied to the child element. |
GRAVITY_TRANSLATION_BLOCK_149_END
### DropdownMenu.ItemIndicatorState

The state of a dropdown menu item indicator.

| Property | Type | Description |
|---|---|---|
| `active` | `boolean` | Whether the menu item indicator is active. |
GRAVITY_TRANSLATION_BLOCK_150_END
### DropdownMenu.CheckboxIndicatorState

The state of a dropdown menu checkbox indicator.

| Property | Type | Description |
|---|---|---|
| `checked` | `boolean | "indeterminate"` | Whether the checkbox is checked. |
GRAVITY_TRANSLATION_BLOCK_151_END
### DropdownMenu.RadioIndicatorState

The state of a dropdown menu radio indicator.

| Property | Type | Description |
|---|---|---|
| `checked` | `boolean` | Whether the radio button is checked. |
GRAVITY_TRANSLATION_BLOCK_152_END
### DropdownMenu.SubIndicatorState

The state of a nested dropdown menu indicator.

| Property | Type | Description |
|---|---|---|
| `active` | `boolean` | Whether the sub-indicator is active. |
GRAVITY_TRANSLATION_BLOCK_153_END

| Nome         | Descrição                                                                                                                               |                      Tipo                      | Padrão |
| :----------- | :-------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :-----: |
| `text`       | Conteúdo do item do menu.                                                                                                               |               `React.ReactNode`                |         |
| `action`     | Manipulador de clique do item do menu. Ele recebe os parâmetros do componente pai do menu suspenso (tanto `event` quanto `data`).          | `(event: React.MouseEvent, data: any) => void` |         |
| `iconStart`  | Ícone do item do menu antes do conteúdo do item.                                                                                        |               `React.ReactNode`                |         |
| `iconEnd`    | Ícone do item do menu após o conteúdo do item. Ignorado se o item tiver um submenu.                                                      |               `React.ReactNode`                |         |
| `hidden`     | Determina se o item está oculto.                                                                                                        |                   `boolean`                    |         |
| `disabled`   | Determina se o item está desabilitado.                                                                                                  |                   `boolean`                    |         |
| `href`       | O item do menu com esta propriedade se torna um link para o local especificado.                                                          |                    `string`                    |         |
| `target`     | Igual ao atributo `target` da tag `<a>`.                                                                                               |                    `string`                    |         |
| `rel`        | Igual ao atributo `rel` da tag `<a>`.                                                                                                  |                    `string`                    |         |
| `extraProps` | Propriedades adicionais do item do menu.                                                                                                |                    `object`                    |         |
| `title`      | Texto da dica de ferramenta.                                                                                                            |                    `string`                    |         |
| `className`  | Valor do atributo HTML `class`.                                                                                                         |                    `string`                    |         |
| `items`      | Itens do submenu.                                                                                                                       |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |         |
| `popupProps` | Propriedades do popup do submenu.                                                                                                       |                    `string`                    |         |
| `path`       | Caminho dos índices da raiz até o item atual.                                                                                           |                   `number[]`                   |         |
| `closeMenu`  | Callback personalizado `closeMenu`. Ele pode ser chamado em vez de fechar o menu principal e usado para fechar submenus antes do menu principal. |                  `() => void`                  |         |

### SwitcherProps

| Nome        | Descrição                                                              |     Tipo     |
| :---------- | :--------------------------------------------------------------------- | :----------: |
| `onClick`   | Chamado quando o switcher é clicado.                                   | `() => void` |
| `onKeyDown` | Chamado quando o switcher está focado e a tecla de ação é pressionada. | `() => void` |