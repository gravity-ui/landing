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
| `children` | `React.ReactNode` | - | The content of the dropdown menu. This can be a `DropdownMenu.Trigger` and `DropdownMenu.Content`. |
| `modal` | `boolean` | `false` | Whether the dropdown menu should be modal. |
| `open` | `boolean` | - | Whether the dropdown menu is open. |
| `onOpenChange` | `(open: boolean) => void` | - | Callback fired when the dropdown menu is opened or closed. |
| `dir` | `'ltr' | 'rtl'` | - | The text direction of the dropdown menu. |
| `onCloseAutoFocus` | `(event: Event) => void` | - | Callback fired when the dropdown menu is closed. |
| `onEscapeKeyDown` | `(event: KeyboardEvent) => void` | - | Callback fired when the escape key is pressed. |
| `onPointerDownOutside` | `(event: Event) => void` | - | Callback fired when a pointer event occurs outside the dropdown menu. |
| `onFocusOutside` | `(event: Event) => void` | - | Callback fired when a focus event occurs outside the dropdown menu. |
| `onInteractOutside` | `(event: Event) => void` | - | Callback fired when an interaction event occurs outside the dropdown menu. |
| `id` | `string` | - | The ID of the dropdown menu. |
| `ariaLabel` | `string` | - | The ARIA label of the dropdown menu. |
| `container` | `HTMLElement` | - | The container element for the dropdown menu. |
| `preventScroll` | `boolean` | `false` | Whether to prevent scrolling when the dropdown menu is open. |
| `side` | `'top' | 'bottom' | 'left' | 'right'` | `'bottom'` | The side of the trigger element to which the dropdown menu should be aligned. |
| `sideOffset` | `number` | `0` | The offset in pixels from the trigger element. |
| `align` | `'start' | 'center' | 'end'` | `'start'` | The alignment of the dropdown menu with respect to the trigger element. |
| `alignOffset` | `number` | `0` | The offset in pixels from the trigger element for alignment. |
| `arrowOffset` | `number` | `0` | The offset in pixels for the arrow. |
| `collisionBoundary` | `Element | null` | `null` | The boundary element for collision detection. |
| `collisionPadding` | `number` | `0` | The padding for collision detection. |
| `sticky` | `'always' | 'partial'` | `'partial'` | Whether the dropdown menu should be sticky. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the dropdown menu when it is detached. |
| `updatePositionStrategy` | `'absolute' | 'fixed'` | `'absolute'` | The strategy for updating the position of the dropdown menu. |
| `middlewares` | `Array<Middleware>` | - | An array of middlewares to customize the positioning of the dropdown menu. |
| `style` | `React.CSSProperties` | - | The inline styles for the dropdown menu. |
| `className` | `string` | - | The CSS class name for the dropdown menu. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu` will be rendered as a primitive element. |

### DropdownMenu.Trigger

This component renders the trigger element for the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.Trigger](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#trigger) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the trigger element. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.Trigger` will be rendered as a primitive element. |

### DropdownMenu.Content

This component renders the content of the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.Content](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#content) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.Content` will be rendered as a primitive element. |
| `forceMount` | `boolean` | `false` | Whether to force mounting the content. |
| `side` | `'top' | 'bottom' | 'left' | 'right'` | `'bottom'` | The side of the trigger element to which the dropdown menu should be aligned. |
| `sideOffset` | `number` | `0` | The offset in pixels from the trigger element. |
| `align` | `'start' | 'center' | 'end'` | `'start'` | The alignment of the dropdown menu with respect to the trigger element. |
| `alignOffset` | `number` | `0` | The offset in pixels from the trigger element for alignment. |
| `arrowOffset` | `number` | `0` | The offset in pixels for the arrow. |
| `collisionBoundary` | `Element | null` | `null` | The boundary element for collision detection. |
| `collisionPadding` | `number` | `0` | The padding for collision detection. |
| `sticky` | `'always' | 'partial'` | `'partial'` | Whether the dropdown menu should be sticky. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the dropdown menu when it is detached. |
| `updatePositionStrategy` | `'absolute' | 'fixed'` | `'absolute'` | The strategy for updating the position of the dropdown menu. |
| `middlewares` | `Array<Middleware>` | - | An array of middlewares to customize the positioning of the dropdown menu. |
| `style` | `React.CSSProperties` | - | The inline styles for the dropdown menu content. |
| `className` | `string` | - | The CSS class name for the dropdown menu content. |

### DropdownMenu.Item

This component renders an individual item in the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.Item](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#item) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu item. |
| `disabled` | `boolean` | `false` | Whether the dropdown menu item is disabled. |
| `onSelect` | `(event: Event) => void` | - | Callback fired when the dropdown menu item is selected. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.Item` will be rendered as a primitive element. |

### DropdownMenu.CheckboxItem

This component renders a checkbox item in the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.CheckboxItem](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#checkboxitem) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the checkbox item. |
| `checked` | `boolean` | - | Whether the checkbox is checked. |
| `onCheckedChange` | `(checked: boolean) => void` | - | Callback fired when the checked state of the checkbox changes. |
| `disabled` | `boolean` | `false` | Whether the checkbox item is disabled. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.CheckboxItem` will be rendered as a primitive element. |

### DropdownMenu.RadioItem

This component renders a radio item in the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.RadioItem](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#radioitem) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the radio item. |
| `value` | `string` | - | The value of the radio item. |
| `disabled` | `boolean` | `false` | Whether the radio item is disabled. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.RadioItem` will be rendered as a primitive element. |

### DropdownMenu.Label

This component renders a label for the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.Label](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#label) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the label. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.Label` will be rendered as a primitive element. |

### DropdownMenu.Separator

This component renders a separator for the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.Separator](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#separator) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.Separator` will be rendered as a primitive element. |

### DropdownMenu.Arrow

This component renders an arrow for the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.Arrow](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#arrow) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `offset` | `number` | `0` | The offset in pixels for the arrow. |
| `width` | `number` | `10` | The width of the arrow. |
| `height` | `number` | `10` | The height of the arrow. |
| `style` | `React.CSSProperties` | - | The inline styles for the arrow. |
| `className` | `string` | - | The CSS class name for the arrow. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.Arrow` will be rendered as a primitive element. |

### DropdownMenu.Sub

This component renders a submenu within the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.Sub](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#sub) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the submenu. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.Sub` will be rendered as a primitive element. |

### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.

It is a wrapper around the [Radix UI DropdownMenu.SubTrigger](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#subtrigger) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the submenu trigger. |
| `disabled` | `boolean` | `false` | Whether the submenu trigger is disabled. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.SubTrigger` will be rendered as a primitive element. |

### DropdownMenu.SubContent

This component renders the content of a submenu.

It is a wrapper around the [Radix UI DropdownMenu.SubContent](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#subcontent) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the submenu. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.SubContent` will be rendered as a primitive element. |
| `forceMount` | `boolean` | `false` | Whether to force mounting the content. |
| `side` | `'top' | 'bottom' | 'left' | 'right'` | `'bottom'` | The side of the trigger element to which the submenu should be aligned. |
| `sideOffset` | `number` | `0` | The offset in pixels from the trigger element. |
| `align` | `'start' | 'center' | 'end'` | `'start'` | The alignment of the submenu with respect to the trigger element. |
| `alignOffset` | `number` | `0` | The offset in pixels from the trigger element for alignment. |
| `arrowOffset` | `number` | `0` | The offset in pixels for the arrow. |
| `collisionBoundary` | `Element | null` | `null` | The boundary element for collision detection. |
| `collisionPadding` | `number` | `0` | The padding for collision detection. |
| `sticky` | `'always' | 'partial'` | `'partial'` | Whether the submenu should be sticky. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the submenu when it is detached. |
| `updatePositionStrategy` | `'absolute' | 'fixed'` | `'absolute'` | The strategy for updating the position of the submenu. |
| `middlewares` | `Array<Middleware>` | - | An array of middlewares to customize the positioning of the submenu. |
| `style` | `React.CSSProperties` | - | The inline styles for the submenu content. |
| `className` | `string` | - | The CSS class name for the submenu content. |

### DropdownMenu.Group

This component renders a group of items in the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.Group](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#group) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the group. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.Group` will be rendered as a primitive element. |

### DropdownMenu.Portal

This component renders the dropdown menu content in a portal.

It is a wrapper around the [Radix UI DropdownMenu.Portal](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#portal) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the portal. |
| `container` | `HTMLElement` | - | The container element for the portal. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.Portal` will be rendered as a primitive element. |

### DropdownMenu.ScrollArea

This component renders a scrollable area for the dropdown menu content.

It is a wrapper around the [Radix UI DropdownMenu.ScrollArea](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#scrollarea) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the scrollable area. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.ScrollArea` will be rendered as a primitive element. |
| `style` | `React.CSSProperties` | - | The inline styles for the scrollable area. |
| `className` | `string` | - | The CSS class name for the scrollable area. |

### DropdownMenu.Viewport

This component renders the viewport for the dropdown menu content.

It is a wrapper around the [Radix UI DropdownMenu.Viewport](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#viewport) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the viewport. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.Viewport` will be rendered as a primitive element. |
| `style` | `React.CSSProperties` | - | The inline styles for the viewport. |
| `className` | `string` | - | The CSS class name for the viewport. |

### DropdownMenu.ContentImpl

This component renders the implementation of the dropdown menu content.

It is a wrapper around the [Radix UI DropdownMenu.ContentImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#contentimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu content implementation. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.ContentImpl` will be rendered as a primitive element. |
| `forceMount` | `boolean` | `false` | Whether to force mounting the content. |
| `side` | `'top' | 'bottom' | 'left' | 'right'` | `'bottom'` | The side of the trigger element to which the dropdown menu content implementation should be aligned. |
| `sideOffset` | `number` | `0` | The offset in pixels from the trigger element. |
| `align` | `'start' | 'center' | 'end'` | `'start'` | The alignment of the dropdown menu content implementation with respect to the trigger element. |
| `alignOffset` | `number` | `0` | The offset in pixels from the trigger element for alignment. |
| `arrowOffset` | `number` | `0` | The offset in pixels for the arrow. |
| `collisionBoundary` | `Element | null` | `null` | The boundary element for collision detection. |
| `collisionPadding` | `number` | `0` | The padding for collision detection. |
| `sticky` | `'always' | 'partial'` | `'partial'` | Whether the dropdown menu content implementation should be sticky. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the dropdown menu content implementation when it is detached. |
| `updatePositionStrategy` | `'absolute' | 'fixed'` | `'absolute'` | The strategy for updating the position of the dropdown menu content implementation. |
| `middlewares` | `Array<Middleware>` | - | An array of middlewares to customize the positioning of the dropdown menu content implementation. |
| `style` | `React.CSSProperties` | - | The inline styles for the dropdown menu content implementation. |
| `className` | `string` | - | The CSS class name for the dropdown menu content implementation. |

### DropdownMenu.ItemImpl

This component renders the implementation of an individual item in the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.ItemImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#itemimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu item implementation. |
| `disabled` | `boolean` | `false` | Whether the dropdown menu item implementation is disabled. |
| `onSelect` | `(event: Event) => void` | - | Callback fired when the dropdown menu item implementation is selected. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.ItemImpl` will be rendered as a primitive element. |

### DropdownMenu.CheckboxItemImpl

This component renders the implementation of a checkbox item in the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.CheckboxItemImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#checkboxitemimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the checkbox item implementation. |
| `checked` | `boolean` | - | Whether the checkbox is checked. |
| `onCheckedChange` | `(checked: boolean) => void` | - | Callback fired when the checked state of the checkbox changes. |
| `disabled` | `boolean` | `false` | Whether the checkbox item implementation is disabled. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.CheckboxItemImpl` will be rendered as a primitive element. |

### DropdownMenu.RadioItemImpl

This component renders the implementation of a radio item in the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.RadioItemImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#radioitemimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the radio item implementation. |
| `value` | `string` | - | The value of the radio item implementation. |
| `disabled` | `boolean` | `false` | Whether the radio item implementation is disabled. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.RadioItemImpl` will be rendered as a primitive element. |

### DropdownMenu.LabelImpl

This component renders the implementation of a label for the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.LabelImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#labelimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the label implementation. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.LabelImpl` will be rendered as a primitive element. |

### DropdownMenu.SeparatorImpl

This component renders the implementation of a separator for the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.SeparatorImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#separatorimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.SeparatorImpl` will be rendered as a primitive element. |

### DropdownMenu.ArrowImpl

This component renders the implementation of an arrow for the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.ArrowImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#arrowimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `offset` | `number` | `0` | The offset in pixels for the arrow implementation. |
| `width` | `number` | `10` | The width of the arrow implementation. |
| `height` | `number` | `10` | The height of the arrow implementation. |
| `style` | `React.CSSProperties` | - | The inline styles for the arrow implementation. |
| `className` | `string` | - | The CSS class name for the arrow implementation. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.ArrowImpl` will be rendered as a primitive element. |

### DropdownMenu.SubImpl

This component renders the implementation of a submenu within the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.SubImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#subimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the submenu implementation. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.SubImpl` will be rendered as a primitive element. |

### DropdownMenu.SubTriggerImpl

This component renders the implementation of the trigger for a submenu.

It is a wrapper around the [Radix UI DropdownMenu.SubTriggerImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#subtriggerimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the submenu trigger implementation. |
| `disabled` | `boolean` | `false` | Whether the submenu trigger implementation is disabled. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.SubTriggerImpl` will be rendered as a primitive element. |

### DropdownMenu.SubContentImpl

This component renders the implementation of the content of a submenu.

It is a wrapper around the [Radix UI DropdownMenu.SubContentImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#subcontentimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the submenu implementation. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.SubContentImpl` will be rendered as a primitive element. |
| `forceMount` | `boolean` | `false` | Whether to force mounting the content. |
| `side` | `'top' | 'bottom' | 'left' | 'right'` | `'bottom'` | The side of the trigger element to which the submenu implementation should be aligned. |
| `sideOffset` | `number` | `0` | The offset in pixels from the trigger element. |
| `align` | `'start' | 'center' | 'end'` | `'start'` | The alignment of the submenu implementation with respect to the trigger element. |
| `alignOffset` | `number` | `0` | The offset in pixels from the trigger element for alignment. |
| `arrowOffset` | `number` | `0` | The offset in pixels for the arrow. |
| `collisionBoundary` | `Element | null` | `null` | The boundary element for collision detection. |
| `collisionPadding` | `number` | `0` | The padding for collision detection. |
| `sticky` | `'always' | 'partial'` | `'partial'` | Whether the submenu implementation should be sticky. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the submenu implementation when it is detached. |
| `updatePositionStrategy` | `'absolute' | 'fixed'` | `'absolute'` | The strategy for updating the position of the submenu implementation. |
| `middlewares` | `Array<Middleware>` | - | An array of middlewares to customize the positioning of the submenu implementation. |
| `style` | `React.CSSProperties` | - | The inline styles for the submenu content implementation. |
| `className` | `string` | - | The CSS class name for the submenu content implementation. |

### DropdownMenu.GroupImpl

This component renders the implementation of a group of items in the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.GroupImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#groupimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the group implementation. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.GroupImpl` will be rendered as a primitive element. |

### DropdownMenu.PortalImpl

This component renders the implementation of the dropdown menu content in a portal.

It is a wrapper around the [Radix UI DropdownMenu.PortalImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#portalimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the portal implementation. |
| `container` | `HTMLElement` | - | The container element for the portal implementation. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.PortalImpl` will be rendered as a primitive element. |

### DropdownMenu.ScrollAreaImpl

This component renders the implementation of a scrollable area for the dropdown menu content.

It is a wrapper around the [Radix UI DropdownMenu.ScrollAreaImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#scrollareaimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the scrollable area implementation. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.ScrollAreaImpl` will be rendered as a primitive element. |
| `style` | `React.CSSProperties` | - | The inline styles for the scrollable area implementation. |
| `className` | `string` | - | The CSS class name for the scrollable area implementation. |

### DropdownMenu.ViewportImpl

This component renders the implementation of the viewport for the dropdown menu content.

It is a wrapper around the [Radix UI DropdownMenu.ViewportImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#viewportimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the viewport implementation. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.ViewportImpl` will be rendered as a primitive element. |
| `style` | `React.CSSProperties` | - | The inline styles for the viewport implementation. |
| `className` | `string` | - | The CSS class name for the viewport implementation. |

### DropdownMenu.Root

This component renders the root of the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.Root](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#root) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu. |
| `modal` | `boolean` | `false` | Whether the dropdown menu should be modal. |
| `open` | `boolean` | - | Whether the dropdown menu is open. |
| `onOpenChange` | `(open: boolean) => void` | - | Callback fired when the dropdown menu is opened or closed. |
| `dir` | `'ltr' | 'rtl'` | - | The text direction of the dropdown menu. |
| `defaultOpen` | `boolean` | `false` | Whether the dropdown menu is open by default. |
| `id` | `string` | - | The ID of the dropdown menu. |
| `ariaLabel` | `string` | - | The ARIA label of the dropdown menu. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.Root` will be rendered as a primitive element. |

### DropdownMenu.TriggerImpl

This component renders the implementation of the trigger element for the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.TriggerImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#triggerimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the trigger element implementation. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.TriggerImpl` will be rendered as a primitive element. |

### DropdownMenu.ItemIndicator

This component renders an indicator for the dropdown menu item.

It is a wrapper around the [Radix UI DropdownMenu.ItemIndicator](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#itemindicator) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the item indicator. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.ItemIndicator` will be rendered as a primitive element. |

### DropdownMenu.RadioGroup

This component renders a radio group for the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.RadioGroup](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#radiogroup) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the radio group. |
| `value` | `string` | - | The value of the radio group. |
| `onValueChange` | `(value: string) => void` | - | Callback fired when the value of the radio group changes. |
| `defaultValue` | `string` | - | The default value of the radio group. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.RadioGroup` will be rendered as a primitive element. |

### DropdownMenu.RadioGroupImpl

This component renders the implementation of a radio group for the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.RadioGroupImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#radiogroupimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the radio group implementation. |
| `value` | `string` | - | The value of the radio group implementation. |
| `onValueChange` | `(value: string) => void` | - | Callback fired when the value of the radio group implementation changes. |
| `defaultValue` | `string` | - | The default value of the radio group implementation. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.RadioGroupImpl` will be rendered as a primitive element. |

### DropdownMenu.ItemIndicatorImpl

This component renders the implementation of an indicator for the dropdown menu item.

It is a wrapper around the [Radix UI DropdownMenu.ItemIndicatorImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#itemindicatorimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the item indicator implementation. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.ItemIndicatorImpl` will be rendered as a primitive element. |

### DropdownMenu.SubContentImpl

This component renders the implementation of the content of a submenu.

It is a wrapper around the [Radix UI DropdownMenu.SubContentImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#subcontentimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the submenu implementation. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.SubContentImpl` will be rendered as a primitive element. |
| `forceMount` | `boolean` | `false` | Whether to force mounting the content. |
| `side` | `'top' | 'bottom' | 'left' | 'right'` | `'bottom'` | The side of the trigger element to which the submenu implementation should be aligned. |
| `sideOffset` | `number` | `0` | The offset in pixels from the trigger element. |
| `align` | `'start' | 'center' | 'end'` | `'start'` | The alignment of the submenu implementation with respect to the trigger element. |
| `alignOffset` | `number` | `0` | The offset in pixels from the trigger element for alignment. |
| `arrowOffset` | `number` | `0` | The offset in pixels for the arrow. |
| `collisionBoundary` | `Element | null` | `null` | The boundary element for collision detection. |
| `collisionPadding` | `number` | `0` | The padding for collision detection. |
| `sticky` | `'always' | 'partial'` | `'partial'` | Whether the submenu implementation should be sticky. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the submenu implementation when it is detached. |
| `updatePositionStrategy` | `'absolute' | 'fixed'` | `'absolute'` | The strategy for updating the position of the submenu implementation. |
| `middlewares` | `Array<Middleware>` | - | An array of middlewares to customize the positioning of the submenu implementation. |
| `style` | `React.CSSProperties` | - | The inline styles for the submenu content implementation. |
| `className` | `string` | - | The CSS class name for the submenu content implementation. |

### DropdownMenu.SubTriggerImpl

This component renders the implementation of the trigger for a submenu.

It is a wrapper around the [Radix UI DropdownMenu.SubTriggerImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#subtriggerimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the submenu trigger implementation. |
| `disabled` | `boolean` | `false` | Whether the submenu trigger implementation is disabled. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.SubTriggerImpl` will be rendered as a primitive element. |

### DropdownMenu.SubContent

This component renders the content of a submenu.

It is a wrapper around the [Radix UI DropdownMenu.SubContent](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#subcontent) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the submenu. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.SubContent` will be rendered as a primitive element. |
| `forceMount` | `boolean` | `false` | Whether to force mounting the content. |
| `side` | `'top' | 'bottom' | 'left' | 'right'` | `'bottom'` | The side of the trigger element to which the submenu should be aligned. |
| `sideOffset` | `number` | `0` | The offset in pixels from the trigger element. |
| `align` | `'start' | 'center' | 'end'` | `'start'` | The alignment of the submenu with respect to the trigger element. |
| `alignOffset` | `number` | `0` | The offset in pixels from the trigger element for alignment. |
| `arrowOffset` | `number` | `0` | The offset in pixels for the arrow. |
| `collisionBoundary` | `Element | null` | `null` | The boundary element for collision detection. |
| `collisionPadding` | `number` | `0` | The padding for collision detection. |
| `sticky` | `'always' | 'partial'` | `'partial'` | Whether the submenu should be sticky. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the submenu when it is detached. |
| `updatePositionStrategy` | `'absolute' | 'fixed'` | `'absolute'` | The strategy for updating the position of the submenu. |
| `middlewares` | `Array<Middleware>` | - | An array of middlewares to customize the positioning of the submenu. |
| `style` | `React.CSSProperties` | - | The inline styles for the submenu content. |
| `className` | `string` | - | The CSS class name for the submenu content. |

### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.

It is a wrapper around the [Radix UI DropdownMenu.SubTrigger](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#subtrigger) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the submenu trigger. |
| `disabled` | `boolean` | `false` | Whether the submenu trigger is disabled. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.SubTrigger` will be rendered as a primitive element. |

### DropdownMenu.Sub

This component renders a submenu within the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.Sub](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#sub) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the submenu. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.Sub` will be rendered as a primitive element. |

### DropdownMenu.Arrow

This component renders an arrow for the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.Arrow](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#arrow) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `offset` | `number` | `0` | The offset in pixels for the arrow. |
| `width` | `number` | `10` | The width of the arrow. |
| `height` | `number` | `10` | The height of the arrow. |
| `style` | `React.CSSProperties` | - | The inline styles for the arrow. |
| `className` | `string` | - | The CSS class name for the arrow. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.Arrow` will be rendered as a primitive element. |

### DropdownMenu.Separator

This component renders a separator for the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.Separator](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#separator) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.Separator` will be rendered as a primitive element. |

### DropdownMenu.Label

This component renders a label for the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.Label](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#label) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the label. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.Label` will be rendered as a primitive element. |

### DropdownMenu.RadioGroupImpl

This component renders the implementation of a radio group for the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.RadioGroupImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#radiogroupimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the radio group implementation. |
| `value` | `string` | - | The value of the radio group implementation. |
| `onValueChange` | `(value: string) => void` | - | Callback fired when the value of the radio group implementation changes. |
| `defaultValue` | `string` | - | The default value of the radio group implementation. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.RadioGroupImpl` will be rendered as a primitive element. |

### DropdownMenu.RadioGroup

This component renders a radio group for the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.RadioGroup](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#radiogroup) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the radio group. |
| `value` | `string` | - | The value of the radio group. |
| `onValueChange` | `(value: string) => void` | - | Callback fired when the value of the radio group changes. |
| `defaultValue` | `string` | - | The default value of the radio group. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.RadioGroup` will be rendered as a primitive element. |

### DropdownMenu.ItemIndicatorImpl

This component renders the implementation of an indicator for the dropdown menu item.

It is a wrapper around the [Radix UI DropdownMenu.ItemIndicatorImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#itemindicatorimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the item indicator implementation. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.ItemIndicatorImpl` will be rendered as a primitive element. |

### DropdownMenu.ItemIndicator

This component renders an indicator for the dropdown menu item.

It is a wrapper around the [Radix UI DropdownMenu.ItemIndicator](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#itemindicator) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the item indicator. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.ItemIndicator` will be rendered as a primitive element. |

### DropdownMenu.TriggerImpl

This component renders the implementation of the trigger element for the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.TriggerImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#triggerimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the trigger element implementation. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.TriggerImpl` will be rendered as a primitive element. |

### DropdownMenu.Root

This component renders the root of the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.Root](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#root) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu. |
| `modal` | `boolean` | `false` | Whether the dropdown menu should be modal. |
| `open` | `boolean` | - | Whether the dropdown menu is open. |
| `onOpenChange` | `(open: boolean) => void` | - | Callback fired when the dropdown menu is opened or closed. |
| `dir` | `'ltr' | 'rtl'` | - | The text direction of the dropdown menu. |
| `defaultOpen` | `boolean` | `false` | Whether the dropdown menu is open by default. |
| `id` | `string` | - | The ID of the dropdown menu. |
| `ariaLabel` | `string` | - | The ARIA label of the dropdown menu. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.Root` will be rendered as a primitive element. |

### DropdownMenu.PortalImpl

This component renders the implementation of the dropdown menu content in a portal.

It is a wrapper around the [Radix UI DropdownMenu.PortalImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#portalimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the portal implementation. |
| `container` | `HTMLElement` | - | The container element for the portal implementation. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.PortalImpl` will be rendered as a primitive element. |

### DropdownMenu.Portal

This component renders the dropdown menu content in a portal.

It is a wrapper around the [Radix UI DropdownMenu.Portal](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#portal) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the portal. |
| `container` | `HTMLElement` | - | The container element for the portal. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.Portal` will be rendered as a primitive element. |

### DropdownMenu.GroupImpl

This component renders the implementation of a group of items in the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.GroupImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#groupimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the group implementation. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.GroupImpl` will be rendered as a primitive element. |

### DropdownMenu.Group

This component renders a group of items in the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.Group](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#group) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the group. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.Group` will be rendered as a primitive element. |

### DropdownMenu.ItemImpl

This component renders the implementation of an individual item in the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.ItemImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#itemimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu item implementation. |
| `disabled` | `boolean` | `false` | Whether the dropdown menu item implementation is disabled. |
| `onSelect` | `(event: Event) => void` | - | Callback fired when the dropdown menu item implementation is selected. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.ItemImpl` will be rendered as a primitive element. |

### DropdownMenu.Item

This component renders an individual item in the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.Item](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#item) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu item. |
| `disabled` | `boolean` | `false` | Whether the dropdown menu item is disabled. |
| `onSelect` | `(event: Event) => void` | - | Callback fired when the dropdown menu item is selected. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.Item` will be rendered as a primitive element. |

### DropdownMenu.CheckboxItemImpl

This component renders the implementation of a checkbox item in the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.CheckboxItemImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#checkboxitemimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the checkbox item implementation. |
| `checked` | `boolean` | - | Whether the checkbox is checked. |
| `onCheckedChange` | `(checked: boolean) => void` | - | Callback fired when the checked state of the checkbox changes. |
| `disabled` | `boolean` | `false` | Whether the checkbox item implementation is disabled. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.CheckboxItemImpl` will be rendered as a primitive element. |

### DropdownMenu.CheckboxItem

This component renders a checkbox item in the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.CheckboxItem](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#checkboxitem) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the checkbox item. |
| `checked` | `boolean` | - | Whether the checkbox is checked. |
| `onCheckedChange` | `(checked: boolean) => void` | - | Callback fired when the checked state of the checkbox changes. |
| `disabled` | `boolean` | `false` | Whether the checkbox item is disabled. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.CheckboxItem` will be rendered as a primitive element. |

### DropdownMenu.RadioItemImpl

This component renders the implementation of a radio item in the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.RadioItemImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#radioitemimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the radio item implementation. |
| `value` | `string` | - | The value of the radio item implementation. |
| `disabled` | `boolean` | `false` | Whether the radio item implementation is disabled. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.RadioItemImpl` will be rendered as a primitive element. |

### DropdownMenu.RadioItem

This component renders a radio item in the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.RadioItem](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#radioitem) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the radio item. |
| `value` | `string` | - | The value of the radio item. |
| `disabled` | `boolean` | `false` | Whether the radio item is disabled. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.RadioItem` will be rendered as a primitive element. |

### DropdownMenu.LabelImpl

This component renders the implementation of a label for the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.LabelImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#labelimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the label implementation. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.LabelImpl` will be rendered as a primitive element. |

### DropdownMenu.Label

This component renders a label for the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.Label](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#label) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the label. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.Label` will be rendered as a primitive element. |

### DropdownMenu.SeparatorImpl

This component renders the implementation of a separator for the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.SeparatorImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#separatorimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.SeparatorImpl` will be rendered as a primitive element. |

### DropdownMenu.Separator

This component renders a separator for the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.Separator](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#separator) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.Separator` will be rendered as a primitive element. |

### DropdownMenu.ArrowImpl

This component renders the implementation of an arrow for the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.ArrowImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#arrowimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `offset` | `number` | `0` | The offset in pixels for the arrow implementation. |
| `width` | `number` | `10` | The width of the arrow implementation. |
| `height` | `number` | `10` | The height of the arrow implementation. |
| `style` | `React.CSSProperties` | - | The inline styles for the arrow implementation. |
| `className` | `string` | - | The CSS class name for the arrow implementation. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.ArrowImpl` will be rendered as a primitive element. |

### DropdownMenu.Arrow

This component renders an arrow for the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.Arrow](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#arrow) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `offset` | `number` | `0` | The offset in pixels for the arrow. |
| `width` | `number` | `10` | The width of the arrow. |
| `height` | `number` | `10` | The height of the arrow. |
| `style` | `React.CSSProperties` | - | The inline styles for the arrow. |
| `className` | `string` | - | The CSS class name for the arrow. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.Arrow` will be rendered as a primitive element. |

### DropdownMenu.SubImpl

This component renders the implementation of a submenu within the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.SubImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#subimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the submenu implementation. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.SubImpl` will be rendered as a primitive element. |

### DropdownMenu.Sub

This component renders a submenu within the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.Sub](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#sub) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the submenu. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.Sub` will be rendered as a primitive element. |

### DropdownMenu.SubContentImpl

This component renders the implementation of the content of a submenu.

It is a wrapper around the [Radix UI DropdownMenu.SubContentImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#subcontentimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the submenu implementation. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.SubContentImpl` will be rendered as a primitive element. |
| `forceMount` | `boolean` | `false` | Whether to force mounting the content. |
| `side` | `'top' | 'bottom' | 'left' | 'right'` | `'bottom'` | The side of the trigger element to which the submenu implementation should be aligned. |
| `sideOffset` | `number` | `0` | The offset in pixels from the trigger element. |
| `align` | `'start' | 'center' | 'end'` | `'start'` | The alignment of the submenu implementation with respect to the trigger element. |
| `alignOffset` | `number` | `0` | The offset in pixels from the trigger element for alignment. |
| `arrowOffset` | `number` | `0` | The offset in pixels for the arrow. |
| `collisionBoundary` | `Element | null` | `null` | The boundary element for collision detection. |
| `collisionPadding` | `number` | `0` | The padding for collision detection. |
| `sticky` | `'always' | 'partial'` | `'partial'` | Whether the submenu implementation should be sticky. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the submenu implementation when it is detached. |
| `updatePositionStrategy` | `'absolute' | 'fixed'` | `'absolute'` | The strategy for updating the position of the submenu implementation. |
| `middlewares` | `Array<Middleware>` | - | An array of middlewares to customize the positioning of the submenu implementation. |
| `style` | `React.CSSProperties` | - | The inline styles for the submenu content implementation. |
| `className` | `string` | - | The CSS class name for the submenu content implementation. |

### DropdownMenu.SubContent

This component renders the content of a submenu.

It is a wrapper around the [Radix UI DropdownMenu.SubContent](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#subcontent) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the submenu. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.SubContent` will be rendered as a primitive element. |
| `forceMount` | `boolean` | `false` | Whether to force mounting the content. |
| `side` | `'top' | 'bottom' | 'left' | 'right'` | `'bottom'` | The side of the trigger element to which the submenu should be aligned. |
| `sideOffset` | `number` | `0` | The offset in pixels from the trigger element. |
| `align` | `'start' | 'center' | 'end'` | `'start'` | The alignment of the submenu with respect to the trigger element. |
| `alignOffset` | `number` | `0` | The offset in pixels from the trigger element for alignment. |
| `arrowOffset` | `number` | `0` | The offset in pixels for the arrow. |
| `collisionBoundary` | `Element | null` | `null` | The boundary element for collision detection. |
| `collisionPadding` | `number` | `0` | The padding for collision detection. |
| `sticky` | `'always' | 'partial'` | `'partial'` | Whether the submenu should be sticky. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the submenu when it is detached. |
| `updatePositionStrategy` | `'absolute' | 'fixed'` | `'absolute'` | The strategy for updating the position of the submenu. |
| `middlewares` | `Array<Middleware>` | - | An array of middlewares to customize the positioning of the submenu. |
| `style` | `React.CSSProperties` | - | The inline styles for the submenu content. |
| `className` | `string` | - | The CSS class name for the submenu content. |

### DropdownMenu.SubTriggerImpl

This component renders the implementation of the trigger for a submenu.

It is a wrapper around the [Radix UI DropdownMenu.SubTriggerImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#subtriggerimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the submenu trigger implementation. |
| `disabled` | `boolean` | `false` | Whether the submenu trigger implementation is disabled. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.SubTriggerImpl` will be rendered as a primitive element. |

### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.

It is a wrapper around the [Radix UI DropdownMenu.SubTrigger](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#subtrigger) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the submenu trigger. |
| `disabled` | `boolean` | `false` | Whether the submenu trigger is disabled. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.SubTrigger` will be rendered as a primitive element. |

### DropdownMenu.ContentImpl

This component renders the implementation of the dropdown menu content.

It is a wrapper around the [Radix UI DropdownMenu.ContentImpl](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#contentimpl) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu content implementation. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.ContentImpl` will be rendered as a primitive element. |
| `forceMount` | `boolean` | `false` | Whether to force mounting the content. |
| `side` | `'top' | 'bottom' | 'left' | 'right'` | `'bottom'` | The side of the trigger element to which the dropdown menu content implementation should be aligned. |
| `sideOffset` | `number` | `0` | The offset in pixels from the trigger element. |
| `align` | `'start' | 'center' | 'end'` | `'start'` | The alignment of the dropdown menu content implementation with respect to the trigger element. |
| `alignOffset` | `number` | `0` | The offset in pixels from the trigger element for alignment. |
| `arrowOffset` | `number` | `0` | The offset in pixels for the arrow. |
| `collisionBoundary` | `Element | null` | `null` | The boundary element for collision detection. |
| `collisionPadding` | `number` | `0` | The padding for collision detection. |
| `sticky` | `'always' | 'partial'` | `'partial'` | Whether the dropdown menu content implementation should be sticky. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the dropdown menu content implementation when it is detached. |
| `updatePositionStrategy` | `'absolute' | 'fixed'` | `'absolute'` | The strategy for updating the position of the dropdown menu content implementation. |
| `middlewares` | `Array<Middleware>` | - | An array of middlewares to customize the positioning of the dropdown menu content implementation. |
| `style` | `React.CSSProperties` | - | The inline styles for the dropdown menu content implementation. |
| `className` | `string` | - | The CSS class name for the dropdown menu content implementation. |

### DropdownMenu.Content

This component renders the content of the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.Content](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#content) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.Content` will be rendered as a primitive element. |
| `forceMount` | `boolean` | `false` | Whether to force mounting the content. |
| `side` | `'top' | 'bottom' | 'left' | 'right'` | `'bottom'` | The side of the trigger element to which the dropdown menu should be aligned. |
| `sideOffset` | `number` | `0` | The offset in pixels from the trigger element. |
| `align` | `'start' | 'center' | 'end'` | `'start'` | The alignment of the dropdown menu with respect to the trigger element. |
| `alignOffset` | `number` | `0` | The offset in pixels from the trigger element for alignment. |
| `arrowOffset` | `number` | `0` | The offset in pixels for the arrow. |
| `collisionBoundary` | `Element | null` | `null` | The boundary element for collision detection. |
| `collisionPadding` | `number` | `0` | The padding for collision detection. |
| `sticky` | `'always' | 'partial'` | `'partial'` | Whether the dropdown menu should be sticky. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the dropdown menu when it is detached. |
| `updatePositionStrategy` | `'absolute' | 'fixed'` | `'absolute'` | The strategy for updating the position of the dropdown menu. |
| `middlewares` | `Array<Middleware>` | - | An array of middlewares to customize the positioning of the dropdown menu. |
| `style` | `React.CSSProperties` | - | The inline styles for the dropdown menu content. |
| `className` | `string` | - | The CSS class name for the dropdown menu content. |

### DropdownMenu.Trigger

This component renders the trigger element for the dropdown menu.

It is a wrapper around the [Radix UI DropdownMenu.Trigger](https://www.radix-ui.com/primitives/docs/components/dropdown-menu#trigger) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the trigger element. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu.Trigger` will be rendered as a primitive element. |

### DropdownMenu

This component renders a menu that can be triggered by a button or other element.

It is a wrapper around the [Radix UI DropdownMenu](https://www.radix-ui.com/primitives/docs/components/dropdown-menu) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu. This can be a `DropdownMenu.Trigger` and `DropdownMenu.Content`. |
| `modal` | `boolean` | `false` | Whether the dropdown menu should be modal. |
| `open` | `boolean` | - | Whether the dropdown menu is open. |
| `onOpenChange` | `(open: boolean) => void` | - | Callback fired when the dropdown menu is opened or closed. |
| `dir` | `'ltr' | 'rtl'` | - | The text direction of the dropdown menu. |
| `onCloseAutoFocus` | `(event: Event) => void` | - | Callback fired when the dropdown menu is closed. |
| `onEscapeKeyDown` | `(event: KeyboardEvent) => void` | - | Callback fired when the escape key is pressed. |
| `onPointerDownOutside` | `(event: Event) => void` | - | Callback fired when a pointer event occurs outside the dropdown menu. |
| `onFocusOutside` | `(event: Event) => void` | - | Callback fired when a focus event occurs outside the dropdown menu. |
| `onInteractOutside` | `(event: Event) => void` | - | Callback fired when an interaction event occurs outside the dropdown menu. |
| `id` | `string` | - | The ID of the dropdown menu. |
| `ariaLabel` | `string` | - | The ARIA label of the dropdown menu. |
| `container` | `HTMLElement` | - | The container element for the dropdown menu. |
| `preventScroll` | `boolean` | `false` | Whether to prevent scrolling when the dropdown menu is open. |
| `side` | `'top' | 'bottom' | 'left' | 'right'` | `'bottom'` | The side of the trigger element to which the dropdown menu should be aligned. |
| `sideOffset` | `number` | `0` | The offset in pixels from the trigger element. |
| `align` | `'start' | 'center' | 'end'` | `'start'` | The alignment of the dropdown menu with respect to the trigger element. |
| `alignOffset` | `number` | `0` | The offset in pixels from the trigger element for alignment. |
| `arrowOffset` | `number` | `0` | The offset in pixels for the arrow. |
| `collisionBoundary` | `Element | null` | `null` | The boundary element for collision detection. |
| `collisionPadding` | `number` | `0` | The padding for collision detection. |
| `sticky` | `'always' | 'partial'` | `'partial'` | Whether the dropdown menu should be sticky. |
| `hideWhenDetached` | `boolean` | `false` | Whether to hide the dropdown menu when it is detached. |
| `updatePositionStrategy` | `'absolute' | 'fixed'` | `'absolute'` | The strategy for updating the position of the dropdown menu. |
| `middlewares` | `Array<Middleware>` | - | An array of middlewares to customize the positioning of the dropdown menu. |
| `style` | `React.CSSProperties` | - | The inline styles for the dropdown menu. |
| `className` | `string` | - | The CSS class name for the dropdown menu. |
| `asChild` | `boolean` | `false` | If `true`, the `DropdownMenu` will be rendered as a primitive element. |

### DropdownMenuItem

This type describes individual dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1_END

| Name         | Beschreibung                                                                                                                            |                      Typ                      | Standardwert |
| :----------- | :-------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :----------: |
| `text`       | Inhalt des Menüelements.                                                                                                                |               `React.ReactNode`                |              |
| `action`     | Klick-Handler für Menüelemente. Er erhält Parameter von der übergeordneten Dropdown-Menükomponente (sowohl `event` als auch `data`).       | `(event: React.MouseEvent, data: any) => void` |              |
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
| `path`       | Pfad der Indizes von der Wurzel bis zum aktuellen Element.                                                                              |                   `number[]`                   |              |
| `closeMenu`  | Benutzerdefinierter `closeMenu`-Callback. Er kann anstelle des Schließens des Hauptmenüs aufgerufen werden und zum Schließen von Untermenüs vor dem Hauptmenü verwendet werden. |                  `() => void`                  |              |

### SwitcherProps

| Name        | Description                                                              |     Type     |
| :---------- | :----------------------------------------------------------------------- | :----------: |
| `onClick`   | Wird aufgerufen, wenn der Schalter angeklickt wird.                       | `() => void` |
| `onKeyDown` | Wird aufgerufen, wenn der Schalter fokussiert ist und eine Aktionstaste gedrückt wird. | `() => void` |