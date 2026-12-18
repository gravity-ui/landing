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

Um den Menüschalter zu konfigurieren, verwenden Sie die `renderSwitcher`-Eigenschaft. Dies kann jede Funktion sein, die eine React-Komponente zurückgibt (oder `(props: SwitcherProps) => React.ReactNode` in TypeScript-Begriffen, siehe [`SwitcherProps`](#switcherprops) unten). Standardmäßig ist der Menüschalter ein Button mit dem Ellipsen-Symbol (**⋯**).

GRAVITY_TRANSLATION_BLOCK_7_END

GRAVITY_TRANSLATION_BLOCK_8_END

Das obige Beispiel ist vereinfacht, um die Idee eines anpassbaren Menüschalters zu demonstrieren. In einer realen Anwendung wird generell empfohlen, dass der klickbare Menüschalter eine Komponente ist, die mit der Tastatur und anderen assistiven Technologien zugänglich ist, wie z. B. ein Button.

## Benutzerdefinierte Symbole

Sie können benutzerdefinierte Symbole zu einem `DropdownMenu`-Element hinzufügen, indem Sie die Eigenschaften `iconStart` oder `iconEnd` verwenden. Standardmäßig werden die `DropdownMenu`-Elemente ohne Symbole geliefert.

Sie können das Symbol des Menüschalters mit den `renderSwitcher`-Eigenschaften des `DropdownMenu` ändern. Standardmäßig ist der Menüschalter ein Button mit dem Ellipsen-Symbol (**⋯**).

GRAVITY_TRANSLATION_BLOCK_9_END

GRAVITY_TRANSLATION_BLOCK_10_END

## Eigenschaften

| Name                       | Beschreibung                                                                                             |                        Typ                        |    Standard    |
| :------------------------- | :------------------------------------------------------------------------------------------------------- | :-------------------------------------------------: | :------------: |
| `items`                    | Array von Elementen. Verschachtelte Arrays von Elementen stellen visuell getrennte Gruppen dar.         | `(DropdownMenuItem \| DropdownMenuItem[])[] \| []` |                |
| `data`                     | Eine Nutzlast, die an die Aktionen übergeben wird, die vom Menü aus aufgerufen werden. (Dies kann für Kontextmenüs nützlich sein.) |                       `any`                       |                |
| `icon`                     | Symbol des Standard-`switcher`.                                                                          |                 `React.ReactNode`                 | Ellipsis-Symbol |
| `size`                     | Gilt sowohl für den Standard-`switcher` als auch für das Menü.                                           |            `'s' \| 'm' \| 'l' \| 'xl'`            |     `'m'`     |
| `disabled`                 | Wenn diese Eigenschaft auf `true` gesetzt ist, wird der `switcher`-Button deaktiviert und das Menü kann nicht geöffnet werden. |                     `boolean`                     |                |
| `renderSwitcher`           | Renderfunktion für die Menü-Umschaltsteuerung.                                                           |                 `React.ReactNode`                 |                |
| `switcherWrapperClassName` | Wert für die `className`-Eigenschaft der übergeordneten Komponente des `switcher`.                       |                      `string`                      |                |
| `defaultSwitcherProps`     | Standard-`switcher`-Eigenschaften.                                                                       |                   `ButtonProps`                   |                |
| `defaultSwitcherClassName` | Wert für die `className`-Eigenschaft des Standard-`switcher`.                                            |                      `string`                      |                |
| `menuProps`                | Überschreibt die Standard-Dropdown-Menü-Popup-Eigenschaften.                                             |                    `MenuProps`                    |                |
| `popupProps`               | Überschreibt die Standard-Popup-Eigenschaften.                                                           |                    `PopupProps`                    |                |
| `open`                     | Schaltet die Sichtbarkeit des Dropdown-Menüs um.                                                         |                     `boolean`                     |                |
| `onOpenToggle`             | Wird aufgerufen, wenn das Menü geöffnet oder geschlossen wird.                                           |                    `() => void`                    |                |
| `onSwitcherClick`          | Wird aufgerufen, wenn der `switcher` geklickt wird.                                                      |       `React.MouseEventHandler<HTMLElement>`       |                |
| `hideOnScroll`             | Gibt an, ob das Menü beim Scrollen eines übergeordneten Elements ausgeblendet werden soll.             |                     `boolean`                     |     `true`     |
| `children`                 | Benutzerdefinierter Inhalt im Menü-Popup.                                                               |                 `React.ReactNode`                 |                |

### DropdownMenuItem

Dieser Typ beschreibt einzelne Dropdown-Menüelemente.
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This component renders a dropdown menu. It accepts an array of `DropdownMenuItem` objects as its `items` prop.

```jsx
<DropdownMenu
  items={[
    { label: 'Item 1', onClick: () => console.log('Item 1 clicked') },
    { label: 'Item 2', onClick: () => console.log('Item 2 clicked') },
    { label: 'Item 3', onClick: () => console.log('Item 3 clicked') },
  ]}
/>
```
### DropdownMenu

Diese Komponente rendert ein Dropdown-Menü. Sie akzeptiert ein Array von `DropdownMenuItem`-Objekten als `items`-Prop.

```jsx
<DropdownMenu
  items={[
    { label: 'Element 1', onClick: () => console.log('Element 1 geklickt') },
    { label: 'Element 2', onClick: () => console.log('Element 2 geklickt') },
    { label: 'Element 3', onClick: () => console.log('Element 3 geklickt') },
  ]}
/>
```
GRAVITY_TRANSLATION_BLOCK_2_END
### Props

| Name | Type | Description | Default |
|---|---|---|---|
| `items` | `DropdownMenuItem[]` | An array of `DropdownMenuItem` objects to display in the dropdown. | `[]` |
| `align` | `'left' | 'right'` | The alignment of the dropdown menu. | `'left'` |
| `closeOnSelect` | `boolean` | Whether to close the dropdown when an item is selected. | `true` |
| `disabled` | `boolean` | Whether the dropdown is disabled. | `false` |
| `icon` | `React.ReactNode` | An optional icon to display next to the dropdown trigger. | `null` |
| `label` | `React.ReactNode` | The label to display for the dropdown trigger. | `null` |
| `onOpen` | `() => void` | Callback function to be called when the dropdown is opened. | `() => {}` |
| `onClose` | `() => void` | Callback function to be called when the dropdown is closed. | `() => {}` |
| `open` | `boolean` | Controls whether the dropdown is open or closed. | `false` |
| `trigger` | `React.ReactNode` | A custom trigger element for the dropdown. If not provided, a default button will be rendered. | `null` |
### Props

| Name | Typ | Beschreibung | Standard |
|---|---|---|---|
| `items` | `DropdownMenuItem[]` | Ein Array von `DropdownMenuItem`-Objekten, die im Dropdown angezeigt werden sollen. | `[]` |
| `align` | `'left' | 'right'` | Die Ausrichtung des Dropdown-Menüs. | `'left'` |
| `closeOnSelect` | `boolean` | Ob das Dropdown geschlossen werden soll, wenn ein Element ausgewählt wird. | `true` |
| `disabled` | `boolean` | Ob das Dropdown deaktiviert ist. | `false` |
| `icon` | `React.ReactNode` | Ein optionales Symbol, das neben dem Dropdown-Auslöser angezeigt wird. | `null` |
| `label` | `React.ReactNode` | Die Beschriftung, die für den Dropdown-Auslöser angezeigt werden soll. | `null` |
| `onOpen` | `() => void` | Callback-Funktion, die aufgerufen wird, wenn das Dropdown geöffnet wird. | `() => {}` |
| `onClose` | `() => void` | Callback-Funktion, die aufgerufen wird, wenn das Dropdown geschlossen wird. | `() => {}` |
| `open` | `boolean` | Steuert, ob das Dropdown geöffnet oder geschlossen ist. | `false` |
| `trigger` | `React.ReactNode` | Ein benutzerdefiniertes Auslöseelement für das Dropdown. Wenn nicht angegeben, wird ein Standardbutton gerendert. | `null` |
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenuItem

| Name | Type | Description | Default |
|---|---|---|---|
| `label` | `React.ReactNode` | The text or element to display for the menu item. | `null` |
| `onClick` | `() => void` | Callback function to be called when the menu item is clicked. | `() => {}` |
| `disabled` | `boolean` | Whether the menu item is disabled. | `false` |
| `icon` | `React.ReactNode` | An optional icon to display next to the menu item. | `null` |
| `danger` | `boolean` | Whether the menu item represents a dangerous action (e.g., delete). | `false` |
### DropdownMenuItem

| Name | Typ | Beschreibung | Standard |
|---|---|---|---|
| `label` | `React.ReactNode` | Der Text oder das Element, das für das Menüelement angezeigt werden soll. | `null` |
| `onClick` | `() => void` | Callback-Funktion, die aufgerufen wird, wenn das Menüelement angeklickt wird. | `() => {}` |
| `disabled` | `boolean` | Ob das Menüelement deaktiviert ist. | `false` |
| `icon` | `React.ReactNode` | Ein optionales Symbol, das neben dem Menüelement angezeigt werden soll. | `null` |
| `danger` | `boolean` | Ob das Menüelement eine gefährliche Aktion darstellt (z. B. Löschen). | `false` |
GRAVITY_TRANSLATION_BLOCK_4_END

| Name         | Beschreibung                                                                                                                               |         Typ          | Standard |
| :----------- | :----------------------------------------------------------------------------------------------------------------------------------------- | :------------------: | :------: |
| `text`       | Inhalt des Menüelements.                                                                                                                   |   `React.ReactNode`  |          |
| `action`     | Klick-Handler für Menüelemente. Er erhält Parameter von der übergeordneten Dropdown-Menükomponente (sowohl `event` als auch `data`).          | `(event: React.MouseEvent, data: any) => void` |          |
| `iconStart`  | Symbol des Menüelements vor dem Inhalt.                                                                                                    |   `React.ReactNode`  |          |
| `iconEnd`    | Symbol des Menüelements nach dem Inhalt. Wird ignoriert, wenn das Element ein Untermenü hat.                                               |   `React.ReactNode`  |          |
| `hidden`     | Bestimmt, ob das Element ausgeblendet wird.                                                                                               |      `boolean`       |          |
| `disabled`   | Bestimmt, ob das Element deaktiviert ist.                                                                                                  |      `boolean`       |          |
| `href`       | Ein Menüelement mit dieser Eigenschaft wird zu einem Link zur angegebenen Stelle.                                                          |      `string`        |          |
| `target`     | Entspricht dem `target`-Attribut des `<a>`-Tags.                                                                                           |      `string`        |          |
| `rel`        | Entspricht dem `rel`-Attribut des `<a>`-Tags.                                                                                              |      `string`        |          |
| `extraProps` | Zusätzliche Eigenschaften des Menüelements.                                                                                                |      `object`        |          |
| `title`      | Tooltip-Text.                                                                                                                              |      `string`        |          |
| `className`  | Wert des `class`-HTML-Attributs.                                                                                                           |      `string`        |          |
| `items`      | Untermenüelemente.                                                                                                                         | `(DropdownMenuItem \| DropdownMenuItem[])[]` |          |
| `popupProps` | Eigenschaften des Untermenü-Popups.                                                                                                        |      `string`        |          |
| `path`       | Pfad der Indizes von der Wurzel zum aktuellen Element.                                                                                     |     `number[]`       |          |
| `closeMenu`  | Benutzerdefinierter `closeMenu`-Callback. Er kann anstelle des Schließens des Hauptmenüs aufgerufen werden und zum Schließen von Untermenüs vor dem Hauptmenü verwendet werden. |     `() => void`     |          |

### SwitcherProps

| Name        | Description                                                              |     Type     |
| :---------- | :----------------------------------------------------------------------- | :----------: |
| `onClick`   | Wird aufgerufen, wenn der Schalter angeklickt wird.                       | `() => void` |
| `onKeyDown` | Wird aufgerufen, wenn der Schalter fokussiert ist und eine Aktionstaste gedrückt wird. | `() => void` |