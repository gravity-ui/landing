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
| `hideOnScroll`             | Spécifie s'il faut masquer le menu lorsqu'un élément parent est défilé.                                    |                     `boolean`                      |    `true`    |
| `children`                 | Contenu personnalisé à l'intérieur de la popup du menu.                                                    |                 `React.ReactNode`                  |              |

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

The following props are available for `DropdownMenu.Item`:

| Prop Name | Type | Default | Description |
| :-------- | :--- | :------ | :---------- |
| `disabled` | `boolean` | `false` | Whether the item is disabled. |
| `onSelect` | `(event: Event) => void` | - | Event handler called when the item is selected. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be removed and replaced by the child element. |

## Props

The following props are available for `DropdownMenu.Trigger`:

| Prop Name | Type | Default | Description |
| :-------- | :--- | :------ | :---------- |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be removed and replaced by the child element. |

## Props

The following props are available for `DropdownMenu.Content`:

| Prop Name | Type | Default | Description |
| :-------- | :--- | :------ | :---------- |
| `side` | `"top" | "right" | "bottom" | "left"` | `"bottom"` | The side of the trigger element to render the content on. |
| `align` | `"start" | "center" | "end"` | `"start"` | The alignment of the content relative to the trigger element. |
| `sideOffset` | `number` | `0` | The offset of the content from the trigger element along the side axis. |
| `alignOffset` | `number` | `0` | The offset of the content from the trigger element along the alignment axis. |
| `avoidCollisions` | `boolean` | `true` | Whether to avoid collisions with the viewport edges. |
| `collisionBoundary` | `Element` | `undefined` | The boundary element to avoid collisions with. |
| `collisionPadding` | `number` | `0` | The padding to apply when avoiding collisions. |
| `arrowOffset` | `number` | `0` | The offset of the arrow from the content. |
| `sticky` | `"normal" | "always" | `"pointer"` | `"normal"` | The sticky behavior of the content. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the content when it is detached from the trigger element. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be removed and replaced by the child element. |

## Props

The following props are available for `DropdownMenu.Group`:

| Prop Name | Type | Default | Description |
| :-------- | :--- | :------ | :---------- |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be removed and replaced by the child element. |

## Props

The following props are available for `DropdownMenu.Sub`:

| Prop Name | Type | Default | Description |
| :-------- | :--- | :------ | :---------- |
| `open` | `boolean` | `undefined` | The open state of the submenu. |
| `onOpenChange` | `(open: boolean) => void` | - | Event handler called when the open state changes. |
| `defaultOpen` | `boolean` | `false` | The default open state of the submenu. |
| `modal` | `boolean` | `false` | Whether the submenu should be modal. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be removed and replaced by the child element. |

## Props

The following props are available for `DropdownMenu.SubTrigger`:

| Prop Name | Type | Default | Description |
| :-------- | :--- | :------ | :---------- |
| `disabled` | `boolean` | `false` | Whether the submenu trigger is disabled. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be removed and replaced by the child element. |

## Props

The following props are available for `DropdownMenu.SubContent`:

| Prop Name | Type | Default | Description |
| :-------- | :--- | :------ | :---------- |
| `side` | `"top" | "right" | "bottom" | "left"` | `"right"` | The side of the trigger element to render the content on. |
| `align` | `"start" | "center" | "end"` | `"start"` | The alignment of the content relative to the trigger element. |
| `sideOffset` | `number` | `0` | The offset of the content from the trigger element along the side axis. |
| `alignOffset` | `number` | `0` | The offset of the content from the trigger element along the alignment axis. |
| `avoidCollisions` | `boolean` | `true` | Whether to avoid collisions with the viewport edges. |
| `collisionBoundary` | `Element` | `undefined` | The boundary element to avoid collisions with. |
| `collisionPadding` | `number` | `0` | The padding to apply when avoiding collisions. |
| `arrowOffset` | `number` | `0` | The offset of the arrow from the content. |
| `sticky` | `"normal" | "always" | `"pointer"` | `"normal"` | The sticky behavior of the content. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the content when it is detached from the trigger element. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be removed and replaced by the child element. |

## Props

The following props are available for `DropdownMenu.Label`:

| Prop Name | Type | Default | Description |
| :-------- | :--- | :------ | :---------- |
| `inset` | `boolean` | `false` | Whether the label should be inset. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be removed and replaced by the child element. |

## Props

The following props are available for `DropdownMenu.Separator`:

| Prop Name | Type | Default | Description |
| :-------- | :--- | :------ | :---------- |
| `inset` | `boolean` | `false` | Whether the separator should be inset. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be removed and replaced by the child element. |

## Props

The following props are available for `DropdownMenu.CheckboxItem`:

| Prop Name | Type | Default | Description |
| :-------- | :--- | :------ | :---------- |
| `checked` | `boolean` | `undefined` | The checked state of the checkbox. |
| `onCheckedChange` | `(checked: boolean) => void` | - | Event handler called when the checked state changes. |
| `defaultChecked` | `boolean` | `false` | The default checked state of the checkbox. |
| `disabled` | `boolean` | `false` | Whether the item is disabled. |
| `onSelect` | `(event: Event) => void` | - | Event handler called when the item is selected. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be removed and replaced by the child element. |

## Props

The following props are available for `DropdownMenu.RadioItem`:

| Prop Name | Type | Default | Description |
| :-------- | :--- | :------ | :---------- |
| `value` | `string` | - | The value of the radio button. |
| `checked` | `boolean` | `undefined` | The checked state of the radio button. |
| `onCheckedChange` | `(checked: boolean) => void` | - | Event handler called when the checked state changes. |
| `defaultChecked` | `boolean` | `false` | The default checked state of the radio button. |
| `disabled` | `boolean` | `false` | Whether the item is disabled. |
| `onSelect` | `(event: Event) => void` | - | Event handler called when the item is selected. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be removed and replaced by the child element. |

## Props

The following props are available for `DropdownMenu.ScrollArea`:

| Prop Name | Type | Default | Description |
| :-------- | :--- | :------ | :---------- |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be removed and replaced by the child element. |

## Examples

### Basic Dropdown Menu

```jsx
import { DropdownMenu } from "@/registry/ui/dropdown-menu";

function DropdownMenuDemo() {
  return (
    <DropdownMenu>
      <DropdownMenu.Trigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content className="w-56">
        <DropdownMenu.Item onSelect={() => alert("Settings clicked")}>
          Settings
        </DropdownMenu.Item>
        <DropdownMenu.Item onSelect={() => alert("Profile clicked")}>
          Profile
        </DropdownMenu.Item>
        <DropdownMenu.Item disabled onSelect={() => alert("Billing clicked")}>
          Billing
        </DropdownMenu.Item>
        <DropdownMenu.Item onSelect={() => alert("Logout clicked")}>
          Logout
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  );
}
```

### Dropdown Menu with Submenus

```jsx
import { DropdownMenu } from "@/registry/ui/dropdown-menu";

function DropdownMenuSubmenuDemo() {
  return (
    <DropdownMenu>
      <DropdownMenu.Trigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content className="w-56">
        <DropdownMenu.Item onSelect={() => alert("Settings clicked")}>
          Settings
        </DropdownMenu.Item>
        <DropdownMenu.Sub>
          <DropdownMenu.SubTrigger onSelect={() => alert("Share clicked")}>
            Share
          </DropdownMenu.SubTrigger>
          <DropdownMenu.SubContent className="w-56">
            <DropdownMenu.Item onSelect={() => alert("Email clicked")}>
              Email
            </DropdownMenu.Item>
            <DropdownMenu.Item onSelect={() => alert("Message clicked")}>
              Message
            </DropdownMenu.Item>
            <DropdownMenu.Separator />
            <DropdownMenu.Item onSelect={() => alert("More clicked")}>
              More...
            </DropdownMenu.Item>
          </DropdownMenu.SubContent>
        </DropdownMenu.Sub>
        <DropdownMenu.Item onSelect={() => alert("Profile clicked")}>
          Profile
        </DropdownMenu.Item>
        <DropdownMenu.Item disabled onSelect={() => alert("Billing clicked")}>
          Billing
        </DropdownMenu.Item>
        <DropdownMenu.Item onSelect={() => alert("Logout clicked")}>
          Logout
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  );
}
```

### Dropdown Menu with Checkboxes and Radio Buttons

```jsx
import { DropdownMenu } from "@/registry/ui/dropdown-menu";

function DropdownMenuCheckboxRadioDemo() {
  return (
    <DropdownMenu>
      <DropdownMenu.Trigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content className="w-56">
        <DropdownMenu.Label>Appearance</DropdownMenu.Label>
        <DropdownMenu.Separator />
        <DropdownMenu.Item inset onSelect={() => alert("Dark mode clicked")}>
          Dark mode
        </DropdownMenu.Item>
        <DropdownMenu.CheckboxItem checked onSelect={() => alert("Sizing clicked")}>
          Sizing
        </DropdownMenu.CheckboxItem>
        <DropdownMenu.CheckboxItem onSelect={() => alert("Sound clicked")}>
          Sound
        </DropdownMenu.CheckboxItem>
        <DropdownMenu.Separator />
        <DropdownMenu.Label>Theme</DropdownMenu.Label>
        <DropdownMenu.RadioGroup value="system" onValueChange={(value) => alert(`Theme changed to ${value}`)}>
          <DropdownMenu.RadioItem value="light">Light</DropdownMenu.RadioItem>
          <DropdownMenu.RadioItem value="dark">Dark</DropdownMenu.RadioItem>
          <DropdownMenu.RadioItem value="system">System</DropdownMenu.RadioItem>
        </DropdownMenu.RadioGroup>
      </DropdownMenu.Content>
    </DropdownMenu>
  );
}
```

| Nom         | Description                                                                                                                                                           |                      Type                      | Défaut |
| :---------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :-----: |
| `text`      | Contenu de l'élément de menu.                                                                                                                                         |               `React.ReactNode`                |         |
| `action`    | Gestionnaire de clic de l'élément de menu. Il reçoit les paramètres du composant de menu déroulant parent (à la fois `event` et `data`).                               | `(event: React.MouseEvent, data: any) => void` |         |
| `iconStart` | Icône de l'élément de menu avant le contenu de l'élément.                                                                                                             |               `React.ReactNode`                |         |
| `iconEnd`   | Icône de l'élément de menu après le contenu de l'élément. Ignoré si l'élément a un sous-menu.                                                                         |               `React.ReactNode`                |         |
| `hidden`    | Détermine si l'élément est masqué.                                                                                                                                    |                   `boolean`                    |         |
| `disabled`  | Détermine si l'élément est désactivé.                                                                                                                                 |                   `boolean`                    |         |
| `href`      | L'élément de menu avec cette propriété devient un lien vers l'emplacement spécifié.                                                                                   |                    `string`                    |         |
| `target`    | Identique à l'attribut `target` de la balise `<a>`.                                                                                                                   |                    `string`                    |         |
| `rel`       | Identique à l'attribut `rel` de la balise `<a>`.                                                                                                                      |                    `string`                    |         |
| `extraProps`| Propriétés supplémentaires de l'élément de menu.                                                                                                                    |                    `object`                    |         |
| `title`     | Texte de l'infobulle.                                                                                                                                                 |                    `string`                    |         |
| `className` | Valeur de l'attribut HTML `class`.                                                                                                                                    |                    `string`                    |         |
| `items`     | Éléments du sous-menu.                                                                                                                                                |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |         |
| `popupProps`| Propriétés de la fenêtre contextuelle du sous-menu.                                                                                                                   |                    `string`                    |         |
| `path`      | Chemin des index de la racine à l'élément actuel.                                                                                                                     |                   `number[]`                   |         |
| `closeMenu` | Rappel `closeMenu` personnalisé. Il peut être appelé au lieu de fermer le menu principal et utilisé pour fermer les sous-menus avant le menu principal.             |                  `() => void`                  |         |

### SwitcherProps

| Nom        | Description                                                              |     Type     |
| :--------- | :----------------------------------------------------------------------- | :----------: |
| `onClick`  | Appelée lorsque le sélecteur est cliqué.                                 | `() => void` |
| `onKeyDown` | Appelée lorsque le sélecteur est focalisé et que la touche d'action est pressée. | `() => void` |