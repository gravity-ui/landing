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

This component renders a list of `DropdownMenuItem` components.
GRAVITY_TRANSLATION_BLOCK_2_END
It is a wrapper around the [React Aria DropdownMenu](https://react-aria.com/components/menu/dropdownmenu) component.
GRAVITY_TRANSLATION_BLOCK_3_END
### Props

| Prop | Type | Description | Default |
|---|---|---|---|
| `children` | `React.ReactNode` | The content of the dropdown menu. This should be a list of `DropdownMenuItem` components. | `undefined` |
| `trigger` | `React.ReactElement` | The element that triggers the dropdown menu. This can be any `React.ReactElement`. | `undefined` |
| `isOpen` | `boolean` | Whether the dropdown menu is open. | `undefined` |
| `onOpenChange` | `(isOpen: boolean) => void` | Callback fired when the open state changes. | `undefined` |
| `placement` | `'top' | 'bottom' | 'left' | 'right'` | The placement of the dropdown menu relative to the trigger. | `'bottom'` |
| `offset` | `number` | The offset of the dropdown menu from the trigger. | `0` |
| `closeOnSelect` | `boolean` | Whether to close the dropdown menu when an item is selected. | `true` |
| `overlayClassName` | `string` | A CSS class name to apply to the overlay. | `''` |
| `overlayStyle` | `React.CSSProperties` | Inline styles to apply to the overlay. | `{}` |
| `className` | `string` | A CSS class name to apply to the dropdown menu container. | `''` |
| `style` | `React.CSSProperties` | Inline styles to apply to the dropdown menu container. | `{}` |
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenuItem

This type describes individual dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_5_END
### Props

| Prop | Type | Description | Default |
|---|---|---|---|
| `children` | `React.ReactNode` | The content of the dropdown menu item. | `undefined` |
| `href` | `string` | The URL to navigate to when the item is clicked. | `undefined` |
| `onPress` | `(e: PressEvent) => void` | Callback fired when the item is pressed. | `undefined` |
| `isDisabled` | `boolean` | Whether the item is disabled. | `false` |
| `className` | `string` | A CSS class name to apply to the dropdown menu item. | `''` |
| `style` | `React.CSSProperties` | Inline styles to apply to the dropdown menu item. | `{}` |
GRAVITY_TRANSLATION_BLOCK_6_END
### Example

```jsx
import { DropdownMenu, DropdownMenuItem } from '@gravity-ui/uikit';

function App() {
  return (
    <DropdownMenu
      trigger={<Button>Open menu</Button>}
      onOpenChange={(isOpen) => console.log(isOpen)}
    >
      <DropdownMenuItem onPress={() => console.log('Item 1 pressed')}>
        Item 1
      </DropdownMenuItem>
      <DropdownMenuItem href="/settings">
        Settings
      </DropdownMenuItem>
      <DropdownMenuItem isDisabled>
        Disabled Item
      </DropdownMenuItem>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_7_END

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
| `onClick`   | Chamado quando o seletor é clicado.                                    | `() => void` |
| `onKeyDown` | Chamado quando o seletor está focado e a tecla de ação é pressionada. | `() => void` |