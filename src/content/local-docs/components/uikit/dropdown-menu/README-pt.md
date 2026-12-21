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

This component is used to wrap the element that will trigger the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu.Content

This component renders the dropdown menu itself. It should be a direct child of `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.Group

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.Label

This component displays a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.Separator

This component renders a horizontal divider between menu items.
GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenu.Sub

This component is used to create nested submenus.
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenu.SubTrigger

This component is used to wrap the element that will trigger a submenu.
GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenu.SubContent

This component renders the submenu itself. It should be a direct child of `DropdownMenu.SubTrigger`.
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.
GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenu.ScrollArea

This component allows for scrolling within the dropdown menu content if it overflows.
GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenu.Item

This component renders a standard menu item.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>New Tab</span>
          <kbd className="ml-auto text-xs text-muted-foreground">⌘ N</kbd>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>New Window</span>
          <kbd className="ml-auto text-xs text-muted-foreground">
            ⇧ ⌘ N
          </kbd>
        </DropdownMenuItem>
        <DropdownMenuItem disabled>
          <span>New Incognito Window</span>
          <kbd className="ml-auto text-xs text-muted-foreground">
            ⇧ ⌘ N
          </kbd>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Share</span>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <span>Share via...</span>
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem>
                <span>Email</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <span>Social Media</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <span>Copy link</span>
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>More Tools</span>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <span>More Tools</span>
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem>
                <span>Print</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <span>Save as PDF</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <span>Timestamp</span>
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>More Options</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.

```jsx
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuCheckboxItem checked>
          <span>Recieve email notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          <span>Recieve SMS notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem disabled>
          <span>Recieve push notifications</span>
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_15_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenu.Label

This component displays a label for a group of menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Profile Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Account Settings</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenu.Separator

This component renders a horizontal divider between menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenu.Shortcut

This component displays a keyboard shortcut.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> T
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⇧</DropdownMenuShortcut>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenu.Group

This component is used to group related menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Others</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Help & Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenu.Sub

This component is used to create nested submenus.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenu.ScrollArea

This component allows for scrolling within the dropdown menu content if it overflows.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" sideOffset={5}>
        <DropdownMenuScrollArea className="h-72 w-[200px] rounded-md border p-4">
          <DropdownMenuItem>
            <span>Item 1</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 2</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 3</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 4</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 5</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 6</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 7</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 8</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 9</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 10</span>
          </DropdownMenuItem>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenu.Trigger

This component is used to wrap the element that will trigger the dropdown menu.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Profile</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Billing</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Settings</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenu.Content

This component renders the dropdown menu itself. It should be a direct child of `DropdownMenu.Trigger`.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>New Tab</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>New Window</span>
        </DropdownMenuItem>
        <DropdownMenuItem disabled>
          <span>New Incognito Window</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Share</span>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <span>Share via...</span>
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem>
                <span>Email</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <span>Social Media</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <span>Copy link</span>
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>More Tools</span>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <span>More Tools</span>
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem>
                <span>Print</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <span>Save as PDF</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <span>Timestamp</span>
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>More Options</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenu.SubTrigger

This component is used to wrap the element that will trigger a submenu.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenu.SubContent

This component renders the submenu itself. It should be a direct child of `DropdownMenu.SubTrigger`.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenu.RadioGroup

This component is used to group radio items.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenu.Item

This component renders a standard menu item.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.

```jsx
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuCheckboxItem checked>
          <span>Recieve email notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          <span>Recieve SMS notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem disabled>
          <span>Recieve push notifications</span>
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_29_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_30_END
### DropdownMenu.Label

This component displays a label for a group of menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Profile Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Account Settings</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_31_END
### DropdownMenu.Separator

This component renders a horizontal divider between menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_32_END
### DropdownMenu.Shortcut

This component displays a keyboard shortcut.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> T
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⇧</DropdownMenuShortcut>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_33_END
### DropdownMenu.Group

This component is used to group related menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Others</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Help & Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_34_END
### DropdownMenu.Sub

This component is used to create nested submenus.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_35_END
### DropdownMenu.ScrollArea

This component allows for scrolling within the dropdown menu content if it overflows.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" sideOffset={5}>
        <DropdownMenuScrollArea className="h-72 w-[200px] rounded-md border p-4">
          <DropdownMenuItem>
            <span>Item 1</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 2</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 3</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 4</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 5</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 6</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 7</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 8</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 9</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 10</span>
          </DropdownMenuItem>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_36_END
### DropdownMenu.Item

This component renders a standard menu item.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_37_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.

```jsx
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuCheckboxItem checked>
          <span>Recieve email notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          <span>Recieve SMS notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem disabled>
          <span>Recieve push notifications</span>
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_38_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_39_END
### DropdownMenu.Label

This component displays a label for a group of menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Profile Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Account Settings</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_40_END
### DropdownMenu.Separator

This component renders a horizontal divider between menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_41_END
### DropdownMenu.Shortcut

This component displays a keyboard shortcut.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> T
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⇧</DropdownMenuShortcut>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_42_END
### DropdownMenu.Group

This component is used to group related menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Others</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Help & Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_43_END
### DropdownMenu.Sub

This component is used to create nested submenus.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_44_END
### DropdownMenu.ScrollArea

This component allows for scrolling within the dropdown menu content if it overflows.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" sideOffset={5}>
        <DropdownMenuScrollArea className="h-72 w-[200px] rounded-md border p-4">
          <DropdownMenuItem>
            <span>Item 1</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 2</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 3</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 4</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 5</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 6</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 7</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 8</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 9</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 10</span>
          </DropdownMenuItem>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_45_END
### DropdownMenu.Item

This component renders a standard menu item.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_46_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.

```jsx
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuCheckboxItem checked>
          <span>Recieve email notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          <span>Recieve SMS notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem disabled>
          <span>Recieve push notifications</span>
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_47_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_48_END
### DropdownMenu.Label

This component displays a label for a group of menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Profile Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Account Settings</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_49_END
### DropdownMenu.Separator

This component renders a horizontal divider between menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_50_END
### DropdownMenu.Shortcut

This component displays a keyboard shortcut.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> T
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⇧</DropdownMenuShortcut>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_51_END
### DropdownMenu.Group

This component is used to group related menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Others</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Help & Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_52_END
### DropdownMenu.Sub

This component is used to create nested submenus.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_53_END
### DropdownMenu.ScrollArea

This component allows for scrolling within the dropdown menu content if it overflows.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" sideOffset={5}>
        <DropdownMenuScrollArea className="h-72 w-[200px] rounded-md border p-4">
          <DropdownMenuItem>
            <span>Item 1</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 2</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 3</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 4</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 5</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 6</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 7</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 8</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 9</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 10</span>
          </DropdownMenuItem>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_54_END
### DropdownMenu.Item

This component renders a standard menu item.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_55_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.

```jsx
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuCheckboxItem checked>
          <span>Recieve email notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          <span>Recieve SMS notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem disabled>
          <span>Recieve push notifications</span>
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_56_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_57_END
### DropdownMenu.Label

This component displays a label for a group of menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Profile Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Account Settings</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_58_END
### DropdownMenu.Separator

This component renders a horizontal divider between menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_59_END
### DropdownMenu.Shortcut

This component displays a keyboard shortcut.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> T
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⇧</DropdownMenuShortcut>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_60_END
### DropdownMenu.Group

This component is used to group related menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Others</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Help & Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_61_END
### DropdownMenu.Sub

This component is used to create nested submenus.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_62_END
### DropdownMenu.ScrollArea

This component allows for scrolling within the dropdown menu content if it overflows.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" sideOffset={5}>
        <DropdownMenuScrollArea className="h-72 w-[200px] rounded-md border p-4">
          <DropdownMenuItem>
            <span>Item 1</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 2</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 3</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 4</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 5</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 6</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 7</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 8</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 9</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 10</span>
          </DropdownMenuItem>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_63_END
### DropdownMenu.Item

This component renders a standard menu item.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_64_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.

```jsx
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuCheckboxItem checked>
          <span>Recieve email notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          <span>Recieve SMS notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem disabled>
          <span>Recieve push notifications</span>
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_65_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_66_END
### DropdownMenu.Label

This component displays a label for a group of menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Profile Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Account Settings</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_67_END
### DropdownMenu.Separator

This component renders a horizontal divider between menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_68_END
### DropdownMenu.Shortcut

This component displays a keyboard shortcut.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> T
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⇧</DropdownMenuShortcut>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_69_END
### DropdownMenu.Group

This component is used to group related menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Others</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Help & Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_70_END
### DropdownMenu.Sub

This component is used to create nested submenus.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_71_END
### DropdownMenu.ScrollArea

This component allows for scrolling within the dropdown menu content if it overflows.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" sideOffset={5}>
        <DropdownMenuScrollArea className="h-72 w-[200px] rounded-md border p-4">
          <DropdownMenuItem>
            <span>Item 1</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 2</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 3</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 4</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 5</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 6</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 7</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 8</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 9</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 10</span>
          </DropdownMenuItem>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_72_END
### DropdownMenu.Item

This component renders a standard menu item.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_73_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.

```jsx
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuCheckboxItem checked>
          <span>Recieve email notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          <span>Recieve SMS notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem disabled>
          <span>Recieve push notifications</span>
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_74_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_75_END
### DropdownMenu.Label

This component displays a label for a group of menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Profile Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Account Settings</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_76_END
### DropdownMenu.Separator

This component renders a horizontal divider between menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_77_END
### DropdownMenu.Shortcut

This component displays a keyboard shortcut.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> T
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⇧</DropdownMenuShortcut>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_78_END
### DropdownMenu.Group

This component is used to group related menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Others</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Help & Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_79_END
### DropdownMenu.Sub

This component is used to create nested submenus.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_80_END
### DropdownMenu.ScrollArea

This component allows for scrolling within the dropdown menu content if it overflows.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" sideOffset={5}>
        <DropdownMenuScrollArea className="h-72 w-[200px] rounded-md border p-4">
          <DropdownMenuItem>
            <span>Item 1</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 2</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 3</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 4</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 5</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 6</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 7</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 8</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 9</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 10</span>
          </DropdownMenuItem>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_81_END
### DropdownMenu.Item

This component renders a standard menu item.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_82_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.

```jsx
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuCheckboxItem checked>
          <span>Recieve email notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          <span>Recieve SMS notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem disabled>
          <span>Recieve push notifications</span>
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_83_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_84_END
### DropdownMenu.Label

This component displays a label for a group of menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Profile Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Account Settings</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_85_END
### DropdownMenu.Separator

This component renders a horizontal divider between menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_86_END
### DropdownMenu.Shortcut

This component displays a keyboard shortcut.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> T
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⇧</DropdownMenuShortcut>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_87_END
### DropdownMenu.Group

This component is used to group related menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Others</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Help & Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_88_END
### DropdownMenu.Sub

This component is used to create nested submenus.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_89_END
### DropdownMenu.ScrollArea

This component allows for scrolling within the dropdown menu content if it overflows.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" sideOffset={5}>
        <DropdownMenuScrollArea className="h-72 w-[200px] rounded-md border p-4">
          <DropdownMenuItem>
            <span>Item 1</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 2</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 3</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 4</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 5</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 6</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 7</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 8</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 9</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 10</span>
          </DropdownMenuItem>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_90_END
### DropdownMenu.Item

This component renders a standard menu item.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_91_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.

```jsx
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuCheckboxItem checked>
          <span>Recieve email notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          <span>Recieve SMS notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem disabled>
          <span>Recieve push notifications</span>
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_92_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_93_END
### DropdownMenu.Label

This component displays a label for a group of menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Profile Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Account Settings</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_94_END
### DropdownMenu.Separator

This component renders a horizontal divider between menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_95_END
### DropdownMenu.Shortcut

This component displays a keyboard shortcut.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> T
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⇧</DropdownMenuShortcut>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_96_END
### DropdownMenu.Group

This component is used to group related menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Others</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Help & Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_97_END
### DropdownMenu.Sub

This component is used to create nested submenus.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_98_END
### DropdownMenu.ScrollArea

This component allows for scrolling within the dropdown menu content if it overflows.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" sideOffset={5}>
        <DropdownMenuScrollArea className="h-72 w-[200px] rounded-md border p-4">
          <DropdownMenuItem>
            <span>Item 1</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 2</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 3</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 4</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 5</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 6</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 7</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 8</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 9</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 10</span>
          </DropdownMenuItem>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_99_END
### DropdownMenu.Item

This component renders a standard menu item.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_100_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.

```jsx
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuCheckboxItem checked>
          <span>Recieve email notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          <span>Recieve SMS notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem disabled>
          <span>Recieve push notifications</span>
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_101_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_102_END
### DropdownMenu.Label

This component displays a label for a group of menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Profile Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Account Settings</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_103_END
### DropdownMenu.Separator

This component renders a horizontal divider between menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_104_END
### DropdownMenu.Shortcut

This component displays a keyboard shortcut.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> T
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⇧</DropdownMenuShortcut>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_105_END
### DropdownMenu.Group

This component is used to group related menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Others</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Help & Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_106_END
### DropdownMenu.Sub

This component is used to create nested submenus.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_107_END
### DropdownMenu.ScrollArea

This component allows for scrolling within the dropdown menu content if it overflows.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" sideOffset={5}>
        <DropdownMenuScrollArea className="h-72 w-[200px] rounded-md border p-4">
          <DropdownMenuItem>
            <span>Item 1</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 2</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 3</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 4</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 5</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 6</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 7</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 8</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 9</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 10</span>
          </DropdownMenuItem>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_108_END
### DropdownMenu.Item

This component renders a standard menu item.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_109_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.

```jsx
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuCheckboxItem checked>
          <span>Recieve email notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          <span>Recieve SMS notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem disabled>
          <span>Recieve push notifications</span>
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_110_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_111_END
### DropdownMenu.Label

This component displays a label for a group of menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Profile Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Account Settings</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_112_END
### DropdownMenu.Separator

This component renders a horizontal divider between menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_113_END
### DropdownMenu.Shortcut

This component displays a keyboard shortcut.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> T
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⇧</DropdownMenuShortcut>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_114_END
### DropdownMenu.Group

This component is used to group related menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Others</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Help & Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_115_END
### DropdownMenu.Sub

This component is used to create nested submenus.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_116_END
### DropdownMenu.ScrollArea

This component allows for scrolling within the dropdown menu content if it overflows.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" sideOffset={5}>
        <DropdownMenuScrollArea className="h-72 w-[200px] rounded-md border p-4">
          <DropdownMenuItem>
            <span>Item 1</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 2</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 3</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 4</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 5</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 6</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 7</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 8</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 9</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 10</span>
          </DropdownMenuItem>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_117_END
### DropdownMenu.Item

This component renders a standard menu item.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_118_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.

```jsx
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuCheckboxItem checked>
          <span>Recieve email notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          <span>Recieve SMS notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem disabled>
          <span>Recieve push notifications</span>
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_119_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_120_END
### DropdownMenu.Label

This component displays a label for a group of menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Profile Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Account Settings</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_121_END
### DropdownMenu.Separator

This component renders a horizontal divider between menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_122_END
### DropdownMenu.Shortcut

This component displays a keyboard shortcut.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> T
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⇧</DropdownMenuShortcut>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_123_END
### DropdownMenu.Group

This component is used to group related menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Others</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Help & Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_124_END
### DropdownMenu.Sub

This component is used to create nested submenus.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_125_END
### DropdownMenu.ScrollArea

This component allows for scrolling within the dropdown menu content if it overflows.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" sideOffset={5}>
        <DropdownMenuScrollArea className="h-72 w-[200px] rounded-md border p-4">
          <DropdownMenuItem>
            <span>Item 1</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 2</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 3</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 4</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 5</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 6</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 7</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 8</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 9</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 10</span>
          </DropdownMenuItem>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_126_END
### DropdownMenu.Item

This component renders a standard menu item.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_127_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.

```jsx
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuCheckboxItem checked>
          <span>Recieve email notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          <span>Recieve SMS notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem disabled>
          <span>Recieve push notifications</span>
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_128_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_129_END
### DropdownMenu.Label

This component displays a label for a group of menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Profile Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Account Settings</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_130_END
### DropdownMenu.Separator

This component renders a horizontal divider between menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_131_END
### DropdownMenu.Shortcut

This component displays a keyboard shortcut.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> T
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⇧</DropdownMenuShortcut>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_132_END
### DropdownMenu.Group

This component is used to group related menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Others</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Help & Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_133_END
### DropdownMenu.Sub

This component is used to create nested submenus.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_134_END
### DropdownMenu.ScrollArea

This component allows for scrolling within the dropdown menu content if it overflows.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" sideOffset={5}>
        <DropdownMenuScrollArea className="h-72 w-[200px] rounded-md border p-4">
          <DropdownMenuItem>
            <span>Item 1</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 2</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 3</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 4</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 5</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 6</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 7</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 8</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 9</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 10</span>
          </DropdownMenuItem>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_135_END
### DropdownMenu.Item

This component renders a standard menu item.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_136_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.

```jsx
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuCheckboxItem checked>
          <span>Recieve email notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          <span>Recieve SMS notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem disabled>
          <span>Recieve push notifications</span>
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_137_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_138_END
### DropdownMenu.Label

This component displays a label for a group of menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Profile Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Account Settings</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_139_END
### DropdownMenu.Separator

This component renders a horizontal divider between menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_140_END
### DropdownMenu.Shortcut

This component displays a keyboard shortcut.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> T
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⇧</DropdownMenuShortcut>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_141_END
### DropdownMenu.Group

This component is used to group related menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Others</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Help & Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_142_END
### DropdownMenu.Sub

This component is used to create nested submenus.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_143_END
### DropdownMenu.ScrollArea

This component allows for scrolling within the dropdown menu content if it overflows.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" sideOffset={5}>
        <DropdownMenuScrollArea className="h-72 w-[200px] rounded-md border p-4">
          <DropdownMenuItem>
            <span>Item 1</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 2</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 3</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 4</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 5</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 6</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 7</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 8</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 9</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 10</span>
          </DropdownMenuItem>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_144_END
### DropdownMenu.Item

This component renders a standard menu item.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_145_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.

```jsx
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuCheckboxItem checked>
          <span>Recieve email notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          <span>Recieve SMS notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem disabled>
          <span>Recieve push notifications</span>
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_146_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_147_END
### DropdownMenu.Label

This component displays a label for a group of menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Profile Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Account Settings</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_148_END
### DropdownMenu.Separator

This component renders a horizontal divider between menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_149_END
### DropdownMenu.Shortcut

This component displays a keyboard shortcut.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> T
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⇧</DropdownMenuShortcut>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_150_END
### DropdownMenu.Group

This component is used to group related menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Others</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Help & Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_151_END
### DropdownMenu.Sub

This component is used to create nested submenus.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_152_END
### DropdownMenu.ScrollArea

This component allows for scrolling within the dropdown menu content if it overflows.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" sideOffset={5}>
        <DropdownMenuScrollArea className="h-72 w-[200px] rounded-md border p-4">
          <DropdownMenuItem>
            <span>Item 1</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 2</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 3</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 4</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 5</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 6</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 7</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 8</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 9</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 10</span>
          </DropdownMenuItem>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_153_END
### DropdownMenu.Item

This component renders a standard menu item.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_154_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.

```jsx
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuCheckboxItem checked>
          <span>Recieve email notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          <span>Recieve SMS notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem disabled>
          <span>Recieve push notifications</span>
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_155_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_156_END
### DropdownMenu.Label

This component displays a label for a group of menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Profile Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Account Settings</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_157_END
### DropdownMenu.Separator

This component renders a horizontal divider between menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_158_END
### DropdownMenu.Shortcut

This component displays a keyboard shortcut.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> T
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⇧</DropdownMenuShortcut>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_159_END
### DropdownMenu.Group

This component is used to group related menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Others</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Help & Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_160_END
### DropdownMenu.Sub

This component is used to create nested submenus.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_161_END
### DropdownMenu.ScrollArea

This component allows for scrolling within the dropdown menu content if it overflows.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" sideOffset={5}>
        <DropdownMenuScrollArea className="h-72 w-[200px] rounded-md border p-4">
          <DropdownMenuItem>
            <span>Item 1</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 2</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 3</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 4</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 5</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 6</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 7</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 8</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 9</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 10</span>
          </DropdownMenuItem>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_162_END
### DropdownMenu.Item

This component renders a standard menu item.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_163_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.

```jsx
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuCheckboxItem checked>
          <span>Recieve email notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          <span>Recieve SMS notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem disabled>
          <span>Recieve push notifications</span>
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_164_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_165_END
### DropdownMenu.Label

This component displays a label for a group of menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Profile Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Account Settings</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_166_END
### DropdownMenu.Separator

This component renders a horizontal divider between menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_167_END
### DropdownMenu.Shortcut

This component displays a keyboard shortcut.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> T
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⇧</DropdownMenuShortcut>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_168_END
### DropdownMenu.Group

This component is used to group related menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Others</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Help & Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_169_END
### DropdownMenu.Sub

This component is used to create nested submenus.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_170_END
### DropdownMenu.ScrollArea

This component allows for scrolling within the dropdown menu content if it overflows.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" sideOffset={5}>
        <DropdownMenuScrollArea className="h-72 w-[200px] rounded-md border p-4">
          <DropdownMenuItem>
            <span>Item 1</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 2</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 3</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 4</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 5</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 6</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 7</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 8</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 9</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 10</span>
          </DropdownMenuItem>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_171_END
### DropdownMenu.Item

This component renders a standard menu item.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_172_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.

```jsx
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuCheckboxItem checked>
          <span>Recieve email notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          <span>Recieve SMS notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem disabled>
          <span>Recieve push notifications</span>
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_173_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_174_END
### DropdownMenu.Label

This component displays a label for a group of menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Profile Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Account Settings</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_175_END
### DropdownMenu.Separator

This component renders a horizontal divider between menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_176_END
### DropdownMenu.Shortcut

This component displays a keyboard shortcut.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> T
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⇧</DropdownMenuShortcut>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_177_END
### DropdownMenu.Group

This component is used to group related menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Others</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Help & Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_178_END
### DropdownMenu.Sub

This component is used to create nested submenus.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_179_END
### DropdownMenu.ScrollArea

This component allows for scrolling within the dropdown menu content if it overflows.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" sideOffset={5}>
        <DropdownMenuScrollArea className="h-72 w-[200px] rounded-md border p-4">
          <DropdownMenuItem>
            <span>Item 1</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 2</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 3</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 4</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 5</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 6</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 7</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 8</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 9</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 10</span>
          </DropdownMenuItem>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_180_END
### DropdownMenu.Item

This component renders a standard menu item.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_181_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.

```jsx
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuCheckboxItem checked>
          <span>Recieve email notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          <span>Recieve SMS notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem disabled>
          <span>Recieve push notifications</span>
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_182_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_183_END
### DropdownMenu.Label

This component displays a label for a group of menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Profile Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Account Settings</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_184_END
### DropdownMenu.Separator

This component renders a horizontal divider between menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_185_END
### DropdownMenu.Shortcut

This component displays a keyboard shortcut.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> T
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⇧</DropdownMenuShortcut>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_186_END
### DropdownMenu.Group

This component is used to group related menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Others</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Help & Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_187_END
### DropdownMenu.Sub

This component is used to create nested submenus.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_188_END
### DropdownMenu.ScrollArea

This component allows for scrolling within the dropdown menu content if it overflows.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" sideOffset={5}>
        <DropdownMenuScrollArea className="h-72 w-[200px] rounded-md border p-4">
          <DropdownMenuItem>
            <span>Item 1</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 2</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 3</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 4</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 5</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 6</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 7</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 8</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 9</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 10</span>
          </DropdownMenuItem>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_189_END
### DropdownMenu.Item

This component renders a standard menu item.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_190_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.

```jsx
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuCheckboxItem checked>
          <span>Recieve email notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          <span>Recieve SMS notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem disabled>
          <span>Recieve push notifications</span>
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_191_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_192_END
### DropdownMenu.Label

This component displays a label for a group of menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Profile Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Account Settings</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_193_END
### DropdownMenu.Separator

This component renders a horizontal divider between menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_194_END
### DropdownMenu.Shortcut

This component displays a keyboard shortcut.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> T
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⇧</DropdownMenuShortcut>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_195_END
### DropdownMenu.Group

This component is used to group related menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Others</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Help & Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_196_END
### DropdownMenu.Sub

This component is used to create nested submenus.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_197_END
### DropdownMenu.ScrollArea

This component allows for scrolling within the dropdown menu content if it overflows.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" sideOffset={5}>
        <DropdownMenuScrollArea className="h-72 w-[200px] rounded-md border p-4">
          <DropdownMenuItem>
            <span>Item 1</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 2</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 3</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 4</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 5</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 6</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 7</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 8</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 9</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 10</span>
          </DropdownMenuItem>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_198_END
### DropdownMenu.Item

This component renders a standard menu item.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_199_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.

```jsx
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuCheckboxItem checked>
          <span>Recieve email notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          <span>Recieve SMS notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem disabled>
          <span>Recieve push notifications</span>
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_200_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_201_END
### DropdownMenu.Label

This component displays a label for a group of menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Profile Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Account Settings</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_202_END
### DropdownMenu.Separator

This component renders a horizontal divider between menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_203_END
### DropdownMenu.Shortcut

This component displays a keyboard shortcut.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> T
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⇧</DropdownMenuShortcut>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_204_END
### DropdownMenu.Group

This component is used to group related menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Others</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Help & Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_205_END
### DropdownMenu.Sub

This component is used to create nested submenus.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_206_END
### DropdownMenu.ScrollArea

This component allows for scrolling within the dropdown menu content if it overflows.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" sideOffset={5}>
        <DropdownMenuScrollArea className="h-72 w-[200px] rounded-md border p-4">
          <DropdownMenuItem>
            <span>Item 1</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 2</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 3</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 4</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 5</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 6</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 7</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 8</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 9</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 10</span>
          </DropdownMenuItem>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_207_END
### DropdownMenu.Item

This component renders a standard menu item.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_208_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.

```jsx
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuCheckboxItem checked>
          <span>Recieve email notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          <span>Recieve SMS notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem disabled>
          <span>Recieve push notifications</span>
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_209_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_210_END
### DropdownMenu.Label

This component displays a label for a group of menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Profile Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Account Settings</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_211_END
### DropdownMenu.Separator

This component renders a horizontal divider between menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_212_END
### DropdownMenu.Shortcut

This component displays a keyboard shortcut.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> T
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⇧</DropdownMenuShortcut>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_213_END
### DropdownMenu.Group

This component is used to group related menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Others</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Help & Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_214_END
### DropdownMenu.Sub

This component is used to create nested submenus.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_215_END
### DropdownMenu.ScrollArea

This component allows for scrolling within the dropdown menu content if it overflows.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" sideOffset={5}>
        <DropdownMenuScrollArea className="h-72 w-[200px] rounded-md border p-4">
          <DropdownMenuItem>
            <span>Item 1</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 2</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 3</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 4</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 5</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 6</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 7</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 8</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 9</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 10</span>
          </DropdownMenuItem>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_216_END
### DropdownMenu.Item

This component renders a standard menu item.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_217_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.

```jsx
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuCheckboxItem checked>
          <span>Recieve email notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          <span>Recieve SMS notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem disabled>
          <span>Recieve push notifications</span>
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_218_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_219_END
### DropdownMenu.Label

This component displays a label for a group of menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Profile Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Account Settings</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_220_END
### DropdownMenu.Separator

This component renders a horizontal divider between menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_221_END
### DropdownMenu.Shortcut

This component displays a keyboard shortcut.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> T
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⇧</DropdownMenuShortcut>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_222_END
### DropdownMenu.Group

This component is used to group related menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Others</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Help & Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_223_END
### DropdownMenu.Sub

This component is used to create nested submenus.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_224_END
### DropdownMenu.ScrollArea

This component allows for scrolling within the dropdown menu content if it overflows.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" sideOffset={5}>
        <DropdownMenuScrollArea className="h-72 w-[200px] rounded-md border p-4">
          <DropdownMenuItem>
            <span>Item 1</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 2</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 3</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 4</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 5</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 6</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 7</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 8</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 9</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 10</span>
          </DropdownMenuItem>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_225_END
### DropdownMenu.Item

This component renders a standard menu item.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_226_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.

```jsx
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuCheckboxItem checked>
          <span>Recieve email notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          <span>Recieve SMS notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem disabled>
          <span>Recieve push notifications</span>
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_227_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_228_END
### DropdownMenu.Label

This component displays a label for a group of menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Profile Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Account Settings</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_229_END
### DropdownMenu.Separator

This component renders a horizontal divider between menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_230_END
### DropdownMenu.Shortcut

This component displays a keyboard shortcut.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> T
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⇧</DropdownMenuShortcut>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_231_END
### DropdownMenu.Group

This component is used to group related menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Others</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Help & Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_232_END
### DropdownMenu.Sub

This component is used to create nested submenus.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_233_END
### DropdownMenu.ScrollArea

This component allows for scrolling within the dropdown menu content if it overflows.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" sideOffset={5}>
        <DropdownMenuScrollArea className="h-72 w-[200px] rounded-md border p-4">
          <DropdownMenuItem>
            <span>Item 1</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 2</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 3</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 4</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 5</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 6</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 7</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 8</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 9</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 10</span>
          </DropdownMenuItem>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_234_END
### DropdownMenu.Item

This component renders a standard menu item.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_235_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.

```jsx
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuCheckboxItem checked>
          <span>Recieve email notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          <span>Recieve SMS notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem disabled>
          <span>Recieve push notifications</span>
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_236_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_237_END
### DropdownMenu.Label

This component displays a label for a group of menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Profile Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem inset>
          <span>Account Settings</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_238_END
### DropdownMenu.Separator

This component renders a horizontal divider between menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_239_END
### DropdownMenu.Shortcut

This component displays a keyboard shortcut.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> T
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DropdownMenuShortcut>⇧</DropdownMenuShortcut>
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut> S
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_240_END
### DropdownMenu.Group

This component is used to group related menu items.

```jsx
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Others</DropdownMenuLabel>
          <DropdownMenuItem>
            <span>Help & Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_241_END
### DropdownMenu.Sub

This component is used to create nested submenus.

```jsx
import {
  DropdownMenu,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Create new</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>
              <span>Post</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span>Page</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More options</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <span>Embed</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>Quote</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <span>Share</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_242_END
### DropdownMenu.ScrollArea

This component allows for scrolling within the dropdown menu content if it overflows.

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuScrollArea,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" sideOffset={5}>
        <DropdownMenuScrollArea className="h-72 w-[200px] rounded-md border p-4">
          <DropdownMenuItem>
            <span>Item 1</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 2</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 3</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 4</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 5</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 6</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 7</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 8</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 9</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Item 10</span>
          </DropdownMenuItem>
        </DropdownMenuScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_243_END
### DropdownMenu.Item

This component renders a standard menu item.

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>Edit</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Delete</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>Archive</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_244_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.

```jsx
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuCheckboxItem checked>
          <span>Recieve email notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          <span>Recieve SMS notifications</span>
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem disabled>
          <span>Recieve push notifications</span>
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_245_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.

```jsx
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function MyDropdown() {
  const [position, setPosition] = React.useState("center");

| Nome         | Descrição                                                                                                                                 |                      Tipo                      | Padrão |
| :----------- | :---------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :-----: |
| `text`       | Conteúdo do item do menu.                                                                                                                 |               `React.ReactNode`                |         |
| `action`     | Manipulador de clique do item do menu. Ele recebe os parâmetros do componente pai do menu suspenso (tanto `event` quanto `data`).              | `(event: React.MouseEvent, data: any) => void` |         |
| `iconStart`  | Ícone do item do menu antes do conteúdo do item.                                                                                          |               `React.ReactNode`                |         |
| `iconEnd`    | Ícone do item do menu após o conteúdo do item. Ignorado se o item tiver um submenu.                                                        |               `React.ReactNode`                |         |
| `hidden`     | Determina se o item está oculto.                                                                                                          |                   `boolean`                    |         |
| `disabled`   | Determina se o item está desabilitado.                                                                                                    |                   `boolean`                    |         |
| `href`       | O item do menu com esta propriedade se torna um link para o local especificado.                                                            |                    `string`                    |         |
| `target`     | Igual ao atributo `target` da tag `<a>`.                                                                                                 |                    `string`                    |         |
| `rel`        | Igual ao atributo `rel` da tag `<a>`.                                                                                                    |                    `string`                    |         |
| `extraProps` | Propriedades adicionais do item do menu.                                                                                                  |                    `object`                    |         |
| `title`      | Texto da dica de ferramenta.                                                                                                              |                    `string`                    |         |
| `className`  | Valor do atributo HTML `class`.                                                                                                            |                    `string`                    |         |
| `items`      | Itens do submenu.                                                                                                                         |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |         |
| `popupProps` | Propriedades do popup do submenu.                                                                                                         |                    `string`                    |         |
| `path`       | Caminho dos índices da raiz até o item atual.                                                                                             |                   `number[]`                   |         |
| `closeMenu`  | Callback personalizado `closeMenu`. Ele pode ser chamado em vez de fechar o menu principal e usado para fechar submenus antes do menu principal. |                  `() => void`                  |         |

### SwitcherProps

| Nome        | Descrição                                                              |     Tipo     |
| :---------- | :--------------------------------------------------------------------- | :----------: |
| `onClick`   | Chamado quando o seletor é clicado.                                    | `() => void` |
| `onKeyDown` | Chamado quando o seletor está focado e a tecla de ação é pressionada. | `() => void` |