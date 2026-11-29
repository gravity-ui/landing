Le composant `DropdownMenu` permet de regrouper des éléments, d'avoir des sous-menus et un sélecteur personnalisable. Les éléments du menu déroulant sont configurés avec la propriété `items`. Par défaut, le sélecteur du menu est un bouton avec l'icône d'ellipse (**⋯**), qui peut être remplacé par la propriété `renderSwitcher`.

```tsx
import {DropdownMenu} from '@gravity-ui/uikit/legacy';
```

GRAVITY_TRANSLATION_BLOCK_1_END

GRAVITY_TRANSLATION_BLOCK_2_END

## Éléments groupés

Les éléments de `DropdownMenu` peuvent être groupés et séparés visuellement des autres éléments du menu en introduisant des tableaux d'éléments de menu imbriqués dans le tableau `items`.

GRAVITY_TRANSLATION_BLOCK_3_END

GRAVITY_TRANSLATION_BLOCK_4_END

## Sous-menus

La propriété `items` d'un élément de menu individuel ajoute des sous-éléments imbriqués à cet élément.

Les éléments de menu avec des sous-menus obtiennent les classes supplémentaires suivantes pour permettre un style supplémentaire :

- `.g-dropdown-menu-legacy__menu-item_with-submenu` : Pour les éléments ayant plus d'un élément imbriqué.
- `.g-dropdown-menu-legacy__menu-item_active-parent` : Pour l'élément dont le sous-menu est actuellement ouvert.

GRAVITY_TRANSLATION_BLOCK_5_END

GRAVITY_TRANSLATION_BLOCK_6_END

## Sélecteur de menu personnalisé

Pour configurer le sélecteur du menu, utilisez la propriété `renderSwitcher`. Il peut s'agir de n'importe quelle fonction retournant un composant React (ou tout `(props: SwitcherProps) => React.ReactNode` en termes TypeScript, voir [`SwitcherProps`](#switcherprops) ci-dessous). Par défaut, le sélecteur du menu est un bouton avec l'icône d'ellipse (**⋯**).

GRAVITY_TRANSLATION_BLOCK_7_END

GRAVITY_TRANSLATION_BLOCK_8_END

L'exemple ci-dessus est très simplifié pour démontrer l'idée d'un sélecteur de menu personnalisable. Dans une application réelle, il est généralement recommandé que le sélecteur de menu cliquable soit un composant accessible au clavier et aux autres technologies d'assistance, tel qu'un bouton.

## Icônes personnalisées

Vous pouvez ajouter des icônes personnalisées à un élément `DropdownMenu` en utilisant la propriété `iconStart` ou `iconEnd`. Par défaut, les éléments `DropdownMenu` n'ont pas d'icônes.

Vous pouvez changer l'icône du sélecteur de menu avec les propriétés `renderSwitcher` de `DropdownMenu`. Par défaut, le sélecteur du menu est un bouton avec l'icône d'ellipse (**⋯**).

GRAVITY_TRANSLATION_BLOCK_9_END

GRAVITY_TRANSLATION_BLOCK_10_END

## Propriétés

| Nom                       | Description                                                                                              |                        Type                        |    Défaut    |
| :------------------------- | :------------------------------------------------------------------------------------------------------- | :------------------------------------------------: | :----------: |
| `items`                    | Tableau d'éléments. Les tableaux imbriqués d'éléments représentent des groupes visuellement séparés. | `(DropdownMenuItem \| DropdownMenuItem[])[] \| []` |              |
| `data`                     | Une charge utile fournie aux actions appelées depuis le menu. (Cela peut être utile pour les menus contextuels.) |                       `any`                        |              |
| `icon`                     | Icône du `switcher` par défaut.                                                                          |                 `React.ReactNode`                  | Icône Ellipsis |
| `size`                     | Appliqué à la fois au `switcher` par défaut et au menu.                                                  |            `'s' \| 'm' \| 'l' \| 'xl'`             |     `'m'`     |
| `disabled`                 | Définir cette propriété sur `true` désactive le bouton `switcher` et empêche l'ouverture du menu.        |                     `boolean`                      |              |
| `renderSwitcher`           | Fonction de rendu pour le contrôle de bascule du menu.                                                   |                 `React.ReactNode`                  |              |
| `switcherWrapperClassName` | Valeur de la propriété `className` du composant parent du `switcher`.                                    |                      `string`                      |              |
| `defaultSwitcherProps`     | Propriétés `switcher` par défaut.                                                                        |                   `ButtonProps`                    |              |
| `defaultSwitcherClassName` | Valeur de la propriété `className` du `switcher` par défaut.                                             |                      `string`                      |              |
| `menuProps`                | Remplace les propriétés par défaut de la fenêtre contextuelle du menu déroulant.                         |                    `MenuProps`                     |              |
| `popupProps`               | Remplace les propriétés par défaut de la fenêtre contextuelle.                                            |                    `PopupProps`                    |              |
| `open`                     | Bascule la visibilité du menu déroulant.                                                                 |                     `boolean`                      |              |
| `onOpenToggle`             | Appelée lorsque le menu est ouvert ou fermé.                                                             |                    `() => void`                    |              |
| `onSwitcherClick`          | Appelée lorsque le `switcher` est cliqué.                                                               |       `React.MouseEventHandler<HTMLElement>`       |              |
| `hideOnScroll`             | Spécifie s'il faut masquer le menu lorsqu'un élément parent défile.                                      |                     `boolean`                      |    `true`    |
| `children`                 | Contenu personnalisé à l'intérieur de la fenêtre contextuelle du menu.                                   |                 `React.ReactNode`                  |              |

### DropdownMenuItem

Ce type décrit les éléments individuels d'un menu déroulant.
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This component renders a menu that can be triggered by a button or other element.
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenu.Trigger

This component is used to wrap the element that will trigger the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.Group

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.Sub

This component is used to create nested submenus.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.SubTrigger

This component is used to wrap the element that will trigger the submenu.
GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenu.SubContent

This component renders the content of the submenu.
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenu.Label

This component renders a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenu.Separator

This component renders a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenu.RadioItem

This component renders a radio item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_13_END

## Props

The following props are available for `DropdownMenu.Content`:

| Prop | Type | Default | Description |
|---|---|---|---|
| `side` | `"top"`, `"bottom"`, `"left"`, `"right"` | `"bottom"` | The side of the trigger element to which the dropdown menu will be aligned. |
| `align` | `"start"`, `"center"`, `"end"` | `"center"` | The alignment of the dropdown menu relative to the trigger element. |
| `sideOffset` | `number` | `0` | The offset in pixels from the side of the trigger element. |
| `alignOffset` | `number` | `0` | The offset in pixels from the alignment of the trigger element. |
| `arrowPadding` | `number` | `0` | The padding around the arrow. |
| `collisionBoundary` | `Element` \| `Element[]` \| `null` | `null` | The boundary elements that the dropdown menu should not overlap. |
| `collisionPadding` | `number` \| `object` | `0` | The padding around the collision boundary. |
| `sticky` | `"always"`, `"partial"`, `"none"` | `"partial"` | The sticky behavior of the dropdown menu. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the dropdown menu when it is detached from the trigger element. |
| `updatePositionStrategy` | `"absolute"`, `"fixed"` | `"absolute"` | The strategy used to update the position of the dropdown menu. |

The following props are available for `DropdownMenu.SubContent`:

| Prop | Type | Default | Description |
|---|---|---|---|
| `side` | `"top"`, `"bottom"`, `"left"`, `"right"` | `"right"` | The side of the trigger element to which the submenu will be aligned. |
| `align` | `"start"`, `"center"`, `"end"` | `"center"` | The alignment of the submenu relative to the trigger element. |
| `sideOffset` | `number` | `0` | The offset in pixels from the side of the trigger element. |
| `alignOffset` | `number` | `0` | The offset in pixels from the alignment of the trigger element. |
| `arrowPadding` | `number` | `0` | The padding around the arrow. |
| `collisionBoundary` | `Element` \| `Element[]` \| `null` | `null` | The boundary elements that the submenu should not overlap. |
| `collisionPadding` | `number` \| `object` | `0` | The padding around the collision boundary. |
| `sticky` | `"always"`, `"partial"`, `"none"` | `"partial"` | The sticky behavior of the submenu. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the submenu when it is detached from the trigger element. |
| `updatePositionStrategy` | `"absolute"`, `"fixed"` | `"absolute"` | The strategy used to update the position of the submenu. |

The following props are available for `DropdownMenu.ScrollArea`:

| Prop | Type | Default | Description |
|---|---|---|---|
| `type` | `"auto"`, `"always"`, `"never"` | `"auto"` | The type of scrollbar to display. |
| `scrollHideDelay` | `number` | `0` | The delay in milliseconds before hiding the scrollbar. |
| `asChild` | `boolean` | `false` | If `true`, the primitive will render a native element that contains the slot. |

## Examples

### Basic Dropdown Menu

```jsx
import { DropdownMenu } from "@/registry/ui/dropdown-menu"

function DropdownMenuDemo() {
  return (
    <DropdownMenu>
      <DropdownMenu.Trigger asChild>
        <button>Open menu</button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item>Profile</DropdownMenu.Item>
        <DropdownMenu.Item>Billing</DropdownMenu.Item>
        <DropdownMenu.Item>Settings</DropdownMenu.Item>
        <DropdownMenu.Item>Logout</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  )
}
```
GRAVITY_TRANSLATION_BLOCK_14_END
### Dropdown Menu with Submenu

```jsx
import { DropdownMenu } from "@/registry/ui/dropdown-menu"

function DropdownMenuSubmenuDemo() {
  return (
    <DropdownMenu>
      <DropdownMenu.Trigger asChild>
        <button>Open menu</button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item>Profile</DropdownMenu.Item>
        <DropdownMenu.Sub>
          <DropdownMenu.SubTrigger>More Tools</DropdownMenu.SubTrigger>
          <DropdownMenu.SubContent>
            <DropdownMenu.Item>Scan</DropdownMenu.Item>
            <DropdownMenu.Item>
              <DropdownMenu.Sub>
                <DropdownMenu.SubTrigger>More Tools</DropdownMenu.SubTrigger>
                <DropdownMenu.SubContent>
                  <DropdownMenu.Item>Scan</DropdownMenu.Item>
                  <DropdownMenu.Item>Extract</DropdownMenu.Item>
                  <DropdownMenu.Item>Analyze</DropdownMenu.Item>
                </DropdownMenu.SubContent>
              </DropdownMenu.Sub>
            </DropdownMenu.Item>
            <DropdownMenu.Item>Extract</DropdownMenu.Item>
            <DropdownMenu.Item>Analyze</DropdownMenu.Item>
          </DropdownMenu.SubContent>
        </DropdownMenu.Sub>
        <DropdownMenu.Item>
          Billing
        </DropdownMenu.Item>
        <DropdownMenu.Item>
          Settings
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  )
}
```
GRAVITY_TRANSLATION_BLOCK_15_END
### Dropdown Menu with Checkboxes

```jsx
import { DropdownMenu } from "@/registry/ui/dropdown-menu"

function DropdownMenuCheckboxesDemo() {
  return (
    <DropdownMenu>
      <DropdownMenu.Trigger asChild>
        <button>Open menu</button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Label>Appearance</DropdownMenu.Label>
        <DropdownMenu.Separator />
        <DropdownMenu.CheckboxItem checked>Dark Mode</DropdownMenu.CheckboxItem>
        <DropdownMenu.CheckboxItem>Font Size</DropdownMenu.CheckboxItem>
        <DropdownMenu.CheckboxItem>Compact Mode</DropdownMenu.CheckboxItem>
      </DropdownMenu.Content>
    </DropdownMenu>
  )
}
```
GRAVITY_TRANSLATION_BLOCK_16_END
### Dropdown Menu with Radio Buttons

```jsx
import { DropdownMenu } from "@/registry/ui/dropdown-menu"

function DropdownMenuRadioGroupDemo() {
  return (
    <DropdownMenu>
      <DropdownMenu.Trigger asChild>
        <button>Open menu</button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Label>Workout plan</DropdownMenu.Label>
        <DropdownMenu.Separator />
        <DropdownMenu.RadioItem value="1">On-site training</DropdownMenu.RadioItem>
        <DropdownMenu.RadioItem value="2">Off-site training</DropdownMenu.RadioItem>
        <DropdownMenu.RadioItem value="3">Virtual training</DropdownMenu.RadioItem>
      </DropdownMenu.Content>
    </DropdownMenu>
  )
}
```
GRAVITY_TRANSLATION_BLOCK_17_END
### Dropdown Menu with Scroll Area

```jsx
import { DropdownMenu } from "@/registry/ui/dropdown-menu"

function DropdownMenuScrollAreaDemo() {
  return (
    <DropdownMenu>
      <DropdownMenu.Trigger asChild>
        <button>Open menu</button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.ScrollArea className="h-[200px] w-[200px]">
          <DropdownMenu.Viewport>
            <DropdownMenu.Item>Item 1</DropdownMenu.Item>
            <DropdownMenu.Item>Item 2</DropdownMenu.Item>
            <DropdownMenu.Item>Item 3</DropdownMenu.Item>
            <DropdownMenu.Item>Item 4</DropdownMenu.Item>
            <DropdownMenu.Item>Item 5</DropdownMenu.Item>
            <DropdownMenu.Item>Item 6</DropdownMenu.Item>
            <DropdownMenu.Item>Item 7</DropdownMenu.Item>
            <DropdownMenu.Item>Item 8</DropdownMenu.Item>
            <DropdownMenu.Item>Item 9</DropdownMenu.Item>
            <DropdownMenu.Item>Item 10</DropdownMenu.Item>
          </DropdownMenu.Viewport>
        </DropdownMenu.ScrollArea>
      </DropdownMenu.Content>
    </DropdownMenu>
  )
}
```
GRAVITY_TRANSLATION_BLOCK_18_END

| Nom         | Description                                                                                                                               |                      Type                      | Défaut |
| :---------- | :---------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :-----: |
| `text`      | Contenu de l'élément de menu.                                                                                                             |               `React.ReactNode`                |         |
| `action`    | Gestionnaire de clic de l'élément de menu. Il reçoit les paramètres du composant parent de menu déroulant (à la fois `event` et `data`). | `(event: React.MouseEvent, data: any) => void` |         |
| `iconStart` | Icône de l'élément de menu avant le contenu de l'élément.                                                                                 |               `React.ReactNode`                |         |
| `iconEnd`   | Icône de l'élément de menu après le contenu de l'élément. Ignoré si l'élément a un sous-menu.                                             |               `React.ReactNode`                |         |
| `hidden`    | Détermine si l'élément est masqué.                                                                                                        |                   `boolean`                    |         |
| `disabled`  | Détermine si l'élément est désactivé.                                                                                                     |                   `boolean`                    |         |
| `href`      | L'élément de menu avec cette propriété devient un lien vers l'emplacement spécifié.                                                       |                    `string`                    |         |
| `target`    | Identique à l'attribut `target` de la balise `<a>`.                                                                                       |                    `string`                    |         |
| `rel`       | Identique à l'attribut `rel` de la balise `<a>`.                                                                                          |                    `string`                    |         |
| `extraProps`| Propriétés supplémentaires de l'élément de menu.                                                                                          |                    `object`                    |         |
| `title`     | Texte de l'infobulle.                                                                                                                     |                    `string`                    |         |
| `className` | Valeur de l'attribut HTML `class`.                                                                                                        |                    `string`                    |         |
| `items`     | Éléments du sous-menu.                                                                                                                    |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |         |
| `popupProps`| Propriétés de la fenêtre contextuelle du sous-menu.                                                                                       |                    `string`                    |         |
| `path`      | Chemin des index de la racine à l'élément actuel.                                                                                         |                   `number[]`                   |         |
| `closeMenu` | Rappel `closeMenu` personnalisé. Il peut être appelé au lieu de fermer le menu principal et utilisé pour fermer les sous-menus avant le menu principal. |                  `() => void`                  |         |

### SwitcherProps

| Nom        | Description                                                              |     Type     |
| :--------- | :----------------------------------------------------------------------- | :----------: |
| `onClick`  | Appelée lorsque le sélecteur est cliqué.                                 | `() => void` |
| `onKeyDown` | Appelée lorsque le sélecteur est focalisé et que la touche d'action est pressée. | `() => void` |