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

This component renders a menu that can be triggered by a button or other element. It's useful for displaying a list of actions or options.

**Props**

| Prop | Type | Description | Default |
|---|---|---|---|
| `children` | `React.ReactNode` | The content of the dropdown menu. This can be any valid React node, typically `DropdownMenuItem` components. | `null` |
| `align` | `'left' | 'right'` | The alignment of the dropdown menu relative to its trigger. | `'left'` |
| `open` | `boolean` | Controls whether the dropdown menu is currently open or closed. | `false` |
| `onClose` | `() => void` | A callback function that is called when the dropdown menu is closed. | `null` |
| `closeOnClick` | `boolean` | If `true`, the dropdown menu will close when a menu item is clicked. | `true` |
| `trigger` | `React.ReactNode` | The element that triggers the dropdown menu. This can be any valid React node, such as a button or an icon. | `null` |
| `className` | `string` | Optional CSS class name to apply to the dropdown menu container. | `''` |
| `style` | `React.CSSProperties` | Optional inline styles to apply to the dropdown menu container. | `{}` |
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenuItem

This type describes individual dropdown menu items.

**Props**

| Prop | Type | Description | Default |
|---|---|---|---|
| `children` | `React.ReactNode` | The content of the dropdown menu item. This is typically text or an icon. | `null` |
| `onClick` | `() => void` | A callback function that is called when the dropdown menu item is clicked. | `null` |
| `disabled` | `boolean` | If `true`, the dropdown menu item will be disabled and unclickable. | `false` |
| `className` | `string` | Optional CSS class name to apply to the dropdown menu item. | `''` |
| `style` | `React.CSSProperties` | Optional inline styles to apply to the dropdown menu item. | `{}` |
GRAVITY_TRANSLATION_BLOCK_3_END
### Example Usage

```jsx
import { DropdownMenu, DropdownMenuItem } from '@your-ui-library/dropdown';
import React, { useState } from 'react';

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleItemClick = (item) => {
    console.log(`Clicked on: ${item}`);
    setIsOpen(false); // Close the dropdown after clicking an item
  };

  return (
    <DropdownMenu
      trigger={<button>Open Menu</button>}
      open={isOpen}
      onClose={handleClose}
      align="right"
    >
      <DropdownMenuItem onClick={() => handleItemClick('Option 1')}>
        Option 1
      </DropdownMenuItem>
      <DropdownMenuItem onClick={() => handleItemClick('Option 2')} disabled>
        Option 2 (Disabled)
      </DropdownMenuItem>
      <DropdownMenuItem onClick={() => handleItemClick('Option 3')}>
        Option 3
      </DropdownMenuItem>
    </DropdownMenu>
  );
}

export default MyComponent;
```
GRAVITY_TRANSLATION_BLOCK_4_END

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