Le composant `DropdownMenu` offre le regroupement d'éléments, les sous-menus et un sélecteur personnalisable. Les éléments du menu déroulant sont configurés avec la propriété `items`. Par défaut, le sélecteur du menu est un bouton avec l'icône d'ellipse (**⋯**), qui peut être remplacé par la propriété `renderSwitcher`.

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

La propriété `items` sur un élément de menu individuel ajoute des sous-éléments imbriqués à cet élément.

Les éléments de menu avec des sous-menus obtiennent les classes supplémentaires suivantes pour permettre un style supplémentaire :

- `.g-dropdown-menu-legacy__menu-item_with-submenu` : Pour les éléments comportant plus d'un élément imbriqué.
- `.g-dropdown-menu-legacy__menu-item_active-parent` : Pour l'élément dont le sous-menu est actuellement ouvert.

GRAVITY_TRANSLATION_BLOCK_5_END

GRAVITY_TRANSLATION_BLOCK_6_END

## Sélecteur de menu personnalisé

Pour configurer le sélecteur du menu, utilisez la propriété `renderSwitcher`. Il peut s'agir de n'importe quelle fonction retournant un composant React (ou n'importe quel `(props: SwitcherProps) => React.ReactNode` en termes TypeScript, voir [`SwitcherProps`](#switcherprops) ci-dessous). Par défaut, le sélecteur du menu est un bouton avec l'icône d'ellipse (**⋯**).

GRAVITY_TRANSLATION_BLOCK_7_END

GRAVITY_TRANSLATION_BLOCK_8_END

L'exemple ci-dessus est trop simplifié pour démontrer l'idée d'un sélecteur de menu personnalisable. Dans une application réelle, il est généralement recommandé que le sélecteur de menu cliquable soit un composant accessible au clavier et aux autres technologies d'assistance, tel qu'un bouton.

## Icônes personnalisées

Vous pouvez ajouter des icônes personnalisées à un élément `DropdownMenu` en utilisant la propriété `iconStart` ou `iconEnd`. Par défaut, les éléments `DropdownMenu` n'ont pas d'icônes.

Vous pouvez changer l'icône du sélecteur de menu avec les propriétés `renderSwitcher` de `DropdownMenu`. Par défaut, le sélecteur de menu est un bouton avec l'icône d'ellipse (**⋯**).

GRAVITY_TRANSLATION_BLOCK_9_END

GRAVITY_TRANSLATION_BLOCK_10_END

## Propriétés

| Nom                       | Description                                                                                             |                        Type                        |    Défaut    |
| :------------------------- | :------------------------------------------------------------------------------------------------------ | :------------------------------------------------: | :----------: |
| `items`                    | Tableau d'éléments. Les tableaux imbriqués d'éléments représentent des groupes visuellement séparés. | `(DropdownMenuItem \| DropdownMenuItem[])[] \| []` |              |
| `data`                     | Une charge utile fournie aux actions appelées depuis le menu. (Cela peut être utile pour les menus contextuels.) |                       `any`                        |              |
| `icon`                     | Icône du `switcher` par défaut.                                                                         |                 `React.ReactNode`                  | Icône Ellipsis |
| `size`                     | Appliqué au `switcher` par défaut et au menu.                                                           |            `'s' \| 'm' \| 'l' \| 'xl'`             |     `'m'`     |
| `disabled`                 | Définir cette propriété sur `true` désactive le bouton `switcher` et empêche l'ouverture du menu.       |                     `boolean`                      |              |
| `renderSwitcher`           | Fonction de rendu pour le contrôle de bascule du menu.                                                  |                 `React.ReactNode`                  |              |
| `switcherWrapperClassName` | Valeur de la propriété `className` du composant parent du `switcher`.                                   |                      `string`                      |              |
| `defaultSwitcherProps`     | Propriétés `switcher` par défaut.                                                                       |                   `ButtonProps`                    |              |
| `defaultSwitcherClassName` | Valeur de la propriété `className` du `switcher` par défaut.                                            |                      `string`                      |              |
| `menuProps`                | Remplace les propriétés par défaut de la fenêtre contextuelle du menu déroulant.                        |                    `MenuProps`                     |              |
| `popupProps`               | Remplace les propriétés par défaut de la fenêtre contextuelle.                                         |                    `PopupProps`                    |              |
| `open`                     | Bascule la visibilité du menu déroulant.                                                                |                     `boolean`                      |              |
| `onOpenToggle`             | Appelée lorsque le menu est ouvert ou fermé.                                                            |                    `() => void`                    |              |
| `onSwitcherClick`          | Appelée lorsque le `switcher` est cliqué.                                                              |       `React.MouseEventHandler<HTMLElement>`       |              |
| `hideOnScroll`             | Spécifie si le menu doit être masqué lorsqu'un élément parent défile.                                   |                     `boolean`                      |    `true`    |
| `children`                 | Contenu personnalisé à l'intérieur de la fenêtre contextuelle du menu.                                  |                 `React.ReactNode`                  |              |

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
### Props

| Name | Description | Type | Default |
|---|---|---|---|
| `open` | Whether the dropdown menu is open. | `boolean` | `false` |
| `onOpenChange` | Callback fired when the open state changes. | `(open: boolean) => void` |  |
| `modal` | Whether the dropdown menu should be modal. | `boolean` | `false` |
| `dir` | The reading direction of the dropdown menu. | `'ltr' | 'rtl'` | `undefined` |
| `defaultOpen` | The initially open state of the dropdown menu when it is not controlled. | `boolean` | `false` |
| `onCloseAutoFocus` | Callback to run when the dropdown menu closes, after the DOM fades out. Useful for restoring focus to the element that opened the dropdown menu. | `(event: Event) => void` |  |
| `onEscapeKeyDown` | Callback to run when the escape key is pressed. | `(event: KeyboardEvent) => void` |  |
| `onPointerDownOutside` | Callback to run when a pointer event is triggered outside the dropdown menu. | `(event: Event) => void` |  |
| `onFocusOutside` | Callback to run when a focus event is triggered outside the dropdown menu. | `(event: Event) => void` |  |
| `onInteractOutside` | Callback to run when an interaction event is triggered outside the dropdown menu. | `(event: Event) => void` |  |
| `onOpenAutoFocus` | Callback to run when the dropdown menu opens, before the DOM fades in. Useful for setting focus into the dropdown menu. | `(event: Event) => void` |  |
| `id` | The id of the dropdown menu. | `string` | `undefined` |
| `className` | The class name of the dropdown menu. | `string` | `undefined` |
| `style` | The style of the dropdown menu. | `React.CSSProperties` | `undefined` |
| `children` | The content of the dropdown menu. | `React.ReactNode` | `undefined` |
GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenuItem Props

| Name | Description | Type | Default |
|---|---|---|---|
| `disabled` | Whether the dropdown menu item is disabled. | `boolean` | `false` |
| `onSelect` | Callback fired when the dropdown menu item is selected. | `(event: Event) => void` |  |
| `asChild` | When `true`, and this component is the only child, the component will render its children as the trigger. | `boolean` | `false` |
| `id` | The id of the dropdown menu item. | `string` | `undefined` |
| `className` | The class name of the dropdown menu item. | `string` | `undefined` |
| `style` | The style of the dropdown menu item. | `React.CSSProperties` | `undefined` |
| `children` | The content of the dropdown menu item. | `React.ReactNode` | `undefined` |
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenu.Separator Props

| Name | Description | Type | Default |
|---|---|---|---|
| `asChild` | When `true`, and this component is the only child, the component will render its children as the trigger. | `boolean` | `false` |
| `id` | The id of the dropdown menu separator. | `string` | `undefined` |
| `className` | The class name of the dropdown menu separator. | `string` | `undefined` |
| `style` | The style of the dropdown menu separator. | `React.CSSProperties` | `undefined` |
| `children` | The content of the dropdown menu separator. | `React.ReactNode` | `undefined` |
GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenu.Trigger Props

| Name | Description | Type | Default |
|---|---|---|---|
| `asChild` | When `true`, and this component is the only child, the component will render its children as the trigger. | `boolean` | `false` |
| `id` | The id of the dropdown menu trigger. | `string` | `undefined` |
| `className` | The class name of the dropdown menu trigger. | `string` | `undefined` |
| `style` | The style of the dropdown menu trigger. | `React.CSSProperties` | `undefined` |
| `children` | The content of the dropdown menu trigger. | `React.ReactNode` | `undefined` |
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenu.Content Props

| Name | Description | Type | Default |
|---|---|---|---|
| `asChild` | When `true`, and this component is the only child, the component will render its children as the trigger. | `boolean` | `false` |
| `id` | The id of the dropdown menu content. | `string` | `undefined` |
| `className` | The class name of the dropdown menu content. | `string` | `undefined` |
| `style` | The style of the dropdown menu content. | `React.CSSProperties` | `undefined` |
| `children` | The content of the dropdown menu content. | `React.ReactNode` | `undefined` |
GRAVITY_TRANSLATION_BLOCK_11_END
### Example Usage

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@radix-ui/react-dropdown-menu";

function DropdownMenuDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="Button violet">
          Menu
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="DropdownMenuContent">
        <DropdownMenuItem className="DropdownMenuItem">
          New Tab <div className="RightSlot">⌘ N</div>
        </DropdownMenuItem>
        <DropdownMenuItem className="DropdownMenuItem">
          New Window <div className="RightSlot">⌘ + T</div>
        </DropdownMenuItem>
        <DropdownMenuItem className="DropdownMenuItem" disabled>
          New Private Window <div className="RightSlot">⇧ ⌘ N</div>
        </DropdownMenuItem>
        <DropdownMenuSeparator className="DropdownMenuSeparator" />
        <DropdownMenuItem className="DropdownMenuItem">
          More Tools <div className="RightSlot">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.00002 7.33333L6.00002 3.33333L4.66669 4.66666L3.33336 3.33333L6.00002 -0.0000000000000001L8.66669 3.33333L7.33336 4.66666L6.00002 7.33333Z"
                fill="currentColor"
              />
              <path
                d="M7.33336 12.6667L6.00002 16L3.33336 12.6667L4.66669 11.3333L6.00002 14L7.33336 11.3333L8.66669 12.6667L7.33336 16L7.33336 12.6667Z"
                fill="currentColor"
              />
              <path
                d="M11.3334 6.00002L11.3334 8.66669L14.6667 8.66669L14.6667 10L11.3334 10L11.3334 12.6667L9.33336 10.6667L7.33336 12.6667L7.33336 10L4.66669 10L4.66669 8.66669L7.33336 8.66669L7.33336 6.00002L9.33336 8.00002L11.3334 6.00002Z"
                fill="currentColor"
              />
            </svg>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem className="DropdownMenuItem">
          Settings <div className="RightSlot">⌘ S</div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default DropdownMenuDemo;
```
GRAVITY_TRANSLATION_BLOCK_12_END
### Accessibility

The `DropdownMenu` component is accessible by default. It uses ARIA attributes and keyboard navigation to ensure a good user experience for everyone.

- The dropdown menu is triggered by a button or other element that is focusable and can be activated with the keyboard.
- The dropdown menu content is displayed in a `<div>` element with the `role="menu"` attribute.
- Each dropdown menu item is displayed in a `<div>` element with the `role="menuitem"` attribute.
- Disabled dropdown menu items have the `aria-disabled="true"` attribute.
- The dropdown menu can be closed by pressing the Escape key.
- Focus is managed automatically, ensuring that focus is returned to the element that triggered the dropdown menu when it is closed.
GRAVITY_TRANSLATION_BLOCK_13_END
### Styling

The `DropdownMenu` component can be styled using the `className` and `style` props. You can also use the `asChild` prop to customize the underlying DOM element.

For example, to style the `DropdownMenuTrigger` component:

```jsx
<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <button className="Button violet">
      Menu
    </button>
  </DropdownMenuTrigger>
  <DropdownMenuContent className="DropdownMenuContent">
    {/* ... */}
  </DropdownMenuContent>
</DropdownMenu>
```

In this example, the `Button` and `violet` classes are applied to the `DropdownMenuTrigger` component, allowing you to style it using CSS.
GRAVITY_TRANSLATION_BLOCK_14_END
### Further Information

For more information on the `DropdownMenu` component, please refer to the [Radix UI DropdownMenu documentation](https://www.radix-ui.com/docs/primitives/components/dropdown-menu).
GRAVITY_TRANSLATION_BLOCK_15_END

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