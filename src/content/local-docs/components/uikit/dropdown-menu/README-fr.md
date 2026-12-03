Le composant `DropdownMenu` offre le regroupement d'éléments, les sous-menus et un sélecteur personnalisable. Les éléments du menu déroulant sont configurés avec la propriété `items`. Par défaut, le sélecteur du menu est un bouton avec l'icône d'ellipse (**⋯**), qui peut être remplacé par la propriété `renderSwitcher`.

```tsx
import {DropdownMenu} from '@gravity-ui/uikit/legacy';
```

GRAVITY_TRANSLATION_BLOCK_1_END

GRAVITY_TRANSLATION_BLOCK_2_END

## Éléments groupés

Les éléments `DropdownMenu` peuvent être groupés et séparés visuellement des autres éléments du menu en introduisant des tableaux d'éléments de menu imbriqués dans le tableau `items`.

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

Pour configurer le sélecteur du menu, utilisez la propriété `renderSwitcher`. Il peut s'agir de n'importe quelle fonction retournant un composant React (ou n'importe quel `(props: SwitcherProps) => React.ReactNode` en termes TypeScript, voir [`SwitcherProps`](#switcherprops) ci-dessous). Par défaut, le sélecteur du menu est un bouton avec l'icône d'ellipse (**⋯**).

GRAVITY_TRANSLATION_BLOCK_7_END

GRAVITY_TRANSLATION_BLOCK_8_END

L'exemple ci-dessus est très simplifié pour démontrer l'idée du sélecteur de menu personnalisable. Dans une application réelle, il est généralement recommandé que le sélecteur de menu cliquable soit un composant accessible au clavier et aux autres technologies d'assistance, tel qu'un bouton.

## Icônes personnalisées

Vous pouvez ajouter des icônes personnalisées à un élément `DropdownMenu` en utilisant la propriété `iconStart` ou `iconEnd`. Par défaut, les éléments `DropdownMenu` n'ont pas d'icônes.

Vous pouvez changer l'icône du sélecteur de menu avec les propriétés `renderSwitcher` du `DropdownMenu`. Par défaut, le sélecteur de menu est un bouton avec l'icône d'ellipse (**⋯**).

GRAVITY_TRANSLATION_BLOCK_9_END

GRAVITY_TRANSLATION_BLOCK_10_END

## Propriétés

| Nom                       | Description                                                                                                |                        Type                        |    Défaut    |
| :------------------------- | :--------------------------------------------------------------------------------------------------------- | :------------------------------------------------: | :----------: |
| `items`                    | Tableau d'éléments. Les tableaux imbriqués d'éléments représentent des groupes visuellement séparés.      | `(DropdownMenuItem \| DropdownMenuItem[])[] \| []` |              |
| `data`                     | Une charge utile fournie aux actions appelées depuis le menu. (Cela peut être utile pour les menus contextuels.) |                       `any`                        |              |
| `icon`                     | Icône du `switcher` par défaut.                                                                            |                 `React.ReactNode`                  | Icône Ellipsis |
| `size`                     | Appliqué au `switcher` par défaut et au menu.                                                              |            `'s' \| 'm' \| 'l' \| 'xl'`             |     `'m'`     |
| `disabled`                 | Définir cette propriété sur `true` désactive le bouton `switcher` et empêche l'ouverture du menu.         |                     `boolean`                      |              |
| `renderSwitcher`           | Fonction de rendu pour le contrôle de bascule du menu.                                                     |                 `React.ReactNode`                  |              |
| `switcherWrapperClassName` | Valeur pour la propriété `className` du composant parent du `switcher`.                                    |                      `string`                      |              |
| `defaultSwitcherProps`     | Propriétés `switcher` par défaut.                                                                          |                   `ButtonProps`                    |              |
| `defaultSwitcherClassName` | Valeur pour la propriété `className` du `switcher` par défaut.                                             |                      `string`                      |              |
| `menuProps`                | Remplace les propriétés de la fenêtre contextuelle du menu déroulant par défaut.                          |                    `MenuProps`                     |              |
| `popupProps`               | Remplace les propriétés de la fenêtre contextuelle par défaut.                                            |                    `PopupProps`                    |              |
| `open`                     | Bascule la visibilité du menu déroulant.                                                                   |                     `boolean`                      |              |
| `onOpenToggle`             | Appelée lorsque le menu est ouvert ou fermé.                                                               |                    `() => void`                    |              |
| `onSwitcherClick`          | Appelée lorsque le `switcher` est cliqué.                                                                 |       `React.MouseEventHandler<HTMLElement>`       |              |
| `hideOnScroll`             | Spécifie s'il faut masquer le menu lorsqu'un élément parent est défilé.                                    |                     `boolean`                      |    `true`    |
| `children`                 | Contenu personnalisé à l'intérieur de la fenêtre contextuelle du menu.                                     |                 `React.ReactNode`                  |              |

### DropdownMenuItem

Ce type décrit les éléments individuels d'un menu déroulant.
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This component renders a menu that can be triggered by a button or other element.
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenu.Item

This component renders a single `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu.Separator

This component renders a separator between `DropdownMenuItem`s.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.Trigger

This component renders the element that triggers the `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.Content

This component renders the content of the `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.Label

This component renders a label for a group of `DropdownMenuItem`s.
GRAVITY_TRANSLATION_BLOCK_7_END
### Props

| Name | Description | Type | Default |
|---|---|---|---|
| `open` | Whether the dropdown menu is open. | `boolean` | `false` |
| `onOpenChange` | Callback fired when the open state changes. | `(open: boolean) => void` | `undefined` |
| `modal` | Whether the dropdown menu should be modal. | `boolean` | `false` |
| `dir` | The direction of the dropdown menu. | `'ltr' | 'rtl'` | `undefined` |
| `defaultOpen` | The initial open state of the dropdown menu. | `boolean` | `undefined` |
| `onCloseAutoFocus` | Callback fired when the dropdown menu is closed and focus should be trapped. | `(event: Event) => void` | `undefined` |
| `onOpenAutoFocus` | Callback fired when the dropdown menu is opened and focus should be trapped. | `(event: Event) => void` | `undefined` |
| `onPointerDownOutside` | Callback fired when a pointer event is triggered outside the dropdown menu. | `(event: Event) => void` | `undefined` |
| `onEscapeKeyDown` | Callback fired when the escape key is pressed. | `(event: Event) => void` | `undefined` |
| `id` | The id of the dropdown menu. | `string` | `undefined` |
| `children` | The content of the dropdown menu. | `React.ReactNode` | `undefined` |

GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenuItem Props

| Name | Description | Type | Default |
|---|---|---|---|
| `disabled` | Whether the dropdown menu item is disabled. | `boolean` | `false` |
| `onSelect` | Callback fired when the dropdown menu item is selected. | `(event: Event) => void` | `undefined` |
| `asChild` | When `true`, and it's the only child, the component will render the children directly instead of wrapping them. | `boolean` | `false` |
| `children` | The content of the dropdown menu item. | `React.ReactNode` | `undefined` |

GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenu.Item Props

This component inherits all the props from `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenu.Separator Props

This component does not accept any props.
GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenu.Trigger Props

This component inherits all the props from `Button`.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenu.Content Props

| Name | Description | Type | Default |
|---|---|---|---|
| `side` | The side of the trigger to orient the content against. | `'top' | 'right' | 'bottom' | 'left'` | `'bottom'` |
| `sideOffset` | The offset along the side of the trigger. | `number` | `0` |
| `align` | The alignment of the content against the trigger. | `'start' | 'center' | 'end'` | `'center'` |
| `alignOffset` | The offset along the alignment of the trigger. | `number` | `0` |
| `avoidCollisions` | Whether to avoid collisions with the viewport edges. | `boolean` | `true` |
| `collisionBoundary` | The element to use as the collision boundary. | `Element` | `undefined` |
| `collisionPadding` | The padding to use when calculating collisions. | `number` | `0` |
| `arrowOffset` | The offset of the arrow from the edges of the content. | `number` | `0` |
| `sticky` | Whether the content should be sticky to the trigger. | `'always' | 'partial'` | `'partial'` |
| `hideWhenDetached` | Whether to hide the content when it is detached from the trigger. | `boolean` | `false` |
| `asChild` | When `true`, and it's the only child, the component will render the children directly instead of wrapping them. | `boolean` | `false` |
| `children` | The content of the dropdown menu. | `React.ReactNode` | `undefined` |

GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenu.Label Props

| Name | Description | Type | Default |
|---|---|---|---|
| `asChild` | When `true`, and it's the only child, the component will render the children directly instead of wrapping them. | `boolean` | `false` |
| `children` | The content of the dropdown menu label. | `React.ReactNode` | `undefined` |

GRAVITY_TRANSLATION_BLOCK_14_END
### Examples

#### Basic

```jsx
import { DropdownMenu, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuContent } from '@radix-ui/react-dropdown-menu';

function MyDropdownMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>Open</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>New Tab</DropdownMenuItem>
        <DropdownMenuItem>New Window</DropdownMenuItem>
        <DropdownMenuItem disabled>New Incognito Window</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_15_END
#### With Separators and Labels

```jsx
import { DropdownMenu, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuSeparator, DropdownMenuLabel } from '@radix-ui/react-dropdown-menu';

function MyDropdownMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>Open</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuItem>Profile</DropdownMenuItem>
        <DropdownMenuItem>Billing</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Settings</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Log out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_16_END
#### Controlled

```jsx
import { DropdownMenu, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuContent } from '@radix-ui/react-dropdown-menu';
import * as React from 'react';

function MyDropdownMenu() {
  const [open, setOpen] = React.useState(false);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger>Open</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onSelect={() => console.log('Selected New Tab')}>New Tab</DropdownMenuItem>
        <DropdownMenuItem onSelect={() => console.log('Selected New Window')}>New Window</DropdownMenuItem>
        <DropdownMenuItem disabled>New Incognito Window</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_17_END
#### Modal

```jsx
import { DropdownMenu, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuContent } from '@radix-ui/react-dropdown-menu';

function MyDropdownMenu() {
  return (
    <DropdownMenu modal>
      <DropdownMenuTrigger>Open Modal</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>New Tab</DropdownMenuItem>
        <DropdownMenuItem>New Window</DropdownMenuItem>
        <DropdownMenuItem disabled>New Incognito Window</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_18_END
#### Direction

```jsx
import { DropdownMenu, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuContent } from '@radix-ui/react-dropdown-menu';

function MyDropdownMenu() {
  return (
    <DropdownMenu dir="rtl">
      <DropdownMenuTrigger>Open</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>New Tab</DropdownMenuItem>
        <DropdownMenuItem>New Window</DropdownMenuItem>
        <DropdownMenuItem disabled>New Incognito Window</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_19_END
#### As Child

```jsx
import { DropdownMenu, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuContent } from '@radix-ui/react-dropdown-menu';

function MyDropdownMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button style={{ all: 'unset' }}>Trigger</button>
      </DropdownMenuTrigger>
      <DropdownMenuContent asChild>
        <div style={{ border: '1px solid black', padding: '10px' }}>
          <DropdownMenuItem>Item 1</DropdownMenuItem>
          <DropdownMenuItem>Item 2</DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_20_END
### Accessibility

The `DropdownMenu` component has been designed with accessibility in mind. It follows the WAI-ARIA practices for dropdown menus, ensuring that it is usable with screen readers and other assistive technologies.

*   **Keyboard Navigation:** Users can navigate and interact with the dropdown menu using their keyboard. This includes opening and closing the menu, selecting items, and navigating between items.
*   **Focus Management:** The component manages focus appropriately, ensuring that focus is moved to the menu when it opens and returned to the trigger or a sensible location when it closes.
*   **ARIA Attributes:** Appropriate ARIA attributes are used to convey the state and purpose of the dropdown menu to assistive technologies.

GRAVITY_TRANSLATION_BLOCK_21_END
### Styling

The `DropdownMenu` component can be styled using standard CSS. You can target the different parts of the component using their class names or by using the `asChild` prop to apply styles directly to the underlying elements.

Here are some common styling examples:

#### Styling the Trigger

```css
.DropdownMenuTrigger {
  /* Your styles here */
  background-color: blue;
  color: white;
  padding: 10px;
  border-radius: 5px;
}
```

#### Styling the Content

```css
.DropdownMenuContent {
  /* Your styles here */
  background-color: white;
  border: 1px solid gray;
  border-radius: 5px;
  padding: 5px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}
```

#### Styling Menu Items

```css
.DropdownMenuItem {
  /* Your styles here */
  padding: 8px 12px;
  cursor: pointer;
  border-radius: 4px;
}

.DropdownMenuItem:hover {
  background-color: lightgray;
}

.DropdownMenuItem[data-disabled] {
  color: gray;
  cursor: not-allowed;
}
```

#### Styling Separators

```css
.DropdownMenuSeparator {
  /* Your styles here */
  height: 1px;
  background-color: lightgray;
  margin: 5px 0;
}
```

#### Styling Labels

```css
.DropdownMenuLabel {
  /* Your styles here */
  font-weight: bold;
  padding: 8px 12px;
  color: #555;
}
```

GRAVITY_TRANSLATION_BLOCK_22_END
### API Reference

The `DropdownMenu` component exports the following components:

*   `DropdownMenu`
*   `DropdownMenu.Trigger`
*   `DropdownMenu.Content`
*   `DropdownMenu.Item`
*   `DropdownMenu.Separator`
*   `DropdownMenu.Label`

Please refer to the "Props" and "DropdownMenuItem Props" sections above for detailed information on the available props for each component.

GRAVITY_TRANSLATION_BLOCK_23_END

| Nom         | Description                                                                                                                                 |                      Type                      | Défaut |
| :---------- | :------------------------------------------------------------------------------------------------------------------------------------------ | :--------------------------------------------: | :-----: |
| `text`      | Contenu de l'élément de menu.                                                                                                               |               `React.ReactNode`                |         |
| `action`    | Gestionnaire de clic de l'élément de menu. Il reçoit les paramètres du composant de menu déroulant parent (à la fois `event` et `data`).      | `(event: React.MouseEvent, data: any) => void` |         |
| `iconStart` | Icône de l'élément de menu avant le contenu de l'élément.                                                                                   |               `React.ReactNode`                |         |
| `iconEnd`   | Icône de l'élément de menu après le contenu de l'élément. Ignoré si l'élément a un sous-menu.                                                |               `React.ReactNode`                |         |
| `hidden`    | Détermine si l'élément est masqué.                                                                                                          |                   `boolean`                    |         |
| `disabled`  | Détermine si l'élément est désactivé.                                                                                                       |                   `boolean`                    |         |
| `href`      | L'élément de menu avec cette propriété devient un lien vers l'emplacement spécifié.                                                         |                    `string`                    |         |
| `target`    | Identique à l'attribut `target` de la balise `<a>`.                                                                                         |                    `string`                    |         |
| `rel`       | Identique à l'attribut `rel` de la balise `<a>`.                                                                                            |                    `string`                    |         |
| `extraProps`| Propriétés supplémentaires de l'élément de menu.                                                                                            |                    `object`                    |         |
| `title`     | Texte de l'infobulle.                                                                                                                       |                    `string`                    |         |
| `className` | Valeur de l'attribut HTML `class`.                                                                                                          |                    `string`                    |         |
| `items`     | Éléments du sous-menu.                                                                                                                      |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |         |
| `popupProps`| Propriétés de la fenêtre contextuelle du sous-menu.                                                                                         |                    `string`                    |         |
| `path`      | Chemin des index de la racine à l'élément actuel.                                                                                           |                   `number[]`                   |         |
| `closeMenu` | Rappel `closeMenu` personnalisé. Il peut être appelé au lieu de fermer le menu principal et utilisé pour fermer les sous-menus avant le menu principal. |                  `() => void`                  |         |

### SwitcherProps

| Nom        | Description                                                              |     Type     |
| :--------- | :----------------------------------------------------------------------- | :----------: |
| `onClick`  | Appelée lorsque le sélecteur est cliqué.                                 | `() => void` |
| `onKeyDown` | Appelée lorsque le sélecteur est focalisé et que la touche d'action est pressée. | `() => void` |