Die Dropdown-Menü-Komponente bietet Elementgruppierung, Untermenüs und einen anpassbaren Schalter. Die Dropdown-Menü-Elemente werden mit der `items`-Eigenschaft konfiguriert. Standardmäßig ist der Menüschalter ein Button mit dem Ellipsen-Symbol (**⋯**), der mit der `renderSwitcher`-Eigenschaft überschrieben werden kann.

```tsx
import {DropdownMenu} from '@gravity-ui/uikit/legacy';
```

GRAVITY_TRANSLATION_BLOCK_1_END

GRAVITY_TRANSLATION_BLOCK_2_END

## Gruppierte Elemente

`DropdownMenu`-Elemente können gruppiert und visuell von anderen Menüelementen getrennt werden, indem Arrays von Menüelementen in das `items`-Array verschachtelt werden.

GRAVITY_TRANSLATION_BLOCK_3_END

GRAVITY_TRANSLATION_BLOCK_4_END

## Untermenüs

Die `items`-Eigenschaft eines einzelnen Menüelements fügt verschachtelte Unterelemente zu diesem Element hinzu.

Menüelemente mit Untermenüs erhalten die folgenden zusätzlichen Klassennamen, um zusätzliche Stile zu ermöglichen:

- `.g-dropdown-menu-legacy__menu-item_with-submenu`: Für Elemente mit mehr als einem verschachtelten Element.
- `.g-dropdown-menu-legacy__menu-item_active-parent`: Für das Element, dessen Untermenü gerade geöffnet ist.

GRAVITY_TRANSLATION_BLOCK_5_END

GRAVITY_TRANSLATION_BLOCK_6_END

## Benutzerdefinierter Menüschalter

Um den Menüschalter zu konfigurieren, verwenden Sie die `renderSwitcher`-Eigenschaft. Dies kann jede Funktion sein, die eine React-Komponente zurückgibt (oder im TypeScript-Sinne `(props: SwitcherProps) => React.ReactNode`, siehe [`SwitcherProps`](#switcherprops) unten). Standardmäßig ist der Menüschalter ein Button mit dem Ellipsen-Symbol (**⋯**).

GRAVITY_TRANSLATION_BLOCK_7_END

GRAVITY_TRANSLATION_BLOCK_8_END

Das obige Beispiel ist vereinfacht, um die Idee eines anpassbaren Menüschalters zu demonstrieren. In einer realen Anwendung wird generell empfohlen, dass der klickbare Menüschalter eine Komponente ist, die mit der Tastatur und anderen assistiven Technologien zugänglich ist, wie z. B. ein Button.

## Benutzerdefinierte Symbole

Sie können einem `DropdownMenu`-Element benutzerdefinierte Symbole mit der `iconStart`- oder `iconEnd`-Eigenschaft hinzufügen. Standardmäßig werden die `DropdownMenu`-Elemente ohne Symbole geliefert.

Sie können das Symbol des Menüschalters mit den `renderSwitcher`-Eigenschaften des `DropdownMenu` ändern. Standardmäßig ist der Menüschalter ein Button mit dem Ellipsen-Symbol (**⋯**).

GRAVITY_TRANSLATION_BLOCK_9_END

GRAVITY_TRANSLATION_BLOCK_10_END

## Eigenschaften

| Name                       | Beschreibung                                                                                                                            |                        Typ                        |    Standard    |
| :------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------: | :------------: |
| `items`                    | Array von Elementen. Verschachtelte Arrays von Elementen stellen visuell getrennte Gruppen dar.                                         | `(DropdownMenuItem \| DropdownMenuItem[])[] \| []` |                |
| `data`                     | Eine Nutzlast, die an die Aktionen übergeben wird, die vom Menü aus aufgerufen werden. (Dies kann für Kontextmenüs nützlich sein.)         |                       `any`                       |                |
| `icon`                     | Symbol des Standard-`switcher`.                                                                                                         |                  `React.ReactNode`                  | Ellipsis-Symbol |
| `size`                     | Gilt sowohl für den Standard-`switcher` als auch für das Menü.                                                                          |             `'s' \| 'm' \| 'l' \| 'xl'`             |      `'m'`      |
| `disabled`                 | Wenn diese Eigenschaft auf `true` gesetzt ist, wird die `switcher`-Schaltfläche deaktiviert und das Menü kann nicht geöffnet werden. |                      `boolean`                      |                |
| `renderSwitcher`           | Renderfunktion für die Menü-Umschaltsteuerung.                                                                                          |                  `React.ReactNode`                  |                |
| `switcherWrapperClassName` | Wert für die `className`-Eigenschaft der übergeordneten Komponente des `switcher`.                                                      |                       `string`                        |                |
| `defaultSwitcherProps`     | Standard-`switcher`-Eigenschaften.                                                                                                      |                   `ButtonProps`                   |                |
| `defaultSwitcherClassName` | Wert für die `className`-Eigenschaft des Standard-`switcher`.                                                                           |                       `string`                        |                |
| `menuProps`                | Überschreibt die Standard-Dropdown-Menü-Popup-Eigenschaften.                                                                            |                    `MenuProps`                    |                |
| `popupProps`               | Überschreibt die Standard-Popup-Eigenschaften.                                                                                          |                    `PopupProps`                    |                |
| `open`                     | Schaltet die Sichtbarkeit des Dropdown-Menüs um.                                                                                        |                      `boolean`                      |                |
| `onOpenToggle`             | Wird aufgerufen, wenn das Menü geöffnet oder geschlossen wird.                                                                           |                    `() => void`                    |                |
| `onSwitcherClick`          | Wird aufgerufen, wenn der `switcher` geklickt wird.                                                                                     |       `React.MouseEventHandler<HTMLElement>`       |                |
| `hideOnScroll`             | Gibt an, ob das Menü beim Scrollen eines übergeordneten Elements ausgeblendet werden soll.                                             |                      `boolean`                      |      `true`      |
| `children`                 | Benutzerdefinierter Inhalt im Menü-Popup.                                                                                              |                  `React.ReactNode`                  |                |

### DropdownMenuItem

Dieser Typ beschreibt einzelne Dropdown-Menüelemente.
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This component renders a menu that can be triggered by a button or other element.

```jsx
<DropdownMenu
  trigger={<Button>Open Menu</Button>}
  items={[
    { label: 'Item 1', onClick: () => console.log('Item 1 clicked') },
    { label: 'Item 2', onClick: () => console.log('Item 2 clicked') },
    { label: 'Item 3', onClick: () => console.log('Item 3 clicked') },
  ]}
/>
```

GRAVITY_TRANSLATION_BLOCK_2_END
#### Props

| Prop | Type | Description | Default |
|---|---|---|---|
| `items` | `DropdownMenuItem[]` | An array of `DropdownMenuItem` objects to display in the menu. | `[]` |
| `trigger` | `React.ReactNode` | The element that will trigger the dropdown menu to open. | `null` |
| `align` | `'left' | 'right'` | The alignment of the dropdown menu relative to the trigger. | `'left'` |
| `open` | `boolean` | Controls whether the dropdown menu is open or closed. | `false` |
| `onOpenChange` | `(open: boolean) => void` | Callback function that is called when the open state of the dropdown menu changes. | `() => {}` |
| `closeOnSelect` | `boolean` | If `true`, the dropdown menu will close when an item is selected. | `true` |
| `closeOnBlur` | `boolean` | If `true`, the dropdown menu will close when it loses focus. | `true` |
| `className` | `string` | Optional CSS class name to apply to the dropdown menu container. | `''` |
| `arrow` | `boolean` | If `true`, displays an arrow pointing to the trigger. | `false` |
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu.Divider

This component renders a horizontal divider within the dropdown menu.

```jsx
<DropdownMenu
  trigger={<Button>Open Menu</Button>}
  items={[
    { label: 'Item 1', onClick: () => console.log('Item 1 clicked') },
    <DropdownMenu.Divider />,
    { label: 'Item 2', onClick: () => console.log('Item 2 clicked') },
  ]}
/>
```

GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.Group

This component renders a group of related dropdown menu items.

```jsx
<DropdownMenu
  trigger={<Button>Open Menu</Button>}
  items={[
    {
      label: 'Group 1',
      items: [
        { label: 'Item 1.1', onClick: () => console.log('Item 1.1 clicked') },
        { label: 'Item 1.2', onClick: () => console.log('Item 1.2 clicked') },
      ],
    },
    <DropdownMenu.Divider />,
    { label: 'Item 2', onClick: () => console.log('Item 2 clicked') },
  ]}
/>
```

GRAVITY_TRANSLATION_BLOCK_5_END
#### Props

| Prop | Type | Description | Default |
|---|---|---|---|
| `label` | `string` | The label for the group. | `''` |
| `items` | `DropdownMenuItem[]` | An array of `DropdownMenuItem` objects to display within the group. | `[]` |
| `className` | `string` | Optional CSS class name to apply to the group container. | `''` |
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.CheckboxItem

This component renders a dropdown menu item with a checkbox.

```jsx
<DropdownMenu
  trigger={<Button>Open Menu</Button>}
  items={[
    {
      label: 'Option 1',
      type: 'checkbox',
      checked: true,
      onSelect: () => console.log('Option 1 toggled'),
    },
    {
      label: 'Option 2',
      type: 'checkbox',
      checked: false,
      onSelect: () => console.log('Option 2 toggled'),
    },
  ]}
/>
```

GRAVITY_TRANSLATION_BLOCK_7_END
#### Props

| Prop | Type | Description | Default |
|---|---|---|---|
| `label` | `string` | The label for the checkbox item. | `''` |
| `checked` | `boolean` | Whether the checkbox is checked. | `false` |
| `onSelect` | `() => void` | Callback function that is called when the checkbox item is selected. | `() => {}` |
| `disabled` | `boolean` | Whether the checkbox item is disabled. | `false` |
| `className` | `string` | Optional CSS class name to apply to the checkbox item container. | `''` |
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenu.RadioItem

This component renders a dropdown menu item with a radio button.

```jsx
<DropdownMenu
  trigger={<Button>Open Menu</Button>}
  items={[
    {
      label: 'Option A',
      type: 'radio',
      checked: true,
      name: 'options',
      onSelect: () => console.log('Option A selected'),
    },
    {
      label: 'Option B',
      type: 'radio',
      checked: false,
      name: 'options',
      onSelect: () => console.log('Option B selected'),
    },
  ]}
/>
```

GRAVITY_TRANSLATION_BLOCK_9_END
#### Props

| Prop | Type | Description | Default |
|---|---|---|---|
| `label` | `string` | The label for the radio item. | `''` |
| `checked` | `boolean` | Whether the radio button is selected. | `false` |
| `name` | `string` | The name of the radio group. | `''` |
| `onSelect` | `() => void` | Callback function that is called when the radio item is selected. | `() => {}` |
| `disabled` | `boolean` | Whether the radio item is disabled. | `false` |
| `className` | `string` | Optional CSS class name to apply to the radio item container. | `''` |
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenu.LinkItem

This component renders a dropdown menu item that is a link.

```jsx
<DropdownMenu
  trigger={<Button>Open Menu</Button>}
  items={[
    { label: 'Google', type: 'link', href: 'https://www.google.com' },
    { label: 'GitHub', type: 'link', href: 'https://www.github.com' },
  ]}
/>
```

GRAVITY_TRANSLATION_BLOCK_11_END
#### Props

| Prop | Type | Description | Default |
|---|---|---|---|
| `label` | `string` | The label for the link item. | `''` |
| `href` | `string` | The URL for the link. | `''` |
| `target` | `'_blank' | '_self' | '_parent' | '_top'` | The target attribute for the link. | `'_self'` |
| `rel` | `string` | The rel attribute for the link. | `''` |
| `className` | `string` | Optional CSS class name to apply to the link item container. | `''` |
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenu.SubMenu

This component renders a submenu within a dropdown menu.

```jsx
<DropdownMenu
  trigger={<Button>Open Menu</Button>}
  items={[
    {
      label: 'Submenu',
      type: 'submenu',
      items: [
        { label: 'Subitem 1', onClick: () => console.log('Subitem 1 clicked') },
        { label: 'Subitem 2', onClick: () => console.log('Subitem 2 clicked') },
      ],
    },
  ]}
/>
```

GRAVITY_TRANSLATION_BLOCK_13_END
#### Props

| Prop | Type | Description | Default |
|---|---|---|---|
| `label` | `string` | The label for the submenu. | `''` |
| `items` | `DropdownMenuItem[]` | An array of `DropdownMenuItem` objects to display within the submenu. | `[]` |
| `className` | `string` | Optional CSS class name to apply to the submenu container. | `''` |
GRAVITY_TRANSLATION_BLOCK_14_END

| Name         | Beschreibung                                                                                                                            |                      Typ                      | Standardwert |
| :----------- | :-------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :----------: |
| `text`       | Inhalt des Menüelements.                                                                                                                |               `React.ReactNode`                |              |
| `action`     | Klick-Handler für Menüelemente. Er erhält Parameter von der übergeordneten Dropdown-Menükomponente (sowohl `event` als auch `data`).      | `(event: React.MouseEvent, data: any) => void` |              |
| `iconStart`  | Symbol des Menüelements vor dem Inhalt.                                                                                                 |               `React.ReactNode`                |              |
| `iconEnd`    | Symbol des Menüelements nach dem Inhalt. Wird ignoriert, wenn das Element ein Untermenü hat.                                            |               `React.ReactNode`                |              |
| `hidden`     | Bestimmt, ob das Element ausgeblendet wird.                                                                                            |                   `boolean`                    |              |
| `disabled`   | Bestimmt, ob das Element deaktiviert ist.                                                                                              |                   `boolean`                    |              |
| `href`       | Ein Menüelement mit dieser Eigenschaft wird zu einem Link zur angegebenen Stelle.                                                       |                    `string`                    |              |
| `target`     | Entspricht dem `target`-Attribut des `<a>`-Tags.                                                                                       |                    `string`                    |              |
| `rel`        | Entspricht dem `rel`-Attribut des `<a>`-Tags.                                                                                          |                    `string`                    |              |
| `extraProps` | Zusätzliche Eigenschaften des Menüelements.                                                                                           |                    `object`                    |              |
| `title`      | Tooltip-Text.                                                                                                                           |                    `string`                    |              |
| `className`  | Wert des `class`-HTML-Attributs.                                                                                                        |                    `string`                    |              |
| `items`      | Untermenüelemente.                                                                                                                      |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |              |
| `popupProps` | Eigenschaften des Untermenü-Popups.                                                                                                     |                    `string`                    |              |
| `path`       | Pfad der Indizes von der Wurzel zum aktuellen Element.                                                                                  |                   `number[]`                   |              |
| `closeMenu`  | Benutzerdefinierter `closeMenu`-Callback. Er kann anstelle des Schließens des Hauptmenüs aufgerufen werden und zum Schließen von Untermenüs vor dem Hauptmenü verwendet werden. |                  `() => void`                  |              |

### SwitcherProps

| Name        | Description                                                              |     Type     |
| :---------- | :----------------------------------------------------------------------- | :----------: |
| `onClick`   | Wird aufgerufen, wenn der Schalter angeklickt wird.                       | `() => void` |
| `onKeyDown` | Wird aufgerufen, wenn der Schalter fokussiert ist und eine Aktionstaste gedrückt wird. | `() => void` |