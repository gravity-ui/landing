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

L'exemple ci-dessus est trop simplifié pour démontrer l'idée d'un sélecteur de menu personnalisable. Dans une application réelle, il est généralement recommandé que le sélecteur de menu cliquable soit un composant accessible au clavier et aux autres technologies d'assistance, tel qu'un bouton.

## Icônes personnalisées

Vous pouvez ajouter des icônes personnalisées à un élément `DropdownMenu` en utilisant la propriété `iconStart` ou `iconEnd`. Par défaut, les éléments `DropdownMenu` n'ont pas d'icônes.

Vous pouvez changer l'icône du sélecteur de menu avec les propriétés `renderSwitcher` de `DropdownMenu`. Par défaut, le sélecteur du menu est un bouton avec l'icône d'ellipse (**⋯**).

GRAVITY_TRANSLATION_BLOCK_9_END

GRAVITY_TRANSLATION_BLOCK_10_END

## Propriétés

| Nom                       | Description                                                                                             |                        Type                        |    Défaut    |
| :------------------------- | :------------------------------------------------------------------------------------------------------ | :------------------------------------------------: | :----------: |
| `items`                    | Tableau d'éléments. Les tableaux imbriqués d'éléments représentent des groupes visuellement séparés. | `(DropdownMenuItem \| DropdownMenuItem[])[] \| []` |              |
| `data`                     | Une charge utile fournie aux actions appelées depuis le menu. (Cela peut être utile pour les menus contextuels.) |                       `any`                        |              |
| `icon`                     | Icône du `switcher` par défaut.                                                                         |                 `React.ReactNode`                  | Icône Ellipsis |
| `size`                     | Appliqué au `switcher` par défaut et au menu.                                                           |            `'s' \| 'm' \| 'l' \| 'xl'`             |     `'m'`     |
| `disabled`                 | Définir cette propriété sur `true` désactive le bouton `switcher` et empêche l'ouverture du menu.      |                     `boolean`                      |              |
| `renderSwitcher`           | Fonction de rendu pour le contrôle de bascule du menu.                                                  |                 `React.ReactNode`                  |              |
| `switcherWrapperClassName` | Valeur de la propriété `className` du composant parent du `switcher`.                                   |                      `string`                      |              |
| `defaultSwitcherProps`     | Propriétés `switcher` par défaut.                                                                       |                   `ButtonProps`                    |              |
| `defaultSwitcherClassName` | Valeur de la propriété `className` du `switcher` par défaut.                                            |                      `string`                      |              |
| `menuProps`                | Remplace les propriétés par défaut de la fenêtre contextuelle du menu déroulant.                        |                    `MenuProps`                     |              |
| `popupProps`               | Remplace les propriétés par défaut de la fenêtre contextuelle.                                         |                    `PopupProps`                    |              |
| `open`                     | Bascule la visibilité du menu déroulant.                                                                |                     `boolean`                      |              |
| `onOpenToggle`             | Appelée lorsque le menu est ouvert ou fermé.                                                            |                    `() => void`                    |              |
| `onSwitcherClick`          | Appelée lorsque le `switcher` est cliqué.                                                              |       `React.MouseEventHandler<HTMLElement>`       |              |
| `hideOnScroll`             | Spécifie s'il faut masquer le menu lorsqu'un élément parent défile.                                     |                     `boolean`                      |    `true`    |
| `children`                 | Contenu personnalisé à l'intérieur de la fenêtre contextuelle du menu.                                  |                 `React.ReactNode`                  |              |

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
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM node will be removed from the semantic tree, but it's still accessible to assistive technologies. |
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenuSeparator Props

Props for the `DropdownMenuSeparator` component.

| Name | Type | Default | Description |
|---|---|---|---|
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM node will be removed from the semantic tree, but it's still accessible to assistive technologies. |
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenuLabel Props

Props for the `DropdownMenuLabel` component.

| Name | Type | Default | Description |
|---|---|---|---|
| `inset` | `boolean` | `false` | If `true`, the label will be indented. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM node will be removed from the semantic tree, but it's still accessible to assistive technologies. |
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenuGroup Props

Props for the `DropdownMenuGroup` component.

| Name | Type | Default | Description |
|---|---|---|---|
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM node will be removed from the semantic tree, but it's still accessible to assistive technologies. |
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenuCheckboxItem Props

Props for the `DropdownMenuCheckboxItem` component.

| Name | Type | Default | Description |
|---|---|---|---|
| `checked` | `boolean` | `false` | Whether the checkbox is checked. |
| `onCheckedChange` | `(checked: boolean) => void` | `undefined` | Callback fired when the checked state changes. |
| `disabled` | `boolean` | `false` | Whether the menu item is disabled. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM node will be removed from the semantic tree, but it's still accessible to assistive technologies. |
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenuRadioItem Props

Props for the `DropdownMenuRadioItem` component.

| Name | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | `undefined` | The value of the radio button. |
| `disabled` | `boolean` | `false` | Whether the menu item is disabled. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM node will be removed from the semantic tree, but it's still accessible to assistive technologies. |
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenuSub Props

Props for the `DropdownMenuSub` component.

| Name | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | `undefined` | Whether the submenu is open. |
| `onOpenChange` | `(open: boolean) => void` | `undefined` | Callback fired when the open state changes. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM node will be removed from the semantic tree, but it's still accessible to assistive technologies. |
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenuSubTrigger Props

Props for the `DropdownMenuSubTrigger` component.

| Name | Type | Default | Description |
|---|---|---|---|
| `disabled` | `boolean` | `false` | Whether the submenu trigger is disabled. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM node will be removed from the semantic tree, but it's still accessible to assistive technologies. |
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenuSubContent Props

Props for the `DropdownMenuSubContent` component.

| Name | Type | Default | Description |
|---|---|---|---|
| `side` | `"top" | "right" | "bottom" | "left"` | `undefined` | The side on which the submenu content will be displayed. |
| `align` | `"start" | "center" | "end"` | `undefined` | The alignment of the submenu content relative to the trigger. |
| `sideOffset` | `number` | `0` | The offset along the side. |
| `alignOffset` | `number` | `0` | The offset along the alignment axis. |
| `avoidCollisions` | `boolean` | `true` | Whether to avoid collisions with the viewport edges. |
| `collisionBoundary` | `Element | null` | `undefined` | The boundary element for collision detection. |
| `collisionPadding` | `number` | `0` | The padding to apply to the collision detection. |
| `arrowOffset` | `number` | `0` | The offset of the arrow. |
| `sticky` | `"always" | "partial" | "none"` | `"partial"` | The sticky behavior of the submenu content. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the submenu content when detached from the trigger. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM node will be removed from the semantic tree, but it's still accessible to assistive technologies. |
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenuPortal Props

Props for the `DropdownMenuPortal` component.

| Name | Type | Default | Description |
|---|---|---|---|
| `forceMount` | `boolean` | `false` | Force mounting the portal content. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM node will be removed from the semantic tree, but it's still accessible to assistive technologies. |
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenuTrigger Props

Props for the `DropdownMenuTrigger` component.

| Name | Type | Default | Description |
|---|---|---|---|
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM node will be removed from the semantic tree, but it's still accessible to assistive technologies. |
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenuContent Props

Props for the `DropdownMenuContent` component.

| Name | Type | Default | Description |
|---|---|---|---|
| `side` | `"top" | "right" | "bottom" | "left"` | `undefined` | The side on which the dropdown menu content will be displayed. |
| `align` | `"start" | "center" | "end"` | `undefined` | The alignment of the dropdown menu content relative to the trigger. |
| `sideOffset` | `number` | `0` | The offset along the side. |
| `alignOffset` | `number` | `0` | The offset along the alignment axis. |
| `avoidCollisions` | `boolean` | `true` | Whether to avoid collisions with the viewport edges. |
| `collisionBoundary` | `Element | null` | `undefined` | The boundary element for collision detection. |
| `collisionPadding` | `number` | `0` | The padding to apply to the collision detection. |
| `arrowOffset` | `number` | `0` | The offset of the arrow. |
| `sticky` | `"always" | "partial" | "none"` | `"partial"` | The sticky behavior of the dropdown menu content. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the dropdown menu content when detached from the trigger. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM node will be removed from the semantic tree, but it's still accessible to assistive technologies. |
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenuRoot Props

Props for the `DropdownMenuRoot` component.

| Name | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | `undefined` | Whether the dropdown menu is open. |
| `onOpenChange` | `(open: boolean) => void` | `undefined` | Callback fired when the open state changes. |
| `modal` | `boolean` | `false` | Whether the dropdown menu should be modal. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM node will be removed from the semantic tree, but it's still accessible to assistive technologies. |
GRAVITY_TRANSLATION_BLOCK_29_END
### Example

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"

export function DropdownMenuDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem onSelect={() => alert("Action 1 selected")}>
          Action 1
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => alert("Action 2 selected")}>
          Action 2
        </DropdownMenuItem>
        <DropdownMenuItem disabled>Disabled Action</DropdownMenuItem>
        <DropdownMenuItem onSelect={() => alert("Another Action selected")}>
          Another Action
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
```
GRAVITY_TRANSLATION_BLOCK_30_END
### Example with Submenu

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuRadioItem,
  DropdownMenuRadioGroup,
} from "@/components/ui/dropdown-menu"
import { useState } from "react"

export function DropdownMenuSubmenuDemo() {
  const [position, setPosition] = useState("bottom")
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open submenu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>More Tools</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Screenshot</DropdownMenuItem>
            <DropdownMenuItem>Cloud Storage...</DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>More Tools</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>Screen Recording</DropdownMenuItem>
                <DropdownMenuItem>Another Tool</DropdownMenuItem>
                <DropdownMenuItem>Something else</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuItem>Something else entirely</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuLabel inset>Position</DropdownMenuLabel>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
```
GRAVITY_TRANSLATION_BLOCK_31_END
### Example with Checkboxes and Radio Buttons

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuRadioGroup,
} from "@/components/ui/dropdown-menu"
import { useState } from "react"

export function DropdownMenuCheckboxesDemo() {
  const [showStatusBar, setShowStatusBar] = useState(false)
  const [showPanel, setShowPanel] = useState(false)
  const [radioValue, setRadioValue] = useState("default")

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open options</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Appearance</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem
          checked={showStatusBar}
          onCheckedChange={setShowStatusBar}
        >
          Show Status Bar
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={showPanel}
          onCheckedChange={setShowPanel}
        >
          Show Panel
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={radioValue} onValueChange={setRadioValue}>
          <DropdownMenuLabel inset>Theme</DropdownMenuLabel>
          <DropdownMenuRadioItem value="default">Default</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
```
GRAVITY_TRANSLATION_BLOCK_32_END

| Nom         | Description                                                                                                                            |                      Type                      | Défaut |
| :---------- | :------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :-----: |
| `text`      | Contenu de l'élément de menu.                                                                                                          |               `React.ReactNode`                |         |
| `action`    | Gestionnaire de clic de l'élément de menu. Il reçoit les paramètres du composant de menu déroulant parent (à la fois `event` et `data`). | `(event: React.MouseEvent, data: any) => void` |         |
| `iconStart` | Icône de l'élément de menu avant le contenu de l'élément.                                                                              |               `React.ReactNode`                |         |
| `iconEnd`   | Icône de l'élément de menu après le contenu de l'élément. Ignoré si l'élément a un sous-menu.                                          |               `React.ReactNode`                |         |
| `hidden`    | Détermine si l'élément est masqué.                                                                                                     |                   `boolean`                    |         |
| `disabled`  | Détermine si l'élément est désactivé.                                                                                                  |                   `boolean`                    |         |
| `href`      | L'élément de menu avec cette propriété devient un lien vers l'emplacement spécifié.                                                    |                    `string`                    |         |
| `target`    | Identique à l'attribut `target` de la balise `<a>`.                                                                                    |                    `string`                    |         |
| `rel`       | Identique à l'attribut `rel` de la balise `<a>`.                                                                                       |                    `string`                    |         |
| `extraProps`| Propriétés supplémentaires de l'élément de menu.                                                                                       |                    `object`                    |         |
| `title`     | Texte de l'infobulle.                                                                                                                  |                    `string`                    |         |
| `className` | Valeur de l'attribut HTML `class`.                                                                                                     |                    `string`                    |         |
| `items`     | Éléments du sous-menu.                                                                                                                 |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |         |
| `popupProps`| Propriétés de la fenêtre contextuelle du sous-menu.                                                                                    |                    `string`                    |         |
| `path`      | Chemin des index de la racine à l'élément actuel.                                                                                      |                   `number[]`                   |         |
| `closeMenu` | Rappel `closeMenu` personnalisé. Il peut être appelé au lieu de fermer le menu principal et utilisé pour fermer les sous-menus avant le menu principal. |                  `() => void`                  |         |

### SwitcherProps

| Nom        | Description                                                              |     Type     |
| :--------- | :----------------------------------------------------------------------- | :----------: |
| `onClick`  | Appelée lorsque le sélecteur est cliqué.                                 | `() => void` |
| `onKeyDown` | Appelée lorsque le sélecteur est focalisé et que la touche d'action est pressée. | `() => void` |