Die Dropdown-Menü-Komponente bietet Gruppierung von Elementen, Untermenüs und einen anpassbaren Schalter. Die Dropdown-Menü-Elemente werden mit der `items`-Eigenschaft konfiguriert. Standardmäßig ist der Menüschalter ein Button mit dem Ellipsen-Symbol (**⋯**), der mit der `renderSwitcher`-Eigenschaft überschrieben werden kann.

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

Das obige Beispiel ist stark vereinfacht, um die Idee eines anpassbaren Menüschalters zu demonstrieren. In einer realen Anwendung wird generell empfohlen, dass der klickbare Menüschalter eine Komponente ist, die mit der Tastatur und anderen assistiven Technologien zugänglich ist, wie z. B. ein Button.

## Benutzerdefinierte Symbole

Sie können einem `DropdownMenu`-Element benutzerdefinierte Symbole mit der `iconStart`- oder `iconEnd`-Eigenschaft hinzufügen. Standardmäßig werden die `DropdownMenu`-Elemente ohne Symbole geliefert.

Sie können das Symbol des Menüschalters mit den `renderSwitcher`-Eigenschaften des `DropdownMenu` ändern. Standardmäßig ist der Menüschalter ein Button mit dem Ellipsen-Symbol (**⋯**).

GRAVITY_TRANSLATION_BLOCK_9_END

GRAVITY_TRANSLATION_BLOCK_10_END

## Eigenschaften

| Name                       | Beschreibung                                                                                                                             |                        Typ                        |    Standard    |
| :------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------: | :------------: |
| `items`                    | Array von Elementen. Verschachtelte Arrays von Elementen stellen visuell getrennte Gruppen dar.                                          | `(DropdownMenuItem \| DropdownMenuItem[])[] \| []` |                |
| `data`                     | Eine Nutzlast, die an die Aktionen übergeben wird, die vom Menü aus aufgerufen werden. (Dies kann für Kontextmenüs nützlich sein.)          |                       `any`                       |                |
| `icon`                     | Symbol des Standard-`switcher`.                                                                                                          |                  `React.ReactNode`                  | Ellipsis-Symbol |
| `size`                     | Gilt sowohl für den Standard-`switcher` als auch für das Menü.                                                                           |              `'s' \| 'm' \| 'l' \| 'xl'`              |     `'m'`     |
| `disabled`                 | Wenn diese Eigenschaft auf `true` gesetzt ist, wird die `switcher`-Schaltfläche deaktiviert und das Menü kann nicht geöffnet werden. |                    `boolean`                    |                |
| `renderSwitcher`           | Renderfunktion für die Menü-Umschaltsteuerung.                                                                                           |                  `React.ReactNode`                  |                |
| `switcherWrapperClassName` | Wert für die `className`-Eigenschaft der übergeordneten Komponente des `switcher`.                                                       |                      `string`                      |                |
| `defaultSwitcherProps`     | Standard-`switcher`-Eigenschaften.                                                                                                       |                   `ButtonProps`                   |                |
| `defaultSwitcherClassName` | Wert für die `className`-Eigenschaft des Standard-`switcher`.                                                                            |                      `string`                      |                |
| `menuProps`                | Überschreibt die Standardeigenschaften des Dropdown-Menü-Popups.                                                                         |                    `MenuProps`                    |                |
| `popupProps`               | Überschreibt die Standard-Popup-Eigenschaften.                                                                                           |                    `PopupProps`                    |                |
| `open`                     | Steuert die Sichtbarkeit des Dropdown-Menüs.                                                                                             |                    `boolean`                    |                |
| `onOpenToggle`             | Wird aufgerufen, wenn das Menü geöffnet oder geschlossen wird.                                                                            |                    `() => void`                    |                |
| `onSwitcherClick`          | Wird aufgerufen, wenn der `switcher` angeklickt wird.                                                                                    |           `React.MouseEventHandler<HTMLElement>`            |                |
| `hideOnScroll`             | Gibt an, ob das Menü beim Scrollen eines übergeordneten Elements ausgeblendet werden soll.                                              |                    `boolean`                    |     `true`     |
| `children`                 | Benutzerdefinierter Inhalt im Menü-Popup.                                                                                               |                  `React.ReactNode`                  |                |

### DropdownMenuItem

Dieser Typ beschreibt einzelne Dropdown-Menüelemente.
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This component renders a menu of `DropdownMenuItem` components.
GRAVITY_TRANSLATION_BLOCK_2_END
It is a wrapper around the [React Aria Dropdown](https://react-spectrum.adobe.com/react-aria/Dropdown.html) component.
GRAVITY_TRANSLATION_BLOCK_3_END
### Props

The `DropdownMenu` component accepts the following props:

| Prop | Type | Description | Default |
|---|---|---|---|
| `children` | `React.ReactNode` | The content of the dropdown menu. This should be a list of `DropdownMenuItem` components. | |
| `isOpen` | `boolean` | Whether the dropdown menu is open. | `false` |
| `onOpenChange` | `(isOpen: boolean) => void` | Callback fired when the open state of the dropdown menu changes. | |
| `trigger` | `React.ReactElement` | The element that triggers the dropdown menu to open. This can be any React element, but is typically a `Button` or `Text`. | |
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenuItem

This type describes individual dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_5_END
### Props

The `DropdownMenuItem` component accepts the following props:

| Prop | Type | Description | Default |
|---|---|---|---|
| `children` | `React.ReactNode` | The content of the dropdown menu item. | |
| `onSelect` | `() => void` | Callback fired when the dropdown menu item is selected. | |
| `isDisabled` | `boolean` | Whether the dropdown menu item is disabled. | `false` |
| `href` | `string` | If provided, the dropdown menu item will render as a link. | |
GRAVITY_TRANSLATION_BLOCK_6_END
### Example

```jsx
import { DropdownMenu, DropdownMenuItem } from '@your-ui-library/dropdown';
import { Button } from '@your-ui-library/button';
import { useState } from 'react';

function MyDropdown() {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
  };

  const handleSelect = (item: string) => {
    console.log(`Selected: ${item}`);
    setIsOpen(false); // Close the dropdown after selection
  };

  return (
    <DropdownMenu
      isOpen={isOpen}
      onOpenChange={handleOpenChange}
      trigger={<Button>Open Menu</Button>}
    >
      <DropdownMenuItem onSelect={() => handleSelect('Option 1')}>
        Option 1
      </DropdownMenuItem>
      <DropdownMenuItem onSelect={() => handleSelect('Option 2')}>
        Option 2
      </DropdownMenuItem>
      <DropdownMenuItem isDisabled onSelect={() => handleSelect('Disabled Option')}>
        Disabled Option
      </DropdownMenuItem>
      <DropdownMenuItem href="/some-link">
        Link Option
      </DropdownMenuItem>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_7_END

| Name         | Beschreibung                                                                                                                                                           |                      Typ                      | Standard |
| :----------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :------: |
| `text`       | Inhalt des Menüelements.                                                                                                                                               |               `React.ReactNode`                |          |
| `action`     | Klick-Handler für Menüelemente. Er erhält Parameter von der übergeordneten Dropdown-Menükomponente (sowohl `event` als auch `data`).                                    | `(event: React.MouseEvent, data: any) => void` |          |
| `iconStart`  | Symbol des Menüelements vor dem Inhalt.                                                                                                                                |               `React.ReactNode`                |          |
| `iconEnd`    | Symbol des Menüelements nach dem Inhalt. Wird ignoriert, wenn das Element ein Untermenü hat.                                                                           |               `React.ReactNode`                |          |
| `hidden`     | Bestimmt, ob das Element ausgeblendet wird.                                                                                                                           |                   `boolean`                    |          |
| `disabled`   | Bestimmt, ob das Element deaktiviert ist.                                                                                                                             |                   `boolean`                    |          |
| `href`       | Ein Menüelement mit dieser Eigenschaft wird zu einem Link zur angegebenen Stelle.                                                                                      |                    `string`                    |          |
| `target`     | Entspricht dem `target`-Attribut des `<a>`-Tags.                                                                                                                       |                    `string`                    |          |
| `rel`        | Entspricht dem `rel`-Attribut des `<a>`-Tags.                                                                                                                          |                    `string`                    |          |
| `extraProps` | Zusätzliche Eigenschaften des Menüelements.                                                                                                                          |                    `object`                    |          |
| `title`      | Tooltip-Text.                                                                                                                                                          |                    `string`                    |          |
| `className`  | Wert des `class`-HTML-Attributs.                                                                                                                                       |                    `string`                    |          |
| `items`      | Untermenüelemente.                                                                                                                                                    |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |          |
| `popupProps` | Eigenschaften des Untermenü-Popups.                                                                                                                                   |                    `string`                    |          |
| `path`       | Pfad der Indizes von der Wurzel bis zum aktuellen Element.                                                                                                             |                   `number[]`                   |          |
| `closeMenu`  | Benutzerdefinierter `closeMenu`-Callback. Er kann anstelle des Schließens des Hauptmenüs aufgerufen werden und zum Schließen von Untermenüs vor dem Hauptmenü verwendet werden. |                  `() => void`                  |          |

### SwitcherProps

| Name        | Description                                                              |     Type     |
| :---------- | :----------------------------------------------------------------------- | :----------: |
| `onClick`   | Wird aufgerufen, wenn der Schalter angeklickt wird.                       | `() => void` |
| `onKeyDown` | Wird aufgerufen, wenn der Schalter fokussiert ist und eine Aktionstaste gedrückt wird. | `() => void` |