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
| `menuProps`                | Überschreibt die Standard-Popup-Eigenschaften des Dropdown-Menüs.                                         |                    `MenuProps`                    |                |
| `popupProps`               | Überschreibt die Standard-Popup-Eigenschaften.                                                           |                    `PopupProps`                    |                |
| `open`                     | Schaltet die Sichtbarkeit des Dropdown-Menüs um.                                                         |                     `boolean`                     |                |
| `onOpenToggle`             | Wird aufgerufen, wenn das Menü geöffnet oder geschlossen wird.                                           |                    `() => void`                    |                |
| `onSwitcherClick`          | Wird aufgerufen, wenn der `switcher` angeklickt wird.                                                    |       `React.MouseEventHandler<HTMLElement>`       |                |
| `hideOnScroll`             | Gibt an, ob das Menü beim Scrollen eines übergeordneten Elements ausgeblendet werden soll.              |                     `boolean`                     |     `true`     |
| `children`                 | Benutzerdefinierter Inhalt im Menü-Popup.                                                               |                 `React.ReactNode`                 |                |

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

#### Props

| Prop | Type | Description | Default |
|---|---|---|---|
| `items` | `DropdownMenuItem[]` | An array of `DropdownMenuItem` objects to render in the menu. | `[]` |
| `trigger` | `React.ReactNode` | The element that will trigger the dropdown menu to open. | `null` |
| `align` | `'left' | 'right'` | The alignment of the dropdown menu relative to the trigger. | `'left'` |
| `open` | `boolean` | Controls whether the dropdown menu is open or closed. | `false` |
| `onOpenChange` | `(open: boolean) => void` | Callback function that is called when the open state of the dropdown menu changes. | `() => {}` |
| `closeOnSelect` | `boolean` | If `true`, the dropdown menu will close when an item is selected. | `true` |
| `className` | `string` | Optional CSS class name to apply to the dropdown menu container. | `''` |
| `overlayClassName` | `string` | Optional CSS class name to apply to the dropdown menu overlay. | `''` |
| `arrowClassName` | `string` | Optional CSS class name to apply to the dropdown menu arrow. | `''` |
| `arrowStyle` | `React.CSSProperties` | Optional inline styles to apply to the dropdown menu arrow. | `{}` |
| `arrowSize` | `number` | The size of the dropdown menu arrow. | `8` |
| `arrowOffset` | `number` | The offset of the dropdown menu arrow from the trigger. | `0` |
| `offset` | `number` | The offset of the dropdown menu from the trigger. | `4` |
| `placement` | `'top' | 'bottom' | 'left' | 'right'` | The placement of the dropdown menu relative to the trigger. | `'bottom'` |
| `modifiers` | `Array<import('@popperjs/core').Modifier<any, any>>` | Popper.js modifiers to customize the dropdown menu's positioning. | `[]` |
| `popperOptions` | `import('@popperjs/core').Options` | Popper.js options to customize the dropdown menu's behavior. | `{}` |
| `children` | `React.ReactNode` | Can be used as an alternative to `items` for more complex menu structures. | `null` |

GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenu

Diese Komponente rendert ein Menü, das durch eine Schaltfläche oder ein anderes Element ausgelöst werden kann.

```jsx
<DropdownMenu
  trigger={<Button>Menü öffnen</Button>}
  items={[
    { label: 'Element 1', onClick: () => console.log('Element 1 geklickt') },
    { label: 'Element 2', onClick: () => console.log('Element 2 geklickt') },
    { label: 'Element 3', onClick: () => console.log('Element 3 geklickt') },
  ]}
/>
```

#### Props

| Prop | Typ | Beschreibung | Standard |
|---|---|---|---|
| `items` | `DropdownMenuItem[]` | Ein Array von `DropdownMenuItem`-Objekten, die im Menü gerendert werden sollen. | `[]` |
| `trigger` | `React.ReactNode` | Das Element, das das Dropdown-Menü zum Öffnen auslöst. | `null` |
| `align` | `'left' | 'right'` | Die Ausrichtung des Dropdown-Menüs relativ zum Auslöser. | `'left'` |
| `open` | `boolean` | Steuert, ob das Dropdown-Menü geöffnet oder geschlossen ist. | `false` |
| `onOpenChange` | `(open: boolean) => void` | Callback-Funktion, die aufgerufen wird, wenn sich der Öffnungsstatus des Dropdown-Menüs ändert. | `() => {}` |
| `closeOnSelect` | `boolean` | Wenn `true`, schließt sich das Dropdown-Menü, wenn ein Element ausgewählt wird. | `true` |
| `className` | `string` | Optionale CSS-Klassenname, der auf den Container des Dropdown-Menüs angewendet werden soll. | `''` |
| `overlayClassName` | `string` | Optionaler CSS-Klassenname, der auf die Überlagerung des Dropdown-Menüs angewendet werden soll. | `''` |
| `arrowClassName` | `string` | Optionaler CSS-Klassenname, der auf den Pfeil des Dropdown-Menüs angewendet werden soll. | `''` |
| `arrowStyle` | `React.CSSProperties` | Optionale Inline-Stile, die auf den Pfeil des Dropdown-Menüs angewendet werden sollen. | `{}` |
| `arrowSize` | `number` | Die Größe des Pfeils des Dropdown-Menüs. | `8` |
| `arrowOffset` | `number` | Der Abstand des Pfeils des Dropdown-Menüs vom Auslöser. | `0` |
| `offset` | `number` | Der Abstand des Dropdown-Menüs vom Auslöser. | `4` |
| `placement` | `'top' | 'bottom' | 'left' | 'right'` | Die Platzierung des Dropdown-Menüs relativ zum Auslöser. | `'bottom'` |
| `modifiers` | `Array<import('@popperjs/core').Modifier<any, any>>` | Popper.js-Modifikatoren zur Anpassung der Positionierung des Dropdown-Menüs. | `[]` |
| `popperOptions` | `import('@popperjs/core').Options` | Popper.js-Optionen zur Anpassung des Verhaltens des Dropdown-Menüs. | `{}` |
| `children` | `React.ReactNode` | Kann als Alternative zu `items` für komplexere Menüstrukturen verwendet werden. | `null` |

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