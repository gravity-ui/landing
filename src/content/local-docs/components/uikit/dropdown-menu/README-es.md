El componente `DropdownMenu` proporciona agrupación de elementos, submenús y un alternador personalizable. Los elementos del menú desplegable se configuran con la propiedad `items`. Por defecto, el alternador del menú es un botón con el icono de elipsis (**⋯**), que puede ser anulado con la propiedad `renderSwitcher`.

```tsx
import {DropdownMenu} from '@gravity-ui/uikit/legacy';
```

GRAVITY_TRANSLATION_BLOCK_1_END

GRAVITY_TRANSLATION_BLOCK_2_END

## Elementos agrupados

Los elementos de `DropdownMenu` se pueden agrupar y separar visualmente de otros elementos del menú introduciendo arrays de elementos de menú anidados en el array `items`.

GRAVITY_TRANSLATION_BLOCK_3_END

GRAVITY_TRANSLATION_BLOCK_4_END

## Submenús

La propiedad `items` en un elemento de menú individual añade sub-elementos anidados a dicho elemento.

Los elementos de menú con submenús obtienen los siguientes nombres de clase adicionales para permitir un estilo extra:

- `.g-dropdown-menu-legacy__menu-item_with-submenu`: Para elementos con más de un elemento anidado.
- `.g-dropdown-menu-legacy__menu-item_active-parent`: Para el elemento cuyo submenú está actualmente abierto.

GRAVITY_TRANSLATION_BLOCK_5_END

GRAVITY_TRANSLATION_BLOCK_6_END

## Alternador de menú personalizado

Para configurar el alternador del menú, utiliza la propiedad `renderSwitcher`. Puede ser cualquier función que devuelva un componente React (o cualquier `(props: SwitcherProps) => React.ReactNode` en términos de TypeScript, consulta [`SwitcherProps`](#switcherprops) a continuación). Por defecto, el alternador del menú es un botón con el icono de elipsis (**⋯**).

GRAVITY_TRANSLATION_BLOCK_7_END

GRAVITY_TRANSLATION_BLOCK_8_END

El ejemplo anterior está simplificado en exceso para demostrar la idea del alternador de menú personalizable. En una aplicación real, generalmente se recomienda que el alternador de menú clicable sea un componente accesible con teclado y otras tecnologías de asistencia, como un botón.

## Iconos personalizados

Puedes añadir iconos personalizados a un elemento de `DropdownMenu` utilizando la propiedad `iconStart` o `iconEnd`. Por defecto, los elementos de `DropdownMenu` no llevan iconos.

Puedes cambiar el icono del alternador del menú con las propiedades `renderSwitcher` de `DropdownMenu`. Por defecto, el alternador del menú es un botón con el icono de elipsis (**⋯**).

GRAVITY_TRANSLATION_BLOCK_9_END

GRAVITY_TRANSLATION_BLOCK_10_END

## Propiedades

| Nombre                       | Descripción                                                                                        |                        Tipo                        |    Por defecto    |
| :------------------------- | :------------------------------------------------------------------------------------------------- | :------------------------------------------------: | :-----------: |
| `items`                    | Array de elementos. Los arrays anidados de elementos representan grupos visualmente separados.                        | `(DropdownMenuItem \| DropdownMenuItem[])[] \| []` |               |
| `data`                     | Una carga útil proporcionada a las acciones llamadas desde el menú. (Esto puede ser útil para menús contextuales).    |                       `any`                        |               |
| `icon`                     | Icono del `switcher` por defecto.                                                                    |                 `React.ReactNode`                  | Icono de puntos suspensivos |
| `size`                     | Aplicado tanto al `switcher` por defecto como al menú.                                               |            `'s' \| 'm' \| 'l' \| 'xl'`             |     `'m'`     |
| `disabled`                 | Establecer esta propiedad en `true` deshabilita el botón `switcher` y evita que se abra el menú. |                     `boolean`                      |               |
| `renderSwitcher`           | Función de renderizado para el control de alternancia del menú.                        |                 `React.ReactNode`                  |               |
| `switcherWrapperClassName` | Valor para la propiedad `className` del componente padre del `switcher`.                           |                      `string`                      |               |
| `defaultSwitcherProps`     | Propiedades por defecto del `switcher`.                                                                     |                   `ButtonProps`                    |               |
| `defaultSwitcherClassName` | Valor para la propiedad `className` del `switcher` por defecto.                                      |                      `string`                      |               |
| `menuProps`                | Anula las propiedades emergentes del menú desplegable por defecto.                                              |                    `MenuProps`                     |               |
| `popupProps`               | Anula las propiedades emergentes por defecto.                                                            |                    `PopupProps`                    |               |
| `open`                     | Activa/desactiva la visibilidad del menú desplegable.                                                                  |                     `boolean`                      |               |
| `onOpenToggle`             | Se llama cuando el menú se abre o se cierra.                                                          |                    `() => void`                    |               |
| `onSwitcherClick`          | Se llama cuando se hace clic en `switcher`.                                                                 |       `React.MouseEventHandler<HTMLElement>`       |               |
| `hideOnScroll`             | Especifica si se debe ocultar el menú cuando se desplaza un elemento padre.                              |                     `boolean`                      |    `true`     |
| `children`                 | Contenido personalizado dentro del elemento emergente del menú.                                                              |                 `React.ReactNode`                  |               |

### DropdownMenuItem

Este tipo describe los elementos individuales de un menú desplegable.
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This component renders a menu that can be triggered by a button or other element.
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenu.Item

This component renders an individual dropdown menu item. It should be used as a child of `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu.Trigger

This component renders the element that triggers the dropdown menu. It should be used as a child of `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.Content

This component renders the content of the dropdown menu. It should be used as a child of `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.Group

This component renders a group of dropdown menu items. It should be used as a child of `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items. It should be used as a child of `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items. It should be used as a child of `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenu.CheckboxItem

This component renders a dropdown menu item with a checkbox. It should be used as a child of `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenu.RadioItem

This component renders a dropdown menu item with a radio button. It should be used as a child of `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenu.Sub

This component renders a nested dropdown menu. It should be used as a child of `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenu.SubTrigger

This component renders the trigger for a nested dropdown menu. It should be used as a child of `DropdownMenu.Sub`.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu. It should be used as a child of `DropdownMenu.Sub`.
GRAVITY_TRANSLATION_BLOCK_13_END
### Props

| Name | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | `false` | Whether the dropdown menu is open. |
| `onOpenChange` | `(open: boolean) => void` |  | Callback fired when the dropdown menu is opened or closed. |
| `modal` | `boolean` | `false` | Whether the dropdown menu is modal. |
| `dir` | `'ltr' | 'rtl'` |  | The text direction of the dropdown menu. |
| `defaultOpen` | `boolean` |  | The initial open state of the dropdown menu. |
| `onCloseAutoFocus` | `(event: Event) => void` |  | Callback fired when the dropdown menu is closed. |
| `onOpenAutoFocus` | `(event: Event) => void` |  | Callback fired when the dropdown menu is opened. |
| `dir` | `'ltr' | 'rtl'` |  | The text direction of the dropdown menu. |
| `returnFocusOnClose` | `boolean` | `true` | Whether to return focus to the element that triggered the dropdown menu when it is closed. |
| `closeOnEscapeKeyDown` | `boolean` | `true` | Whether to close the dropdown menu when the escape key is pressed. |
| `closeOnPointerDownOutside` | `boolean` | `true` | Whether to close the dropdown menu when the pointer is pressed outside of it. |
| `id` | `string` |  | The ID of the dropdown menu. |
| `className` | `string` |  | The CSS class name of the dropdown menu. |
| `style` | `React.CSSProperties` |  | The inline styles of the dropdown menu. |
GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenuItem Props

| Name | Type | Default | Description |
|---|---|---|---|
| `disabled` | `boolean` | `false` | Whether the dropdown menu item is disabled. |
| `onSelect` | `(event: Event) => void` |  | Callback fired when the dropdown menu item is selected. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be used as the trigger. |
| `id` | `string` |  | The ID of the dropdown menu item. |
| `className` | `string` |  | The CSS class name of the dropdown menu item. |
| `style` | `React.CSSProperties` |  | The inline styles of the dropdown menu item. |
GRAVITY_TRANSLATION_BLOCK_15_END
### DropdownMenu.CheckboxItem Props

| Name | Type | Default | Description |
|---|---|---|---|
| `checked` | `boolean` |  | Whether the checkbox is checked. |
| `onCheckedChange` | `(checked: boolean) => void` |  | Callback fired when the checkbox is checked or unchecked. |
| `disabled` | `boolean` | `false` | Whether the dropdown menu item is disabled. |
| `onSelect` | `(event: Event) => void` |  | Callback fired when the dropdown menu item is selected. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be used as the trigger. |
| `id` | `string` |  | The ID of the dropdown menu item. |
| `className` | `string` |  | The CSS class name of the dropdown menu item. |
| `style` | `React.CSSProperties` |  | The inline styles of the dropdown menu item. |
GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenu.RadioItem Props

| Name | Type | Default | Description |
|---|---|---|---|
| `value` | `string` |  | The value of the radio button. |
| `checked` | `boolean` |  | Whether the radio button is checked. |
| `onCheckedChange` | `(checked: boolean) => void` |  | Callback fired when the radio button is checked or unchecked. |
| `disabled` | `boolean` | `false` | Whether the dropdown menu item is disabled. |
| `onSelect` | `(event: Event) => void` |  | Callback fired when the dropdown menu item is selected. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be used as the trigger. |
| `id` | `string` |  | The ID of the dropdown menu item. |
| `className` | `string` |  | The CSS class name of the dropdown menu item. |
| `style` | `React.CSSProperties` |  | The inline styles of the dropdown menu item. |
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenu.Sub Props

| Name | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` |  | Whether the nested dropdown menu is open. |
| `onOpenChange` | `(open: boolean) => void` |  | Callback fired when the nested dropdown menu is opened or closed. |
| `defaultOpen` | `boolean` |  | The initial open state of the nested dropdown menu. |
| `delayOpenMs` | `number` | `0` | Delay in milliseconds before opening the nested dropdown menu. |
| `delayCloseMs` | `number` | `0` | Delay in milliseconds before closing the nested dropdown menu. |
| `dir` | `'ltr' | 'rtl'` |  | The text direction of the nested dropdown menu. |
| `closeOnEscapeKeyDown` | `boolean` | `true` | Whether to close the nested dropdown menu when the escape key is pressed. |
| `closeOnPointerDownOutside` | `boolean` | `true` | Whether to close the nested dropdown menu when the pointer is pressed outside of it. |
| `id` | `string` |  | The ID of the nested dropdown menu. |
| `className` | `string` |  | The CSS class name of the nested dropdown menu. |
| `style` | `React.CSSProperties` |  | The inline styles of the nested dropdown menu. |
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenu.SubTrigger Props

| Name | Type | Default | Description |
|---|---|---|---|
| `disabled` | `boolean` | `false` | Whether the nested dropdown menu trigger is disabled. |
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be used as the trigger. |
| `id` | `string` |  | The ID of the nested dropdown menu trigger. |
| `className` | `string` |  | The CSS class name of the nested dropdown menu trigger. |
| `style` | `React.CSSProperties` |  | The inline styles of the nested dropdown menu trigger. |
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenu.SubContent Props

| Name | Type | Default | Description |
|---|---|---|---|
| `side` | `'top' | 'bottom' | 'left' | 'right'` | `undefined` | The side of the trigger to which the nested dropdown menu content is aligned. |
| `sideOffset` | `number` | `0` | The offset in pixels between the trigger and the nested dropdown menu content. |
| `align` | `'start' | 'center' | 'end'` | `undefined` | The alignment of the nested dropdown menu content relative to the trigger. |
| `alignOffset` | `number` | `0` | The offset in pixels between the nested dropdown menu content and the trigger. |
| `avoidCollisions` | `boolean` | `true` | Whether to avoid collisions with the viewport edges. |
| `collisionBoundary` | `HTMLElement | null` | `null` | The boundary element for collision detection. |
| `collisionPadding` | `number` | `0` | The padding in pixels to add to the collision boundary. |
| `arrowOffset` | `number` | `0` | The offset in pixels between the arrow and the nested dropdown menu content. |
| `sticky` | `'always' | 'partial'` | `'partial'` | The sticky behavior of the nested dropdown menu content. |
| `id` | `string` |  | The ID of the nested dropdown menu content. |
| `className` | `string` |  | The CSS class name of the nested dropdown menu content. |
| `style` | `React.CSSProperties` |  | The inline styles of the nested dropdown menu content. |
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenu.Trigger Props

| Name | Type | Default | Description |
|---|---|---|---|
| `asChild` | `boolean` | `false` | If `true`, the underlying DOM element will be used as the trigger. |
| `id` | `string` |  | The ID of the dropdown menu trigger. |
| `className` | `string` |  | The CSS class name of the dropdown menu trigger. |
| `style` | `React.CSSProperties` |  | The inline styles of the dropdown menu trigger. |
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenu.Content Props

| Name | Type | Default | Description |
|---|---|---|---|
| `side` | `'top' | 'bottom' | 'left' | 'right'` | `undefined` | The side of the trigger to which the dropdown menu content is aligned. |
| `sideOffset` | `number` | `0` | The offset in pixels between the trigger and the dropdown menu content. |
| `align` | `'start' | 'center' | 'end'` | `undefined` | The alignment of the dropdown menu content relative to the trigger. |
| `alignOffset` | `number` | `0` | The offset in pixels between the dropdown menu content and the trigger. |
| `avoidCollisions` | `boolean` | `true` | Whether to avoid collisions with the viewport edges. |
| `collisionBoundary` | `HTMLElement | null` | `null` | The boundary element for collision detection. |
| `collisionPadding` | `number` | `0` | The padding in pixels to add to the collision boundary. |
| `arrowOffset` | `number` | `0` | The offset in pixels between the arrow and the dropdown menu content. |
| `sticky` | `'always' | 'partial'` | `'partial'` | The sticky behavior of the dropdown menu content. |
| `id` | `string` |  | The ID of the dropdown menu content. |
| `className` | `string` |  | The CSS class name of the dropdown menu content. |
| `style` | `React.CSSProperties` |  | The inline styles of the dropdown menu content. |
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenu.Group Props

| Name | Type | Default | Description |
|---|---|---|---|
| `id` | `string` |  | The ID of the dropdown menu group. |
| `className` | `string` |  | The CSS class name of the dropdown menu group. |
| `style` | `React.CSSProperties` |  | The inline styles of the dropdown menu group. |
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenu.Label Props

| Name | Type | Default | Description |
|---|---|---|---|
| `id` | `string` |  | The ID of the dropdown menu label. |
| `className` | `string` |  | The CSS class name of the dropdown menu label. |
| `style` | `React.CSSProperties` |  | The inline styles of the dropdown menu label. |
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenu.Separator Props

| Name | Type | Default | Description |
|---|---|---|---|
| `id` | `string` |  | The ID of the dropdown menu separator. |
| `className` | `string` |  | The CSS class name of the dropdown menu separator. |
| `style` | `React.CSSProperties` |  | The inline styles of the dropdown menu separator. |
GRAVITY_TRANSLATION_BLOCK_25_END
### Example

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"

function DropdownMenuDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>
          <span>New Tab</span>
          <div className="text-xs text-muted-foreground">⌘ N</div>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => alert("You selected the second item!")}>
          <span>New Window</span>
          <div className="text-xs text-muted-foreground">⇧ ⌘ N</div>
        </DropdownMenuItem>
        <DropdownMenuItem disabled>
          <span>New Incognito Window</span>
          <div className="text-xs text-muted-foreground">⇧ ⌘ N</div>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <span>Share &nbsp;</span>
            <div className="text-xs text-muted-foreground">⌘ S</div>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Email</DropdownMenuItem>
            <DropdownMenuItem>Social</DropdownMenuItem>
            <DropdownMenuItem>Copy link</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>More Tools</span>
          <div className="text-xs text-muted-foreground">⌘ T</div>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>More Tools</span>
          <div className="text-xs text-muted-foreground">⌘ T</div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
```
GRAVITY_TRANSLATION_BLOCK_26_END
### Checkbox Example

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu"

function DropdownMenuCheckboxItemDemo() {
  const [state, setState] = React.useState({
    bold: false,
    italic: false,
    underline: false,
  })

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Toggles</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuCheckboxItem
          checked={state.bold}
          onCheckedChange={(checked) => setState((prev) => ({ ...prev, bold: checked }))}
        >
          Bold
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={state.italic}
          onCheckedChange={(checked) => setState((prev) => ({ ...prev, italic: checked }))}
        >
          Italic
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={state.underline}
          onCheckedChange={(checked) => setState((prev) => ({ ...prev, underline: checked }))}
          disabled
        >
          Underline
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Appearance</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>Font Size</DropdownMenuItem>
        <DropdownMenuItem inset>Color</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
```
GRAVITY_TRANSLATION_BLOCK_27_END
### Radio Example

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu"

function DropdownMenuRadioItemDemo() {
  const [position, setPosition] = React.useState("bottom")

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Position</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="left">Left</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="center" disabled>
            Center
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
```
GRAVITY_TRANSLATION_BLOCK_28_END
### Placement Example

```jsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"

function DropdownMenuPlacementDemo() {
  return (
    <div className="flex w-full max-w-[400px] items-center justify-between">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Open Left</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="left" align="start">
          <DropdownMenuItem>Profile Action</DropdownMenuItem>
          <DropdownMenuItem>Billing Action</DropdownMenuItem>
          <DropdownMenuItem>Team Actions</DropdownMenuItem>
          <DropdownMenuItem>Subscription Actions</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Open Right</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="right" align="end">
          <DropdownMenuItem>Profile Action</DropdownMenuItem>
          <DropdownMenuItem>Billing Action</DropdownMenuItem>
          <DropdownMenuItem>Team Actions</DropdownMenuItem>
          <DropdownMenuItem>Subscription Actions</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
```
GRAVITY_TRANSLATION_BLOCK_29_END
### Accessibility

Dropdown menus are built using [Radix UI Primitives](https://www.radix-ui.com/primitives/docs/components/dropdown-menu).
GRAVITY_TRANSLATION_BLOCK_30_END

| Nombre         | Descripción                                                                                                                            |                      Tipo                      | Por defecto |
| :------------- | :------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :-------: |
| `text`       | Contenido del elemento del menú.                                                                                                       |               `React.ReactNode`                |           |
| `action`     | Manejador de clics del elemento del menú. Recibe los parámetros del componente padre del menú desplegable (tanto `event` como `data`). | `(event: React.MouseEvent, data: any) => void` |           |
| `iconStart`  | Icono del elemento del menú antes del contenido.                                                                                       |               `React.ReactNode`                |           |
| `iconEnd`    | Icono del elemento del menú después del contenido. Se ignora si el elemento tiene un submenú.                                           |               `React.ReactNode`                |           |
| `hidden`     | Determina si el elemento está oculto.                                                                                                  |                   `boolean`                    |           |
| `disabled`   | Determina si el elemento está deshabilitado.                                                                                           |                   `boolean`                    |           |
| `href`       | El elemento del menú con esta propiedad se convierte en un enlace a la ubicación especificada.                                          |                    `string`                    |           |
| `target`     | Igual que el atributo `target` de la etiqueta `<a>`.                                                                                   |                    `string`                    |           |
| `rel`        | Igual que el atributo `rel` de la etiqueta `<a>`.                                                                                      |                    `string`                    |           |
| `extraProps` | Propiedades adicionales del elemento del menú.                                                                                         |                    `object`                    |           |
| `title`      | Texto de la información sobre herramientas.                                                                                            |                    `string`                    |           |
| `className`  | Valor del atributo `class` de HTML.                                                                                                     |                    `string`                    |           |
| `items`      | Elementos del submenú.                                                                                                                 |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |           |
| `popupProps` | Propiedades del popup del submenú.                                                                                                     |                    `string`                    |           |
| `path`       | Ruta de los índices desde la raíz hasta el elemento actual.                                                                            |                   `number[]`                   |           |
| `closeMenu`  | Callback personalizado `closeMenu`. Se puede llamar en lugar de cerrar el menú principal y se utiliza para cerrar submenús antes del menú principal. |                  `() => void`                  |           |

### SwitcherProps

| Nombre        | Descripción                                                              |     Tipo     |
| :------------ | :----------------------------------------------------------------------- | :----------: |
| `onClick`   | Se llama cuando se hace clic en el selector.                           | `() => void` |
| `onKeyDown` | Se llama cuando el selector tiene el foco y se presiona la tecla de acción. | `() => void` |