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

- `.g-dropdown-menu-legacy__menu-item_with-submenu` : Pour les éléments comportant plus d'un élément imbriqué.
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

Vous pouvez changer l'icône du sélecteur de menu avec les propriétés `renderSwitcher` du `DropdownMenu`. Par défaut, le sélecteur du menu est un bouton avec l'icône d'ellipse (**⋯**).

GRAVITY_TRANSLATION_BLOCK_9_END

GRAVITY_TRANSLATION_BLOCK_10_END

## Propriétés

| Nom                       | Description                                                                                                    |                        Type                        |    Défaut    |
| :------------------------- | :------------------------------------------------------------------------------------------------------------- | :------------------------------------------------: | :----------: |
| `items`                    | Tableau d'éléments. Les tableaux imbriqués d'éléments représentent des groupes visuellement séparés.          | `(DropdownMenuItem \| DropdownMenuItem[])[] \| []` |              |
| `data`                     | Une charge utile fournie aux actions appelées depuis le menu. (Cela peut être utile pour les menus contextuels.) |                       `any`                        |              |
| `icon`                     | Icône du `switcher` par défaut.                                                                                |                 `React.ReactNode`                  | Icône Ellipsis |
| `size`                     | Appliqué au `switcher` par défaut et au menu.                                                                  |            `'s' \| 'm' \| 'l' \| 'xl'`             |     `'m'`     |
| `disabled`                 | Définir cette propriété sur `true` désactive le bouton `switcher` et empêche l'ouverture du menu.             |                     `boolean`                      |              |
| `renderSwitcher`           | Fonction de rendu pour le contrôle de bascule du menu.                                                         |                 `React.ReactNode`                  |              |
| `switcherWrapperClassName` | Valeur pour la propriété `className` du composant parent du `switcher`.                                        |                      `string`                      |              |
| `defaultSwitcherProps`     | Propriétés `switcher` par défaut.                                                                              |                   `ButtonProps`                    |              |
| `defaultSwitcherClassName` | Valeur pour la propriété `className` du `switcher` par défaut.                                                 |                      `string`                      |              |
| `menuProps`                | Remplace les propriétés de la fenêtre contextuelle du menu déroulant par défaut.                                |                    `MenuProps`                     |              |
| `popupProps`               | Remplace les propriétés de la fenêtre contextuelle par défaut.                                                |                    `PopupProps`                    |              |
| `open`                     | Bascule la visibilité du menu déroulant.                                                                       |                     `boolean`                      |              |
| `onOpenToggle`             | Appelée lorsque le menu est ouvert ou fermé.                                                                   |                    `() => void`                    |              |
| `onSwitcherClick`          | Appelée lorsque le `switcher` est cliqué.                                                                     |       `React.MouseEventHandler<HTMLElement>`       |              |
| `hideOnScroll`             | Spécifie s'il faut masquer le menu lorsqu'un élément parent est défilé.                                        |                     `boolean`                      |    `true`    |
| `children`                 | Contenu personnalisé à l'intérieur de la fenêtre contextuelle du menu.                                         |                 `React.ReactNode`                  |              |

### DropdownMenuItem

Ce type décrit les éléments individuels d'un menu déroulant.
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This component renders a menu that can be triggered by a button or other element.
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenu.Trigger

This component is used to render the element that will trigger the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu.Content

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.Group

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.Label

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.Separator

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenu.Sub

This component is used to render a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenu.SubContent

This component is used to render the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenu.CheckboxItem

This component is used to render a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenu.RadioItem

This component is used to render a radio button item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenu.ScrollArea

This component is used to render a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenu.ItemIndicator

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenu.Root

This component is the main wrapper for the dropdown menu. It manages the open/closed state and positioning.
GRAVITY_TRANSLATION_BLOCK_15_END
### Props

| Name | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | `undefined` | Controls the open state of the dropdown menu. |
| `onOpenChange` | `(open: boolean) => void` | `undefined` | Callback fired when the open state changes. |
| `dir` | `'ltr' | 'rtl'` | `undefined` | The text direction of the dropdown menu. |
| `defaultOpen` | `boolean` | `false` | The initial open state of the dropdown menu. |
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
| `side` | `'top' | 'right' | 'bottom' | 'left'` | `'bottom'` | The side of the trigger the content should appear on. |
| `sideOffset` | `number` | `0` | The offset from the side of the trigger. |
| `align` | `'start' | 'center' | 'end'` | `'center'` | The alignment of the content relative to the trigger. |
| `alignOffset` | `number` | `0` | The offset from the alignment of the trigger. |
| `avoidCollisions` | `boolean` | `true` | Whether to avoid collisions with the viewport edges. |
| `collisionBoundary` | `Element | null` | `null` | The boundary element to detect collisions against. |
| `collisionPadding` | `number` | `0` | The padding to apply when detecting collisions. |
| `arrowOffset` | `number` | `0` | The offset of the arrow from the edge of the content. |
| `sticky` | `'normal' | 'always'` | `'normal'` | How the content should stick to the trigger when scrolling. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the content when it's detached from the trigger. |
| `onPlaced` | `() => void` | `undefined` | Callback fired when the content has been placed. |
| `forceMount` | `boolean` | `false` | Whether to force mounting the content even when closed. |
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenu.CheckboxItem Props

| Name | Type | Default | Description |
|---|---|---|---|
| `checked` | `boolean | 'indeterminate'` | `undefined` | The checked state of the checkbox. |
| `onCheckedChange` | `(checked: boolean | 'indeterminate') => void` | `undefined` | Callback fired when the checked state changes. |
| `disabled` | `boolean` | `false` | Whether the item is disabled. |
| `value` | `string` | `undefined` | The value of the checkbox item. |
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenu.RadioItem Props

| Name | Type | Default | Description |
|---|---|---|---|
| `checked` | `boolean` | `undefined` | The checked state of the radio button. |
| `disabled` | `boolean` | `false` | Whether the item is disabled. |
| `value` | `string` | `undefined` | The value of the radio button item. |
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenu.Sub Props

| Name | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | `undefined` | Controls the open state of the nested dropdown menu. |
| `onOpenChange` | `(open: boolean) => void` | `undefined` | Callback fired when the open state changes. |
| `defaultOpen` | `boolean` | `false` | The initial open state of the nested dropdown menu. |
| `delay` | `number` | `0` | The delay before opening the nested dropdown menu. |
| `closeWhenNestedMenuCloses` | `boolean` | `false` | Whether to close the nested menu when the parent menu closes. |
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenu.SubTrigger Props

| Name | Type | Default | Description |
|---|---|---|---|
| `disabled` | `boolean` | `false` | Whether the trigger is disabled. |
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenu.ScrollArea Props

| Name | Type | Default | Description |
|---|---|---|---|
| `type` | `'always' | 'scroll' | 'auto' | 'never'` | `'scroll'` | The type of scrollbar to display. |
| `scrollHideDelay` | `number` | `0` | The delay before hiding the scrollbar. |
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenu.ItemIndicator Props

| Name | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | `undefined` | The content of the indicator. |
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenu.Item Props

| Name | Type | Default | Description |
|---|---|---|---|
| `disabled` | `boolean` | `false` | Whether the item is disabled. |
| `onSelect` | `(event: Event) => void` | `undefined` | Callback fired when the item is selected. |
| `value` | `string` | `undefined` | The value of the item. |
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenu.Label Props

| Name | Type | Default | Description |
|---|---|---|---|
| `inset` | `boolean` | `false` | Whether the label should be indented. |
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenu.Separator Props

| Name | Type | Default | Description |
|---|---|---|---|
| `decorative` | `boolean` | `false` | Whether the separator is decorative. |
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenu.Group Props

| Name | Type | Default | Description |
|---|---|---|---|
| `disabled` | `boolean` | `false` | Whether the group is disabled. |
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenu.Root Props

| Name | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | `undefined` | Controls the open state of the dropdown menu. |
| `onOpenChange` | `(open: boolean) => void` | `undefined` | Callback fired when the open state changes. |
| `dir` | `'ltr' | 'rtl'` | `undefined` | The text direction of the dropdown menu. |
| `defaultOpen` | `boolean` | `false` | The initial open state of the dropdown menu. |
| `modal` | `boolean` | `false` | Whether the dropdown menu should be modal. |
GRAVITY_TRANSLATION_BLOCK_29_END
### Examples

```jsx
import {
  DropdownMenu,
  DropdownMenuItem,
} from "@radix-ui/react-dropdown-menu";

function DropdownMenuDemo() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button className="IconButton" aria-label="Update dimensions">
          Ellipsis
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content className="DropdownMenuContent" sideOffset={5}>
          <DropdownMenuItem className="DropdownMenuItem">
            New Tab
            <div className="RightSlot">⌘ N</div>
          </DropdownMenuItem>
          <DropdownMenuItem className="DropdownMenuItem">
            New Window
            <div className="RightSlot">⇧ ⌘ N</div>
          </DropdownMenuItem>
          <DropdownMenuItem className="DropdownMenuItem" disabled>
            New Private Window
            <div className="RightSlot">⇧ ⌘ N</div>
          </DropdownMenuItem>
          <DropdownMenu.Sub>
            <DropdownMenu.SubTrigger className="DropdownMenuSubTrigger">
              More Tools
            </DropdownMenu.SubTrigger>
            <DropdownMenu.Portal>
              <DropdownMenu.SubContent
                className="DropdownMenuSubContent"
                sideOffset={22}
              >
                <DropdownMenuItem className="DropdownMenuItem">
                  Save Page As…
                  <div className="RightSlot">
                    <span className="Icon">⌘ S</span>
                  </div>
                </DropdownMenuItem>
                <DropdownMenuItem className="DropdownMenuItem">
                  Print…
                  <div className="RightSlot">
                    <span className="Icon">⌘ P</span>
                  </div>
                </DropdownMenuItem>
                <DropdownMenuItem className="DropdownMenuItem">
                  View Source
                </DropdownMenuItem>
                <DropdownMenuItem className="DropdownMenuItem">
                  Developer Tools
                </DropdownMenuItem>
              </DropdownMenu.SubContent>
            </DropdownMenu.Portal>
          </DropdownMenu.Sub>
          <DropdownMenu.Separator className="DropdownMenuSeparator" />
          <DropdownMenuItem className="DropdownMenuItem">
            <input type="checkbox" id="bookmark" />
            <label htmlFor="bookmark">Bookmark This Link</label>
          </DropdownMenuItem>
          <DropdownMenuItem className="DropdownMenuItem">
            <input type="radio" id="radio1" name="fav_language" value="js" />
            <label htmlFor="radio1">JavaScript</label>
          </DropdownMenuItem>
          <DropdownMenu.Separator className="DropdownMenuSeparator" />
          <DropdownMenu.Item className="DropdownMenuItem">
            Quit Radix
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

export default DropdownMenuDemo;
```
GRAVITY_TRANSLATION_BLOCK_30_END
### Accessibility

The DropdownMenu component has been designed with accessibility in mind. It follows the WAI-ARIA practices for dropdown menus, ensuring that it is usable with screen readers and other assistive technologies.

*   **Keyboard Navigation:** Users can navigate through the menu items using the arrow keys, `Page Up`, `Page Down`, `Home`, and `End`. The `Enter` and `Space` keys can be used to select items, and the `Escape` key can be used to close the menu.
*   **Focus Management:** The component manages focus appropriately, ensuring that focus is moved to the menu when it opens and returned to the trigger element when it closes.
*   **ARIA Attributes:** Appropriate ARIA attributes are used to describe the role, state, and properties of the dropdown menu and its items, providing semantic information to assistive technologies.

For more detailed information on the accessibility features, please refer to the [WAI-ARIA Authoring Practices for Menus](https://www.w3.org/WAI/ARIA/apg/patterns/menu/).
GRAVITY_TRANSLATION_BLOCK_31_END
### Styling

The DropdownMenu component can be styled using CSS. You can use the provided class names or apply your own styles.

Here are some example CSS classes that you can use:

*   `.DropdownMenuContent`: Styles the main content of the dropdown menu.
*   `.DropdownMenuItem`: Styles individual menu items.
*   `.DropdownMenuTrigger`: Styles the trigger element that opens the dropdown menu.
*   `.DropdownMenuSeparator`: Styles the separator between menu items.
*   `.DropdownMenuSubTrigger`: Styles the trigger for a nested dropdown menu.
*   `.DropdownMenuSubContent`: Styles the content of a nested dropdown menu.
*   `.DropdownMenuCheckboxItem`: Styles checkbox items.
*   `.DropdownMenuRadioItem`: Styles radio button items.
*   `.DropdownMenuLabel`: Styles labels for menu groups.
*   `.DropdownMenuArrow`: Styles the arrow indicating the position of the content.
*   `.DropdownMenuScrollArea`: Styles the scrollable area within the menu.
*   `.DropdownMenuPortal`: Styles the portal that renders the menu outside the DOM hierarchy.

You can also use the `className` prop on each component to apply custom styles.

**Example:**

```css
.DropdownMenuContent {
  min-width: 220px;
  background-color: white;
  border-radius: 6px;
  padding: 5px;
  box-shadow: 0px 10px 38px -10px rgba(0, 0, 0, 0.35), 0px 10px 20px -15px rgba(0, 0, 0, 0.2);
}

.DropdownMenuItem {
  font-size: 13px;
  color: var(--violet-900);
  border-radius: 3px;
  display: flex;
  align-items: center;
  height: 25px;
  padding: 0 25px;
  position: relative;
  user-select: none;
  cursor: default;
}

.DropdownMenuItem:hover {
  background-color: var(--violet-400);
  color: white;
}

.DropdownMenuItem:focus {
  outline: none;
  background-color: var(--violet-500);
  color: white;
}

.DropdownMenuItem[data-disabled="true"] {
  color: var(--mauve-300);
  pointer-events: none;
}

.RightSlot {
  margin-left: auto;
  padding-left: 20px;
  color: var(--mauve-800);
  font-size: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.DropdownMenuSeparator {
  height: 1px;
  background-color: var(--violet-600);
  margin: 5px;
}

.DropdownMenuSubTrigger {
  /* Add styles for sub trigger */
}

.DropdownMenuSubContent {
  /* Add styles for sub content */
}
```
GRAVITY_TRANSLATION_BLOCK_32_END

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