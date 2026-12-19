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

Pour configurer le sélecteur du menu, utilisez la propriété `renderSwitcher`. Il peut s'agir de n'importe quelle fonction qui renvoie un composant React (ou n'importe quel `(props: SwitcherProps) => React.ReactNode` en termes TypeScript, voir [`SwitcherProps`](#switcherprops) ci-dessous). Par défaut, le sélecteur du menu est un bouton avec l'icône d'ellipse (**⋯**).

GRAVITY_TRANSLATION_BLOCK_7_END

GRAVITY_TRANSLATION_BLOCK_8_END

L'exemple ci-dessus est très simplifié pour démontrer l'idée d'un sélecteur de menu personnalisable. Dans une application réelle, il est généralement recommandé que le sélecteur de menu cliquable soit un composant accessible au clavier et aux autres technologies d'assistance, tel qu'un bouton.

## Icônes personnalisées

Vous pouvez ajouter des icônes personnalisées à un élément `DropdownMenu` en utilisant la propriété `iconStart` ou `iconEnd`. Par défaut, les éléments `DropdownMenu` n'ont pas d'icônes.

Vous pouvez changer l'icône du sélecteur de menu avec les propriétés `renderSwitcher` de `DropdownMenu`. Par défaut, le sélecteur de menu est un bouton avec l'icône d'ellipse (**⋯**).

GRAVITY_TRANSLATION_BLOCK_9_END

GRAVITY_TRANSLATION_BLOCK_10_END

## Propriétés

| Nom                       | Description                                                                                                |                        Type                        |    Défaut    |
| :------------------------- | :--------------------------------------------------------------------------------------------------------- | :------------------------------------------------: | :----------: |
| `items`                    | Tableau d'éléments. Les tableaux imbriqués d'éléments représentent des groupes visuellement séparés.       | `(DropdownMenuItem \| DropdownMenuItem[])[] \| []` |              |
| `data`                     | Une charge utile fournie aux actions appelées depuis le menu. (Cela peut être utile pour les menus contextuels.) |                       `any`                        |              |
| `icon`                     | Icône du `switcher` par défaut.                                                                            |                 `React.ReactNode`                  | Icône Ellipsis |
| `size`                     | Appliqué à la fois au `switcher` par défaut et au menu.                                                    |            `'s' \| 'm' \| 'l' \| 'xl'`             |     `'m'`     |
| `disabled`                 | Définir cette propriété sur `true` désactive le bouton `switcher` et empêche l'ouverture du menu.          |                     `boolean`                      |              |
| `renderSwitcher`           | Fonction de rendu pour le contrôle de bascule du menu.                                                     |                 `React.ReactNode`                  |              |
| `switcherWrapperClassName` | Valeur de la propriété `className` du composant parent du `switcher`.                                      |                      `string`                      |              |
| `defaultSwitcherProps`     | Propriétés `switcher` par défaut.                                                                          |                   `ButtonProps`                    |              |
| `defaultSwitcherClassName` | Valeur de la propriété `className` du `switcher` par défaut.                                               |                      `string`                      |              |
| `menuProps`                | Remplace les propriétés de popup du menu déroulant par défaut.                                              |                    `MenuProps`                     |              |
| `popupProps`               | Remplace les propriétés de popup par défaut.                                                              |                    `PopupProps`                    |              |
| `open`                     | Bascule la visibilité du menu déroulant.                                                                   |                     `boolean`                      |              |
| `onOpenToggle`             | Appelée lorsque le menu est ouvert ou fermé.                                                               |                    `() => void`                    |              |
| `onSwitcherClick`          | Appelée lorsque le `switcher` est cliqué.                                                                 |       `React.MouseEventHandler<HTMLElement>`       |              |
| `hideOnScroll`             | Spécifie s'il faut masquer le menu lorsqu'un élément parent défile.                                         |                     `boolean`                      |    `true`    |
| `children`                 | Contenu personnalisé à l'intérieur de la popup du menu.                                                    |                 `React.ReactNode`                  |              |

### DropdownMenuItem

Ce type décrit les éléments individuels d'un menu déroulant.
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This component renders a menu that can be triggered by a button or other element.
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenu.Item

This component renders a single item within a `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu.Separator

This component renders a separator line within a `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.Label

This component renders a label within a `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.Group

This component renders a group of items within a `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item within a `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenu.RadioItem

This component renders a radio button item within a `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenu.Sub

This component renders a submenu within a `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu within a `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenu.SubContent

This component renders the content of a submenu within a `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenu.Portal

This component renders the `DropdownMenu` content in a portal.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenu.Trigger

This component renders the trigger for a `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenu.Content

This component renders the content of a `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenu.Root

This component is the root of the `DropdownMenu` component. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_15_END
### Props

Props for the `DropdownMenu` component.

| Name | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | `undefined` | Whether the dropdown menu is open. |
| `onOpenChange` | `(open: boolean) => void` | `undefined` | Callback fired when the open state changes. |
| `modal` | `boolean` | `false` | Whether the dropdown menu should be modal. |
GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenuItem Props

Props for the `DropdownMenuItem` component.

| Name | Type | Default | Description |
|---|---|---|---|
| `disabled` | `boolean` | `false` | Whether the menu item is disabled. |
| `onSelect` | `(event: Event) => void` | `undefined` | Callback fired when the menu item is selected. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be removed and replaced by the `DropdownMenuItem`'s child. |
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenu.Separator Props

Props for the `DropdownMenu.Separator` component.

| Name | Type | Default | Description |
|---|---|---|---|
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be removed and replaced by the `DropdownMenu.Separator`'s child. |
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenu.Label Props

Props for the `DropdownMenu.Label` component.

| Name | Type | Default | Description |
|---|---|---|---|
| `inset` | `boolean` | `false` | If `true`, the label will be indented. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be removed and replaced by the `DropdownMenu.Label`'s child. |
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenu.Group Props

Props for the `DropdownMenu.Group` component.

| Name | Type | Default | Description |
|---|---|---|---|
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be removed and replaced by the `DropdownMenu.Group`'s child. |
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenu.CheckboxItem Props

Props for the `DropdownMenu.CheckboxItem` component.

| Name | Type | Default | Description |
|---|---|---|---|
| `checked` | `boolean` | `undefined` | Whether the checkbox is checked. |
| `onCheckedChange` | `(checked: boolean) => void` | `undefined` | Callback fired when the checked state changes. |
| `disabled` | `boolean` | `false` | Whether the checkbox item is disabled. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be removed and replaced by the `DropdownMenu.CheckboxItem`'s child. |
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenu.RadioItem Props

Props for the `DropdownMenu.RadioItem` component.

| Name | Type | Default | Description |
|---|---|---|---|
| `checked` | `boolean` | `undefined` | Whether the radio button is checked. |
| `onCheckedChange` | `(checked: boolean) => void` | `undefined` | Callback fired when the checked state changes. |
| `disabled` | `boolean` | `false` | Whether the radio button item is disabled. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be removed and replaced by the `DropdownMenu.RadioItem`'s child. |
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenu.Sub Props

Props for the `DropdownMenu.Sub` component.

| Name | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | `undefined` | Whether the submenu is open. |
| `onOpenChange` | `(open: boolean) => void` | `undefined` | Callback fired when the open state changes. |
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenu.SubTrigger Props

Props for the `DropdownMenu.SubTrigger` component.

| Name | Type | Default | Description |
|---|---|---|---|
| `disabled` | `boolean` | `false` | Whether the submenu trigger is disabled. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be removed and replaced by the `DropdownMenu.SubTrigger`'s child. |
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenu.SubContent Props

Props for the `DropdownMenu.SubContent` component.

| Name | Type | Default | Description |
|---|---|---|---|
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be removed and replaced by the `DropdownMenu.SubContent`'s child. |
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenu.Portal Props

Props for the `DropdownMenu.Portal` component.

| Name | Type | Default | Description |
|---|---|---|---|
| `container` | `HTMLElement` | `document.body` | The DOM element to portal the dropdown menu content into. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be removed and replaced by the `DropdownMenu.Portal`'s child. |
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenu.Trigger Props

Props for the `DropdownMenu.Trigger` component.

| Name | Type | Default | Description |
|---|---|---|---|
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be removed and replaced by the `DropdownMenu.Trigger`'s child. |
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenu.Content Props

Props for the `DropdownMenu.Content` component.

| Name | Type | Default | Description |
|---|---|---|---|
| `side` | `'top' | 'right' | 'bottom' | 'left'` | `bottom` | The side of the trigger to align the dropdown menu content with. |
| `align` | `'start' | 'center' | 'end'` | `start` | The alignment of the dropdown menu content with the trigger. |
| `sideOffset` | `number` | `0` | The offset of the dropdown menu content from the trigger. |
| `alignOffset` | `number` | `0` | The offset of the dropdown menu content from the alignment. |
| `avoidCollisions` | `boolean` | `true` | Whether to avoid collisions with the viewport edges. |
| `collisionBoundary` | `HTMLElement` | `undefined` | The boundary element to use for collision detection. |
| `collisionPadding` | `number` | `0` | The padding to use for collision detection. |
| `arrowOffset` | `number` | `0` | The offset of the arrow from the edge of the dropdown menu content. |
| `sticky` | `'always' | 'partial' | 'none'` | `partial` | The sticky behavior of the dropdown menu content. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be removed and replaced by the `DropdownMenu.Content`'s child. |
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenu.Root Props

Props for the `DropdownMenu.Root` component.

| Name | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | `undefined` | Whether the dropdown menu is open. |
| `onOpenChange` | `(open: boolean) => void` | `undefined` | Callback fired when the open state changes. |
| `modal` | `boolean` | `false` | Whether the dropdown menu should be modal. |
| `dir` | `'ltr' | 'rtl'` | `undefined` | The text direction of the dropdown menu. |
| `defaultOpen` | `boolean` | `undefined` | The initial open state of the dropdown menu. |
GRAVITY_TRANSLATION_BLOCK_29_END
### Examples

#### Basic DropdownMenu

```jsx
import { DropdownMenu } from "@radix-ui/themes";

function App() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        <Button>Open Menu</Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item>Item 1</DropdownMenu.Item>
        <DropdownMenu.Item>Item 2</DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item disabled>Disabled Item</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_30_END
#### DropdownMenu with Submenu

```jsx
import { DropdownMenu } from "@radix-ui/themes";

function App() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        <Button>Open Menu</Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item>Item 1</DropdownMenu.Item>
        <DropdownMenu.Sub>
          <DropdownMenu.SubTrigger>Submenu</DropdownMenu.SubTrigger>
          <DropdownMenu.SubContent>
            <DropdownMenu.Item>Sub Item 1</DropdownMenu.Item>
            <DropdownMenu.Item>Sub Item 2</DropdownMenu.Item>
          </DropdownMenu.SubContent>
        </DropdownMenu.Sub>
        <DropdownMenu.Item>Item 2</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_31_END
#### DropdownMenu with Checkbox Items

```jsx
import { DropdownMenu } from "@radix-ui/themes";
import { useState } from "react";

function App() {
  const [checked, setChecked] = useState(false);

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        <Button>Open Menu</Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.CheckboxItem
          checked={checked}
          onCheckedChange={setChecked}
        >
          Option 1
        </DropdownMenu.CheckboxItem>
        <DropdownMenu.CheckboxItem>Option 2</DropdownMenu.CheckboxItem>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_32_END
#### DropdownMenu with Radio Items

```jsx
import { DropdownMenu } from "@radix-ui/themes";
import { useState } from "react";

function App() {
  const [value, setValue] = useState("1");

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        <Button>Open Menu</Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.RadioItem value="1" checked={value === "1"} onCheckedChange={() => setValue("1")}>
          Option 1
        </DropdownMenu.RadioItem>
        <DropdownMenu.RadioItem value="2" checked={value === "2"} onCheckedChange={() => setValue("2")}>
          Option 2
        </DropdownMenu.RadioItem>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_33_END
#### DropdownMenu with Groups and Labels

```jsx
import { DropdownMenu } from "@radix-ui/themes";

function App() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        <Button>Open Menu</Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Group>
          <DropdownMenu.Label>Fruits</DropdownMenu.Label>
          <DropdownMenu.Item>Apple</DropdownMenu.Item>
          <DropdownMenu.Item>Banana</DropdownMenu.Item>
        </DropdownMenu.Group>
        <DropdownMenu.Separator />
        <DropdownMenu.Group>
          <DropdownMenu.Label inset>Vegetables</DropdownMenu.Label>
          <DropdownMenu.Item>Carrot</DropdownMenu.Item>
          <DropdownMenu.Item>Broccoli</DropdownMenu.Item>
        </DropdownMenu.Group>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_34_END
#### DropdownMenu with Portal

```jsx
import { DropdownMenu } from "@radix-ui/themes";

function App() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        <Button>Open Menu</Button>
      </DropdownMenu.Trigger>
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
GRAVITY_TRANSLATION_BLOCK_35_END
#### DropdownMenu with custom trigger

```jsx
import { DropdownMenu, IconButton } from "@radix-ui/themes";
import { DotsVerticalIcon } from "@radix-ui/icons";

function App() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        <IconButton variant="ghost" aria-label="Open menu">
          <DotsVerticalIcon />
        </IconButton>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item>Share</DropdownMenu.Item>
        <DropdownMenu.Item>Delete</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_36_END
#### DropdownMenu with custom content

```jsx
import { DropdownMenu, Box, Text, Flex } from "@radix-ui/themes";

function App() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        <Button>Open Menu</Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <Box px="2" py="2">
          <Text size="2" color="gray">
            This is custom content inside the dropdown menu.
          </Text>
          <Flex gap="2" mt="2">
            <Button size="1">Action 1</Button>
            <Button size="1" variant="soft">
              Action 2
            </Button>
          </Flex>
        </Box>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_37_END
#### DropdownMenu with `asChild`

```jsx
import { DropdownMenu, Button } from "@radix-ui/themes";

function App() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <Button>Open Menu</Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content asChild>
        <Box>
          <DropdownMenu.Item>Item 1</DropdownMenu.Item>
          <DropdownMenu.Item>Item 2</DropdownMenu.Item>
        </Box>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_38_END
### Accessibility

The `DropdownMenu` component has been designed with accessibility in mind. It follows the WAI-ARIA practices for dropdown menus, ensuring that it is usable with screen readers and other assistive technologies.

- **Keyboard Navigation:** Users can navigate and interact with the dropdown menu using their keyboard. This includes opening and closing the menu, navigating between items, and selecting items.
- **Focus Management:** Focus is managed appropriately to ensure a smooth user experience. When the menu opens, focus is moved to the first item. When the menu closes, focus is returned to the trigger element.
- **ARIA Attributes:** Appropriate ARIA attributes are used to provide semantic information to assistive technologies.

For more information on WAI-ARIA practices, please refer to the [WAI-ARIA Authoring Practices 1.2](https://www.w3.org/TR/wai-aria-practices-1.2/#menu).
GRAVITY_TRANSLATION_BLOCK_39_END
### Styling

The `DropdownMenu` component can be styled using standard CSS. You can target the different parts of the component using their class names.

For example, to style the dropdown menu content:

```css
.radix-themes-dropdown-menu-content {
  /* Your styles here */
}
```

You can also use the `asChild` prop to replace the default DOM element with your own custom element and style it accordingly.
GRAVITY_TRANSLATION_BLOCK_40_END
### Caveats

- The `DropdownMenu` component relies on a JavaScript implementation to manage its state and behavior. Ensure that JavaScript is enabled in the user's browser.
- When using the `modal` prop, be aware that it will prevent interaction with elements outside the dropdown menu.
- The `collisionBoundary` and `collisionPadding` props can be used to fine-tune the collision detection behavior, but they may require experimentation to achieve the desired results in complex layouts.
GRAVITY_TRANSLATION_BLOCK_41_END

| Nom         | Description                                                                                                                                                            |                      Type                      | Défaut |
| :---------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :-----: |
| `text`      | Contenu de l'élément de menu.                                                                                                                                          |               `React.ReactNode`                |         |
| `action`    | Gestionnaire de clic pour l'élément de menu. Il reçoit les paramètres du composant parent du menu déroulant (à la fois `event` et `data`).                               | `(event: React.MouseEvent, data: any) => void` |         |
| `iconStart` | Icône de l'élément de menu avant le contenu de l'élément.                                                                                                              |               `React.ReactNode`                |         |
| `iconEnd`   | Icône de l'élément de menu après le contenu de l'élément. Ignoré si l'élément a un sous-menu.                                                                          |               `React.ReactNode`                |         |
| `hidden`    | Détermine si l'élément est masqué.                                                                                                                                     |                   `boolean`                    |         |
| `disabled`  | Détermine si l'élément est désactivé.                                                                                                                                  |                   `boolean`                    |         |
| `href`      | L'élément de menu avec cette propriété devient un lien vers l'emplacement spécifié.                                                                                    |                    `string`                    |         |
| `target`    | Identique à l'attribut `target` de la balise `<a>`.                                                                                                                    |                    `string`                    |         |
| `rel`       | Identique à l'attribut `rel` de la balise `<a>`.                                                                                                                       |                    `string`                    |         |
| `extraProps`| Propriétés supplémentaires de l'élément de menu.                                                                                                                       |                    `object`                    |         |
| `title`     | Texte de l'infobulle.                                                                                                                                                  |                    `string`                    |         |
| `className` | Valeur de l'attribut HTML `class`.                                                                                                                                     |                    `string`                    |         |
| `items`     | Éléments du sous-menu.                                                                                                                                                 |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |         |
| `popupProps`| Propriétés de la fenêtre contextuelle du sous-menu.                                                                                                                    |                    `string`                    |         |
| `path`      | Chemin des index de la racine à l'élément actuel.                                                                                                                      |                   `number[]`                   |         |
| `closeMenu` | Rappel personnalisé `closeMenu`. Il peut être appelé au lieu de fermer le menu principal et utilisé pour fermer les sous-menus avant le menu principal.                 |                  `() => void`                  |         |

### SwitcherProps

| Nom        | Description                                                              |     Type     |
| :--------- | :----------------------------------------------------------------------- | :----------: |
| `onClick`  | Appelée lorsque le sélecteur est cliqué.                                 | `() => void` |
| `onKeyDown` | Appelée lorsque le sélecteur est focalisé et que la touche d'action est pressée. | `() => void` |