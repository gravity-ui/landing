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

Sie können einem `DropdownMenu`-Element benutzerdefinierte Symbole mit der `iconStart`- oder `iconEnd`-Eigenschaft hinzufügen. Standardmäßig werden die `DropdownMenu`-Elemente ohne Symbole geliefert.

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
| `hideOnScroll`             | Gibt an, ob das Menü beim Scrollen eines übergeordneten Elements ausgeblendet werden soll.             |                     `boolean`                     |     `true`     |
| `children`                 | Benutzerdefinierter Inhalt im Menü-Popup.                                                               |                 `React.ReactNode`                 |                |

### DropdownMenuItem

Dieser Typ beschreibt einzelne Dropdown-Menüelemente.
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This component renders a menu that can be triggered by a button or other element.

It is a wrapper around the [Radix UI DropdownMenu](https://www.radix-ui.com/primitives/docs/components/dropdown-menu) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu. This can be a `DropdownMenuTrigger` and `DropdownMenuItem`s. |
| `modal` | `boolean` | `false` | When `true`, the dropdown menu will be a modal. This means that the rest of the UI will be inert until the dropdown menu is dismissed. |
| `open` | `boolean` | - | The open state of the dropdown menu. |
| `onOpenChange` | `(open: boolean) => void` | - | Callback fired when the open state of the dropdown menu changes. |
| `dir` | `'ltr' | 'rtl'` | - | The text direction of the dropdown menu. |
| `rootOptions` | `DropdownMenuRootProps` | - | Options for the Radix UI DropdownMenuRoot component. |

GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenuTrigger

This component renders the element that triggers the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenuTrigger](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenutrigger) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu trigger. |
| `asChild` | `boolean` | `false` | Change the underlying DOM node used for the trigger. |

GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenuContent

This component renders the content of the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenuContent](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenucontent) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu. |
| `side` | `'top' | 'bottom' | 'left' | 'right'` | `'bottom'` | The side of the trigger the dropdown menu should appear on. |
| `align` | `'start' | 'center' | 'end'` | `'start'` | The alignment of the dropdown menu with respect to the trigger. |
| `sideOffset` | `number` | `0` | The distance between the trigger and the dropdown menu. |
| `alignOffset` | `number` | `0` | The distance between the dropdown menu and the trigger when aligning. |
| `avoidCollisions` | `boolean` | `true` | Whether to avoid collisions with the viewport edges. |
| `collisionBoundary` | `Element | null` | `null` | The element to use as the collision boundary. |
| `collisionPadding` | `number` | `0` | The padding to use when avoiding collisions. |
| `arrowOffset` | `number` | `0` | The offset of the arrow. |
| `sticky` | `'normal' | 'always'` | `'normal'` | The sticky behavior of the dropdown menu. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the dropdown menu when it is detached from the trigger. |
| `updatePositionStrategy` | `'absolute' | 'fixed'` | `'absolute'` | The update position strategy for the dropdown menu. |
| `onPlaced` | `() => void` | - | Callback fired when the dropdown menu is placed. |
| `asChild` | `boolean` | `false` | Change the underlying DOM node used for the content. |

GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenuLabel

This component renders a label for a group of dropdown menu items.

It is a wrapper around the [Radix UI DropdownMenuLabel](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenulabel) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu label. |
| `inset` | `boolean` | `false` | Whether the label should be inset. |

GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenuSeparator

This component renders a separator between dropdown menu items.

It is a wrapper around the [Radix UI DropdownMenuSeparator](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenuseparator) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `inset` | `boolean` | `false` | Whether the separator should be inset. |

GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenuGroup

This component renders a group of dropdown menu items.

It is a wrapper around the [Radix UI DropdownMenuGroup](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenugroup) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu group. |

GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenuRadioGroup

This component renders a radio group within a dropdown menu.

It is a wrapper around the [Radix UI DropdownMenuRadioGroup](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenuradiogroup) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu radio group. |
| `value` | `string` | - | The currently selected value in the radio group. |
| `onValueChange` | `(value: string) => void` | - | Callback fired when the selected value changes. |

GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenuRadioItem

This component renders a radio item within a dropdown menu radio group.

It is a wrapper around the [Radix UI DropdownMenuRadioItem](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenuradioitem) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu radio item. |
| `value` | `string` | - | The value of the radio item. |
| `disabled` | `boolean` | `false` | Whether the radio item is disabled. |
| `asChild` | `boolean` | `false` | Change the underlying DOM node used for the radio item. |

GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenuCheckboxItem

This component renders a checkbox item within a dropdown menu.

It is a wrapper around the [Radix UI DropdownMenuCheckboxItem](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenucheckboxitem) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu checkbox item. |
| `checked` | `boolean` | - | Whether the checkbox is checked. |
| `onCheckedChange` | `(checked: boolean) => void` | - | Callback fired when the checked state changes. |
| `disabled` | `boolean` | `false` | Whether the checkbox item is disabled. |
| `asChild` | `boolean` | `false` | Change the underlying DOM node used for the checkbox item. |

GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenuSub

This component renders a nested dropdown menu.

It is a wrapper around the [Radix UI DropdownMenuSub](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenub) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the nested dropdown menu. |
| `open` | `boolean` | - | The open state of the nested dropdown menu. |
| `onOpenChange` | `(open: boolean) => void` | - | Callback fired when the open state of the nested dropdown menu changes. |

GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenuSubTrigger

This component renders the trigger for a nested dropdown menu.

It is a wrapper around the [Radix UI DropdownMenuSubTrigger](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenubtrigger) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the nested dropdown menu trigger. |
| `asChild` | `boolean` | `false` | Change the underlying DOM node used for the trigger. |

GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenuSubContent

This component renders the content of a nested dropdown menu.

It is a wrapper around the [Radix UI DropdownMenuSubContent](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenubcontent) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the nested dropdown menu. |
| `side` | `'top' | 'bottom' | 'left' | 'right'` | `'left'` | The side of the trigger the nested dropdown menu should appear on. |
| `align` | `'start' | 'center' | 'end'` | `'start'` | The alignment of the nested dropdown menu with respect to the trigger. |
| `sideOffset` | `number` | `0` | The distance between the trigger and the nested dropdown menu. |
| `alignOffset` | `number` | `0` | The distance between the nested dropdown menu and the trigger when aligning. |
| `avoidCollisions` | `boolean` | `true` | Whether to avoid collisions with the viewport edges. |
| `collisionBoundary` | `Element | null` | `null` | The element to use as the collision boundary. |
| `collisionPadding` | `number` | `0` | The padding to use when avoiding collisions. |
| `arrowOffset` | `number` | `0` | The offset of the arrow. |
| `sticky` | `'normal' | 'always'` | `'normal'` | The sticky behavior of the nested dropdown menu. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the nested dropdown menu when it is detached from the trigger. |
| `updatePositionStrategy` | `'absolute' | 'fixed'` | `'absolute'` | The update position strategy for the nested dropdown menu. |
| `onPlaced` | `() => void` | - | Callback fired when the nested dropdown menu is placed. |
| `asChild` | `boolean` | `false` | Change the underlying DOM node used for the content. |

GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenuArrow

This component renders an arrow for a dropdown menu.

It is a wrapper around the [Radix UI DropdownMenuArrow](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenuarrow) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `offset` | `number` | `0` | The offset of the arrow. |
| `width` | `number` | `10` | The width of the arrow. |
| `height` | `number` | `10` | The height of the arrow. |

GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenuShortcut

This component renders a shortcut for a dropdown menu item.

It is a wrapper around the [Radix UI DropdownMenuShortcut](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenushortcut) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the shortcut. |

GRAVITY_TRANSLATION_BLOCK_15_END
### DropdownMenuPortal

This component renders the dropdown menu in a portal.

It is a wrapper around the [Radix UI DropdownMenuPortal](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenuportal) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the portal. |
| `container` | `HTMLElement | null` | `null` | The container element to render the portal in. |

GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenuScrollArea

This component renders a scrollable area within a dropdown menu.

It is a wrapper around the [Radix UI DropdownMenuScrollArea](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenuscrollarea) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the scrollable area. |
| `type` | `'auto' | 'always' | 'scroll' | 'hover'` | `'auto'` | The type of scroll area. |
| `dir` | `'ltr' | 'rtl'` | - | The text direction of the scroll area. |
| `scrollHideDelay` | `number` | `0` | The delay before hiding the scrollbars. |
| `asChild` | `boolean` | `false` | Change the underlying DOM node used for the scroll area. |

GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenuSubContent

This component renders the content of a nested dropdown menu.

It is a wrapper around the [Radix UI DropdownMenuSubContent](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenubcontent) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the nested dropdown menu. |
| `side` | `'top' | 'bottom' | 'left' | 'right'` | `'left'` | The side of the trigger the nested dropdown menu should appear on. |
| `align` | `'start' | 'center' | 'end'` | `'start'` | The alignment of the nested dropdown menu with respect to the trigger. |
| `sideOffset` | `number` | `0` | The distance between the trigger and the nested dropdown menu. |
| `alignOffset` | `number` | `0` | The distance between the nested dropdown menu and the trigger when aligning. |
| `avoidCollisions` | `boolean` | `true` | Whether to avoid collisions with the viewport edges. |
| `collisionBoundary` | `Element | null` | `null` | The element to use as the collision boundary. |
| `collisionPadding` | `number` | `0` | The padding to use when avoiding collisions. |
| `arrowOffset` | `number` | `0` | The offset of the arrow. |
| `sticky` | `'normal' | 'always'` | `'normal'` | The sticky behavior of the nested dropdown menu. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the nested dropdown menu when it is detached from the trigger. |
| `updatePositionStrategy` | `'absolute' | 'fixed'` | `'absolute'` | The update position strategy for the nested dropdown menu. |
| `onPlaced` | `() => void` | - | Callback fired when the nested dropdown menu is placed. |
| `asChild` | `boolean` | `false` | Change the underlying DOM node used for the content. |

GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenuItem

This type describes individual dropdown menu items.

It is a wrapper around the [Radix UI DropdownMenuItem](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenuitem) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu item. |
| `disabled` | `boolean` | `false` | Whether the dropdown menu item is disabled. |
| `onSelect` | `(event: Event) => void` | - | Callback fired when the dropdown menu item is selected. |
| `asChild` | `boolean` | `false` | Change the underlying DOM node used for the item. |

GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenuContent

This component renders the content of the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenuContent](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenucontent) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu. |
| `side` | `'top' | 'bottom' | 'left' | 'right'` | `'bottom'` | The side of the trigger the dropdown menu should appear on. |
| `align` | `'start' | 'center' | 'end'` | `'start'` | The alignment of the dropdown menu with respect to the trigger. |
| `sideOffset` | `number` | `0` | The distance between the trigger and the dropdown menu. |
| `alignOffset` | `number` | `0` | The distance between the dropdown menu and the trigger when aligning. |
| `avoidCollisions` | `boolean` | `true` | Whether to avoid collisions with the viewport edges. |
| `collisionBoundary` | `Element | null` | `null` | The element to use as the collision boundary. |
| `collisionPadding` | `number` | `0` | The padding to use when avoiding collisions. |
| `arrowOffset` | `number` | `0` | The offset of the arrow. |
| `sticky` | `'normal' | 'always'` | `'normal'` | The sticky behavior of the dropdown menu. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the dropdown menu when it is detached from the trigger. |
| `updatePositionStrategy` | `'absolute' | 'fixed'` | `'absolute'` | The update position strategy for the dropdown menu. |
| `onPlaced` | `() => void` | - | Callback fired when the dropdown menu is placed. |
| `asChild` | `boolean` | `false` | Change the underlying DOM node used for the content. |

GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenuLabel

This component renders a label for a group of dropdown menu items.

It is a wrapper around the [Radix UI DropdownMenuLabel](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenulabel) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu label. |
| `inset` | `boolean` | `false` | Whether the label should be inset. |

GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenuSeparator

This component renders a separator between dropdown menu items.

It is a wrapper around the [Radix UI DropdownMenuSeparator](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenuseparator) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `inset` | `boolean` | `false` | Whether the separator should be inset. |

GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenuGroup

This component renders a group of dropdown menu items.

It is a wrapper around the [Radix UI DropdownMenuGroup](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenugroup) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu group. |

GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenuRadioGroup

This component renders a radio group within a dropdown menu.

It is a wrapper around the [Radix UI DropdownMenuRadioGroup](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenuradiogroup) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu radio group. |
| `value` | `string` | - | The currently selected value in the radio group. |
| `onValueChange` | `(value: string) => void` | - | Callback fired when the selected value changes. |

GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenuRadioItem

This component renders a radio item within a dropdown menu radio group.

It is a wrapper around the [Radix UI DropdownMenuRadioItem](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenuradioitem) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu radio item. |
| `value` | `string` | - | The value of the radio item. |
| `disabled` | `boolean` | `false` | Whether the radio item is disabled. |
| `asChild` | `boolean` | `false` | Change the underlying DOM node used for the radio item. |

GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenuCheckboxItem

This component renders a checkbox item within a dropdown menu.

It is a wrapper around the [Radix UI DropdownMenuCheckboxItem](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenucheckboxitem) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu checkbox item. |
| `checked` | `boolean` | - | Whether the checkbox is checked. |
| `onCheckedChange` | `(checked: boolean) => void` | - | Callback fired when the checked state changes. |
| `disabled` | `boolean` | `false` | Whether the checkbox item is disabled. |
| `asChild` | `boolean` | `false` | Change the underlying DOM node used for the checkbox item. |

GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenuSub

This component renders a nested dropdown menu.

It is a wrapper around the [Radix UI DropdownMenuSub](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenub) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the nested dropdown menu. |
| `open` | `boolean` | - | The open state of the nested dropdown menu. |
| `onOpenChange` | `(open: boolean) => void` | - | Callback fired when the open state of the nested dropdown menu changes. |

GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenuSubTrigger

This component renders the trigger for a nested dropdown menu.

It is a wrapper around the [Radix UI DropdownMenuSubTrigger](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenubtrigger) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the nested dropdown menu trigger. |
| `asChild` | `boolean` | `false` | Change the underlying DOM node used for the trigger. |

GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenuSubContent

This component renders the content of a nested dropdown menu.

It is a wrapper around the [Radix UI DropdownMenuSubContent](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenubcontent) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the nested dropdown menu. |
| `side` | `'top' | 'bottom' | 'left' | 'right'` | `'left'` | The side of the trigger the nested dropdown menu should appear on. |
| `align` | `'start' | 'center' | 'end'` | `'start'` | The alignment of the nested dropdown menu with respect to the trigger. |
| `sideOffset` | `number` | `0` | The distance between the trigger and the nested dropdown menu. |
| `alignOffset` | `number` | `0` | The distance between the nested dropdown menu and the trigger when aligning. |
| `avoidCollisions` | `boolean` | `true` | Whether to avoid collisions with the viewport edges. |
| `collisionBoundary` | `Element | null` | `null` | The element to use as the collision boundary. |
| `collisionPadding` | `number` | `0` | The padding to use when avoiding collisions. |
| `arrowOffset` | `number` | `0` | The offset of the arrow. |
| `sticky` | `'normal' | 'always'` | `'normal'` | The sticky behavior of the nested dropdown menu. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the nested dropdown menu when it is detached from the trigger. |
| `updatePositionStrategy` | `'absolute' | 'fixed'` | `'absolute'` | The update position strategy for the nested dropdown menu. |
| `onPlaced` | `() => void` | - | Callback fired when the nested dropdown menu is placed. |
| `asChild` | `boolean` | `false` | Change the underlying DOM node used for the content. |

GRAVITY_TRANSLATION_BLOCK_29_END
### DropdownMenuArrow

This component renders an arrow for a dropdown menu.

It is a wrapper around the [Radix UI DropdownMenuArrow](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenuarrow) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `offset` | `number` | `0` | The offset of the arrow. |
| `width` | `number` | `10` | The width of the arrow. |
| `height` | `number` | `10` | The height of the arrow. |

GRAVITY_TRANSLATION_BLOCK_30_END
### DropdownMenuShortcut

This component renders a shortcut for a dropdown menu item.

It is a wrapper around the [Radix UI DropdownMenuShortcut](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenushortcut) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the shortcut. |

GRAVITY_TRANSLATION_BLOCK_31_END
### DropdownMenuPortal

This component renders the dropdown menu in a portal.

It is a wrapper around the [Radix UI DropdownMenuPortal](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenuportal) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the portal. |
| `container` | `HTMLElement | null` | `null` | The container element to render the portal in. |

GRAVITY_TRANSLATION_BLOCK_32_END
### DropdownMenuScrollArea

This component renders a scrollable area within a dropdown menu.

It is a wrapper around the [Radix UI DropdownMenuScrollArea](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#dropdownmenuscrollarea) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the scrollable area. |
| `type` | `'auto' | 'always' | 'scroll' | 'hover'` | `'auto'` | The type of scroll area. |
| `dir` | `'ltr' | 'rtl'` | - | The text direction of the scroll area. |
| `scrollHideDelay` | `number` | `0` | The delay before hiding the scrollbars. |
| `asChild` | `boolean` | `false` | Change the underlying DOM node used for the scroll area. |

GRAVITY_TRANSLATION_BLOCK_33_END

| Name         | Beschreibung                                                                                                                            |                      Typ                      | Standardwert |
| :----------- | :-------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :----------: |
| `text`       | Inhalt des Menüelements.                                                                                                                |               `React.ReactNode`                |              |
| `action`     | Klick-Handler für Menüelemente. Er erhält Parameter von der übergeordneten Dropdown-Menükomponente (sowohl `event` als auch `data`).       | `(event: React.MouseEvent, data: any) => void` |              |
| `iconStart`  | Symbol des Menüelements vor dem Inhalt.                                                                                                 |               `React.ReactNode`                |              |
| `iconEnd`    | Symbol des Menüelements nach dem Inhalt. Wird ignoriert, wenn das Element ein Untermenü hat.                                            |               `React.ReactNode`                |              |
| `hidden`     | Bestimmt, ob das Element ausgeblendet ist.                                                                                             |                   `boolean`                    |              |
| `disabled`   | Bestimmt, ob das Element deaktiviert ist.                                                                                              |                   `boolean`                    |              |
| `href`       | Ein Menüelement mit dieser Eigenschaft wird zu einem Link zur angegebenen Stelle.                                                       |                    `string`                    |              |
| `target`     | Entspricht dem `target`-Attribut des `<a>`-Tags.                                                                                        |                    `string`                    |              |
| `rel`        | Entspricht dem `rel`-Attribut des `<a>`-Tags.                                                                                           |                    `string`                    |              |
| `extraProps` | Zusätzliche Eigenschaften des Menüelements.                                                                                           |                    `object`                    |              |
| `title`      | Tooltip-Text.                                                                                                                           |                    `string`                    |              |
| `className`  | Wert des `class`-HTML-Attributs.                                                                                                        |                    `string`                    |              |
| `items`      | Untermenüelemente.                                                                                                                      |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |              |
| `popupProps` | Eigenschaften des Untermenü-Popups.                                                                                                    |                    `string`                    |              |
| `path`       | Pfad der Indizes von der Wurzel zum aktuellen Element.                                                                                  |                   `number[]`                   |              |
| `closeMenu`  | Benutzerdefinierter `closeMenu`-Callback. Er kann anstelle des Schließens des Hauptmenüs aufgerufen werden und zum Schließen von Untermenüs vor dem Hauptmenü verwendet werden. |                  `() => void`                  |              |

### SwitcherProps

| Name        | Description                                                              |     Type     |
| :---------- | :----------------------------------------------------------------------- | :----------: |
| `onClick`   | Wird aufgerufen, wenn der Schalter angeklickt wird.                       | `() => void` |
| `onKeyDown` | Wird aufgerufen, wenn der Schalter fokussiert ist und eine Aktionstaste gedrückt wird. | `() => void` |