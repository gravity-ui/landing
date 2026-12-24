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
| `onClose` | `() => void` | A callback function that is called when the dropdown menu is closed. | `() => {}` |
| `closeOnClick` | `boolean` | If `true`, the dropdown menu will close when a menu item is clicked. | `true` |
| `closeOnScroll` | `boolean` | If `true`, the dropdown menu will close when the user scrolls. | `false` |
| `trigger` | `React.ReactNode` | The element that triggers the dropdown menu. This can be a button, an icon, or any other clickable element. | `null` |
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenuItem

This type describes individual dropdown menu items.

**Props**

| Prop | Type | Description | Default |
|---|---|---|---|
| `children` | `React.ReactNode` | The content of the dropdown menu item. | `null` |
| `onClick` | `() => void` | A callback function that is called when the dropdown menu item is clicked. | `() => {}` |
| `disabled` | `boolean` | If `true`, the dropdown menu item will be disabled and unclickable. | `false` |
| `href` | `string` | If provided, the dropdown menu item will render as a link with the specified `href`. | `null` |
| `icon` | `React.ReactNode` | An optional icon to display next to the dropdown menu item. | `null` |
GRAVITY_TRANSLATION_BLOCK_3_END
### Example Usage

```jsx
import { DropdownMenu, DropdownMenuItem } from '@your-ui-library/dropdown';

function MyComponent() {
  return (
    <DropdownMenu trigger={<button>Open Menu</button>}>
      <DropdownMenuItem onClick={() => console.log('Action 1 clicked')}>
        Action 1
      </DropdownMenuItem>
      <DropdownMenuItem href="/settings">
        Settings
      </DropdownMenuItem>
      <DropdownMenuItem disabled>
        Disabled Option
      </DropdownMenuItem>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu

Este componente renderiza um menu que pode ser acionado por um botão ou outro elemento. É útil para exibir uma lista de ações ou opções.

**Props**

| Prop | Tipo | Descrição | Padrão |
|---|---|---|---|
| `children` | `React.ReactNode` | O conteúdo do menu suspenso. Pode ser qualquer nó React válido, tipicamente componentes `DropdownMenuItem`. | `null` |
| `align` | `'left' | 'right'` | O alinhamento do menu suspenso em relação ao seu acionador. | `'left'` |
| `open` | `boolean` | Controla se o menu suspenso está atualmente aberto ou fechado. | `false` |
| `onClose` | `() => void` | Uma função de callback que é chamada quando o menu suspenso é fechado. | `() => {}` |
| `closeOnClick` | `boolean` | Se `true`, o menu suspenso fechará quando um item do menu for clicado. | `true` |
| `closeOnScroll` | `boolean` | Se `true`, o menu suspenso fechará quando o usuário rolar. | `false` |
| `trigger` | `React.ReactNode` | O elemento que aciona o menu suspenso. Pode ser um botão, um ícone ou qualquer outro elemento clicável. | `null` |
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenuItem

Este tipo descreve itens individuais de menu suspenso.

**Props**

| Prop | Tipo | Descrição | Padrão |
|---|---|---|---|
| `children` | `React.ReactNode` | O conteúdo do item do menu suspenso. | `null` |
| `onClick` | `() => void` | Uma função de callback que é chamada quando o item do menu suspenso é clicado. | `() => {}` |
| `disabled` | `boolean` | Se `true`, o item do menu suspenso ficará desabilitado e não clicável. | `false` |
| `href` | `string` | Se fornecido, o item do menu suspenso será renderizado como um link com o `href` especificado. | `null` |
| `icon` | `React.ReactNode` | Um ícone opcional para exibir ao lado do item do menu suspenso. | `null` |
GRAVITY_TRANSLATION_BLOCK_6_END
### Exemplo de Uso

```jsx
import { DropdownMenu, DropdownMenuItem } from '@your-ui-library/dropdown';

function MyComponent() {
  return (
    <DropdownMenu trigger={<button>Abrir Menu</button>}>
      <DropdownMenuItem onClick={() => console.log('Ação 1 clicada')}>
        Ação 1
      </DropdownMenuItem>
      <DropdownMenuItem href="/settings">
        Configurações
      </DropdownMenuItem>
      <DropdownMenuItem disabled>
        Opção Desabilitada
      </DropdownMenuItem>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_7_END

| Nome         | Descrição                                                                                                                               |                      Tipo                      | Padrão |
| :----------- | :-------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :-----: |
| `text`       | Conteúdo do item do menu.                                                                                                               |               `React.ReactNode`                |         |
| `action`     | Manipulador de clique do item do menu. Ele recebe os parâmetros do componente pai do menu suspenso (tanto `event` quanto `data`).              | `(event: React.MouseEvent, data: any) => void` |         |
| `iconStart`  | Ícone do item do menu antes do conteúdo do item.                                                                                        |               `React.ReactNode`                |         |
| `iconEnd`    | Ícone do item do menu após o conteúdo do item. Ignorado se o item tiver um submenu.                                                       |               `React.ReactNode`                |         |
| `hidden`     | Determina se o item está oculto.                                                                                                        |                   `boolean`                    |         |
| `disabled`   | Determina se o item está desabilitado.                                                                                                  |                   `boolean`                    |         |
| `href`       | O item do menu com esta propriedade se torna um link para o local especificado.                                                          |                    `string`                    |         |
| `target`     | Igual ao atributo `target` da tag `<a>`.                                                                                               |                    `string`                    |         |
| `rel`        | Igual ao atributo `rel` da tag `<a>`.                                                                                                  |                    `string`                    |         |
| `extraProps` | Propriedades adicionais do item do menu.                                                                                                |                    `object`                    |         |
| `title`      | Texto da dica de ferramenta.                                                                                                            |                    `string`                    |         |
| `className`  | Valor do atributo HTML `class`.                                                                                                        |                    `string`                    |         |
| `items`      | Itens do submenu.                                                                                                                       |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |         |
| `popupProps` | Propriedades do popup do submenu.                                                                                                       |                    `string`                    |         |
| `path`       | Caminho dos índices da raiz até o item atual.                                                                                           |                   `number[]`                   |         |
| `closeMenu`  | Callback personalizado `closeMenu`. Ele pode ser chamado em vez de fechar o menu principal e usado para fechar submenus antes do menu principal. |                  `() => void`                  |         |

### SwitcherProps

| Nome        | Descrição                                                              |     Tipo     |
| :---------- | :--------------------------------------------------------------------- | :----------: |
| `onClick`   | Chamado quando o seletor é clicado.                                    | `() => void` |
| `onKeyDown` | Chamado quando o seletor está focado e a tecla de ação é pressionada. | `() => void` |