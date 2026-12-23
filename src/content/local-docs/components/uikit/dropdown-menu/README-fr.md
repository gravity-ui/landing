Le composant `DropdownMenu` permet de regrouper des éléments, d'utiliser des sous-menus et un sélecteur personnalisable. Les éléments du menu déroulant sont configurés avec la propriété `items`. Par défaut, le sélecteur du menu est un bouton avec l'icône d'ellipse (**⋯**), qui peut être remplacé par la propriété `renderSwitcher`.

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

- `.g-dropdown-menu-legacy__menu-item_with-submenu` : Pour les éléments comportant plus d'un élément imbriqué.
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

| Nom                       | Description                                                                                                    |                        Type                        |    Défaut    |
| :------------------------- | :------------------------------------------------------------------------------------------------------------- | :------------------------------------------------: | :----------: |
| `items`                    | Tableau d'éléments. Les tableaux imbriqués d'éléments représentent des groupes visuellement séparés.           | `(DropdownMenuItem \| DropdownMenuItem[])[] \| []` |              |
| `data`                     | Une charge utile fournie aux actions appelées depuis le menu. (Cela peut être utile pour les menus contextuels.) |                       `any`                        |              |
| `icon`                     | Icône du `switcher` par défaut.                                                                                |                 `React.ReactNode`                  | Icône Ellipsis |
| `size`                     | Appliqué au `switcher` par défaut et au menu.                                                                  |            `'s' \| 'm' \| 'l' \| 'xl'`             |     `'m'`     |
| `disabled`                 | Définir cette propriété sur `true` désactive le bouton `switcher` et empêche l'ouverture du menu.              |                     `boolean`                      |              |
| `renderSwitcher`           | Fonction de rendu pour le contrôle de bascule du menu.                                                         |                 `React.ReactNode`                  |              |
| `switcherWrapperClassName` | Valeur pour la propriété `className` du composant parent du `switcher`.                                        |                      `string`                      |              |
| `defaultSwitcherProps`     | Propriétés par défaut du `switcher`.                                                                           |                   `ButtonProps`                    |              |
| `defaultSwitcherClassName` | Valeur pour la propriété `className` du `switcher` par défaut.                                                 |                      `string`                      |              |
| `menuProps`                | Remplace les propriétés par défaut de la fenêtre contextuelle du menu déroulant.                                |                    `MenuProps`                     |              |
| `popupProps`               | Remplace les propriétés par défaut de la fenêtre contextuelle.                                                  |                    `PopupProps`                    |              |
| `open`                     | Bascule la visibilité du menu déroulant.                                                                       |                     `boolean`                      |              |
| `onOpenToggle`             | Appelée lorsque le menu est ouvert ou fermé.                                                                   |                    `() => void`                    |              |
| `onSwitcherClick`          | Appelée lorsque le `switcher` est cliqué.                                                                     |       `React.MouseEventHandler<HTMLElement>`       |              |
| `hideOnScroll`             | Spécifie s'il faut masquer le menu lorsqu'un élément parent défile.                                             |                     `boolean`                      |    `true`    |
| `children`                 | Contenu personnalisé à l'intérieur de la fenêtre contextuelle du menu.                                         |                 `React.ReactNode`                  |              |

### DropdownMenuItem

Ce type décrit les éléments individuels d'un menu déroulant.
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This component renders a menu that can be triggered by a button or other element.
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenu.Trigger

This component is a wrapper for the element that triggers the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu.Content

This component is the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.Group

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.Sub

This component is used to create nested submenus.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.SubTrigger

This component is the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenu.SubContent

This component is the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenu.Label

This component is a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenu.Separator

This component is a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenu.CheckboxItem

This component is a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenu.RadioItem

This component is a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenu.ScrollArea

This component is a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenu.Root

This component is the root of the dropdown menu. It should wrap all other DropdownMenu components.
GRAVITY_TRANSLATION_BLOCK_14_END
### Props

| Name | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | `undefined` | Whether the dropdown menu is open. |
| `onOpenChange` | `(open: boolean) => void` | `undefined` | Callback fired when the open state changes. |
| `dir` | `'ltr' | 'rtl'` | `undefined` | The text direction of the dropdown menu. |
| `modal` | `boolean` | `false` | Whether the dropdown menu should be modal. |
GRAVITY_TRANSLATION_BLOCK_15_END
### DropdownMenu.Root Props

| Name | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | `undefined` | Whether the dropdown menu is open. |
| `onOpenChange` | `(open: boolean) => void` | `undefined` | Callback fired when the open state changes. |
| `dir` | `'ltr' | 'rtl'` | `undefined` | The text direction of the dropdown menu. |
| `modal` | `boolean` | `false` | Whether the dropdown menu should be modal. |
GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenu.Trigger Props

| Name | Type | Default | Description |
|---|---|---|---|
| `disabled` | `boolean` | `false` | Whether the trigger is disabled. |
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenu.Content Props

| Name | Type | Default | Description |
|---|---|---|---|
| `side` | `'top' | 'right' | 'bottom' | 'left'` | `'bottom'` | The side of the trigger to which the content should be aligned. |
| `sideOffset` | `number` | `0` | The offset from the trigger to the content. |
| `align` | `'start' | 'center' | 'end'` | `'center'` | The alignment of the content relative to the trigger. |
| `alignOffset` | `number` | `0` | The offset of the alignment. |
| `avoidCollisions` | `boolean` | `true` | Whether to avoid collisions with the viewport edges. |
| `collisionBoundary` | `Element | null` | `undefined` | The boundary element for collision detection. |
| `collisionPadding` | `number` | `0` | The padding to use for collision detection. |
| `arrowOffset` | `number` | `0` | The offset of the arrow. |
| `sticky` | `'normal' | 'always'` | `'normal'` | Whether the content should be sticky. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the content when detached from the trigger. |
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenu.Group Props

| Name | Type | Default | Description |
|---|---|---|---|
| `disabled` | `boolean` | `false` | Whether the group is disabled. |
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenu.Sub Props

| Name | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | `undefined` | Whether the submenu is open. |
| `onOpenChange` | `(open: boolean) => void` | `undefined` | Callback fired when the open state changes. |
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenu.SubTrigger Props

| Name | Type | Default | Description |
|---|---|---|---|
| `disabled` | `boolean` | `false` | Whether the submenu trigger is disabled. |
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenu.SubContent Props

| Name | Type | Default | Description |
|---|---|---|---|
| `side` | `'top' | 'right' | 'bottom' | 'left'` | `'right'` | The side of the trigger to which the content should be aligned. |
| `sideOffset` | `number` | `0` | The offset from the trigger to the content. |
| `align` | `'start' | 'center' | 'end'` | `'center'` | The alignment of the content relative to the trigger. |
| `alignOffset` | `number` | `0` | The offset of the alignment. |
| `avoidCollisions` | `boolean` | `true` | Whether to avoid collisions with the viewport edges. |
| `collisionBoundary` | `Element | null` | `undefined` | The boundary element for collision detection. |
| `collisionPadding` | `number` | `0` | The padding to use for collision detection. |
| `arrowOffset` | `number` | `0` | The offset of the arrow. |
| `sticky` | `'normal' | 'always'` | `'normal'` | Whether the content should be sticky. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the content when detached from the trigger. |
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenu.Label Props

| Name | Type | Default | Description |
|---|---|---|---|
| `inset` | `boolean` | `false` | Whether the label should be indented. |
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenuItem Props

| Name | Type | Default | Description |
|---|---|---|---|
| `disabled` | `boolean` | `false` | Whether the menu item is disabled. |
| `onSelect` | `(event: Event) => void` | `undefined` | Event handler called when the item is selected. |
| `asChild` | `boolean` | `false` | If true, the underlying element will be composed, not merged. |
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenu.CheckboxItem Props

| Name | Type | Default | Description |
|---|---|---|---|
| `checked` | `boolean | 'indeterminate'` | `false` | Whether the checkbox is checked. |
| `onCheckedChange` | `(checked: boolean | 'indeterminate') => void` | `undefined` | Event handler called when the checked state changes. |
| `disabled` | `boolean` | `false` | Whether the menu item is disabled. |
| `onSelect` | `(event: Event) => void` | `undefined` | Event handler called when the item is selected. |
| `asChild` | `boolean` | `false` | If true, the underlying element will be composed, not merged. |
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenu.RadioItem Props

| Name | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | `required` | The value of the radio item. |
| `disabled` | `boolean` | `false` | Whether the menu item is disabled. |
| `onSelect` | `(event: Event) => void` | `undefined` | Event handler called when the item is selected. |
| `asChild` | `boolean` | `false` | If true, the underlying element will be composed, not merged. |
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenu.ScrollArea Props

| Name | Type | Default | Description |
|---|---|---|---|
| `type` | `'auto' | 'always' | 'scroll' | 'hover'` | `'auto'` | The type of scrollbar to display. |
| `scrollHideDelay` | `number` | `0` | The delay in milliseconds before hiding the scrollbar. |
| `asChild` | `boolean` | `false` | If true, the underlying element will be composed, not merged. |
GRAVITY_TRANSLATION_BLOCK_27_END
### Examples

```jsx
import { DropdownMenu } from "@radix-ui/react-dropdown-menu"

function MyDropdownMenu() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button>Open Menu</button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item>Item 1</DropdownMenu.Item>
        <DropdownMenu.Item>Item 2</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  )
}
```
GRAVITY_TRANSLATION_BLOCK_28_END
### Accessibility

The DropdownMenu component follows the WAI-ARIA Authoring Practices for dropdown menus.
GRAVITY_TRANSLATION_BLOCK_29_END
### Keyboard interactions

| Key | Action |
|---|---|
| `ArrowDown` | Move to the next item. |
| `ArrowUp` | Move to the previous item. |
| `Enter` | Select the current item. |
| `Escape` | Close the dropdown menu. |
GRAVITY_TRANSLATION_BLOCK_30_END
### Styling

The DropdownMenu component can be styled using CSS. You can use the `className` prop to apply custom styles.
GRAVITY_TRANSLATION_BLOCK_31_END
### Customization

The DropdownMenu component can be customized by overriding the default styles or by using the provided props.
GRAVITY_TRANSLATION_BLOCK_32_END
### Further information

For more information on the DropdownMenu component, please refer to the [Radix UI documentation](https://www.radix-ui.com/docs/primitives/components/dropdown-menu).
GRAVITY_TRANSLATION_BLOCK_33_END

| Nom         | Description                                                                                                                               |                      Type                      | Défaut |
| :---------- | :---------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :-----: |
| `text`      | Contenu de l'élément de menu.                                                                                                             |               `React.ReactNode`                |         |
| `action`    | Gestionnaire de clic de l'élément de menu. Il reçoit les paramètres du composant parent du menu déroulant (à la fois `event` et `data`). | `(event: React.MouseEvent, data: any) => void` |         |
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