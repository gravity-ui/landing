El componente `DropdownMenu` proporciona agrupación de elementos, submenús y un interruptor personalizable. Los elementos del menú desplegable se configuran con la propiedad `items`. Por defecto, el interruptor del menú es un botón con el icono de puntos suspensivos (**⋯**), que puede ser anulado con la propiedad `renderSwitcher`.

```tsx
import {DropdownMenu} from '@gravity-ui/uikit/legacy';
```

GRAVITY_TRANSLATION_BLOCK_1_END

GRAVITY_TRANSLATION_BLOCK_2_END

## Elementos agrupados

Los elementos de `DropdownMenu` se pueden agrupar y separar visualmente de otros elementos del menú introduciendo arreglos de elementos de menú anidados en el arreglo `items`.

GRAVITY_TRANSLATION_BLOCK_3_END

GRAVITY_TRANSLATION_BLOCK_4_END

## Submenús

La propiedad `items` en un elemento de menú individual agrega sub-elementos anidados a dicho elemento.

Los elementos de menú con submenús obtienen los siguientes nombres de clase adicionales para permitir un estilo extra:

- `.g-dropdown-menu-legacy__menu-item_with-submenu`: Para elementos con más de un elemento anidado.
- `.g-dropdown-menu-legacy__menu-item_active-parent`: Para el elemento cuyo submenú está actualmente abierto.

GRAVITY_TRANSLATION_BLOCK_5_END

GRAVITY_TRANSLATION_BLOCK_6_END

## Interruptor de menú personalizado

Para configurar el interruptor del menú, use la propiedad `renderSwitcher`. Puede ser cualquier función que devuelva un componente React (o cualquier `(props: SwitcherProps) => React.ReactNode` en términos de TypeScript, consulte [`SwitcherProps`](#switcherprops) a continuación). Por defecto, el interruptor del menú es un botón con el icono de puntos suspensivos (**⋯**).

GRAVITY_TRANSLATION_BLOCK_7_END

GRAVITY_TRANSLATION_BLOCK_8_END

El ejemplo anterior está simplificado en exceso para demostrar la idea del interruptor de menú personalizable. En una aplicación real, generalmente se recomienda que el interruptor de menú en el que se puede hacer clic sea un componente accesible con un teclado y otras tecnologías de asistencia, como un botón.

## Iconos personalizados

Puede agregar iconos personalizados a un elemento de `DropdownMenu` usando la propiedad `iconStart` o `iconEnd`. Por defecto, los elementos de `DropdownMenu` no tienen iconos.

Puede cambiar el icono del interruptor del menú con las propiedades `renderSwitcher` de `DropdownMenu`. Por defecto, el interruptor del menú es un botón con el icono de puntos suspensivos (**⋯**).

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
| `children`                 | Contenido personalizado dentro del popup del menú.                                                              |                 `React.ReactNode`                  |               |

### DropdownMenuItem

Este tipo describe los elementos individuales de un menú desplegable.
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This component renders a menu that can be triggered by a button or other element.
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenu.Trigger

This component is used to render the element that will trigger the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu.Content

This component renders the dropdown menu itself. It is typically positioned below the trigger element.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.Portal

This component renders the dropdown menu in a React Portal. This is useful for ensuring that the dropdown menu is rendered outside of its parent DOM hierarchy, which can help with styling and z-index issues.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.Group

This component is used to group related dropdown menu items together.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_15_END
### DropdownMenu.Root

This component is the root of the dropdown menu. It is responsible for managing the state of the dropdown menu, such as whether it is open or closed.
GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenu.TriggerItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenu.SubTriggerItem

This component is used to render an item that triggers a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_29_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_30_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_31_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_32_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_33_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_34_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_35_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_36_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_37_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_38_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_39_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_40_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_41_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_42_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_43_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_44_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_45_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_46_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_47_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_48_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_49_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_50_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_51_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_52_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_53_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_54_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_55_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_56_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_57_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_58_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_59_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_60_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_61_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_62_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_63_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_64_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_65_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_66_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_67_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_68_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_69_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_70_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_71_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_72_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_73_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_74_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_75_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_76_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_77_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_78_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_79_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_80_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_81_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_82_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_83_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_84_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_85_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_86_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_87_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_88_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_89_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_90_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_91_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_92_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_93_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_94_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_95_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_96_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_97_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_98_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_99_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_100_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_101_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_102_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_103_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_104_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_105_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_106_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_107_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_108_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_109_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_110_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_111_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_112_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_113_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_114_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_115_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_116_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_117_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_118_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_119_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_120_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_121_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_122_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_123_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_124_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_125_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_126_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_127_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_128_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_129_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_130_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_131_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_132_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_133_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_134_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_135_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_136_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_137_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_138_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_139_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_140_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_141_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_142_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_143_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_144_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_145_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_146_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_147_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_148_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_149_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_150_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_151_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_152_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_153_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_154_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_155_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_156_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_157_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_158_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_159_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_160_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_161_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_162_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_163_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_164_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_165_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_166_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_167_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_168_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_169_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_170_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_171_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_172_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_173_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_174_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_175_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_176_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_177_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_178_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_179_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_180_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_181_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_182_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_183_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_184_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_185_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_186_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_187_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_188_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_189_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_190_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_191_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_192_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_193_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_194_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_195_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_196_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_197_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_198_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_199_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_200_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_201_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_202_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_203_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_204_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_205_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_206_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_207_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_208_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_209_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_210_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_211_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_212_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_213_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_214_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_215_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_216_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_217_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_218_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_219_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_220_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_221_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_222_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_223_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_224_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_225_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_226_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_227_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_228_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_229_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_230_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_231_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_232_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_233_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_234_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_235_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_236_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_237_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_238_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_239_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_240_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_241_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_242_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_243_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_244_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_245_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_246_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_247_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_248_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_249_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_250_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_251_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_252_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_253_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_254_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_255_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_256_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_257_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_258_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_259_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_260_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_261_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_262_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_263_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_264_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_265_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_266_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_267_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_268_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_269_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_270_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_271_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_272_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_273_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_274_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_275_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_276_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_277_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_278_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_279_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_280_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_281_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_282_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_283_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_284_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_285_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_286_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_287_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_288_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_289_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_290_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_291_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_292_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_293_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_294_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_295_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_296_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_297_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_298_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_299_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_300_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_301_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_302_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_303_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_304_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_305_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_306_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_307_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_308_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_309_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_310_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_311_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_312_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_313_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_314_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_315_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_316_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_317_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_318_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_319_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_320_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_321_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_322_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_323_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_324_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_325_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_326_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_327_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_328_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_329_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_330_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_331_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_332_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_333_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_334_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_335_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_336_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_337_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_338_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_339_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_340_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_341_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_342_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_343_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_344_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_345_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_346_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_347_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_348_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_349_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_350_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_351_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_352_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_353_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_354_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_355_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_356_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_357_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_358_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_359_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_360_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_361_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_362_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_363_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_364_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_365_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_366_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_367_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_368_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_369_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_370_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_371_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_372_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_373_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_374_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_375_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_376_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_377_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_378_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_379_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_380_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_381_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_382_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_383_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_384_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_385_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_386_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_387_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_388_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_389_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_390_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_391_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_392_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_393_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_394_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_395_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_396_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_397_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_398_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_399_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_400_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_401_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_402_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_403_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_404_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_405_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_406_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_407_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_408_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_409_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_410_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_411_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_412_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_413_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_414_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_415_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_416_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_417_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_418_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_419_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_420_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_421_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_422_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_423_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_424_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_425_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_426_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_427_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_428_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_429_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_430_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_431_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_432_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_433_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_434_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_435_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_436_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_437_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_438_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_439_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_440_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_441_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_442_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_443_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_444_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_445_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_446_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_447_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_448_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_449_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_450_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_451_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_452_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_453_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_454_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_455_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_456_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_457_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_458_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_459_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_460_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_461_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_462_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_463_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_464_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_465_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_466_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_467_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_468_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANTRANSLATION_BLOCK_469_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_470_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_471_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_472_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_473_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_474_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_475_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_476_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_477_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_478_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_479_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_480_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_481_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_482_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_483_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_484_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_485_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_486_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_487_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_488_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_489_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_490_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_491_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_492_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_493_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_494_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_495_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_496_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_497_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_498_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_499_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_500_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_501_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_502_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_503_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_504_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_505_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_506_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_507_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_508_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_509_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_510_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_511_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_512_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_513_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_514_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_515_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_516_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_517_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_518_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_519_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_520_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_521_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_522_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_523_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_524_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_525_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_526_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_527_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_528_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_529_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_530_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_531_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_532_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_533_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_534_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_535_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_536_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_537_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_538_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_539_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_540_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_541_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_542_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_543_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_544_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_545_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_546_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_547_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_548_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_549_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_550_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_551_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_552_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_553_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_554_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_555_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_556_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_557_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_558_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_559_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_560_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_561_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_562_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_563_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_564_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_565_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_566_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_567_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_568_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_569_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_570_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_571_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_572_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_573_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_574_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_575_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_576_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_577_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_578_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_579_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_580_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_581_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_582_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_583_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_584_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_585_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_586_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_587_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_588_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_589_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_590_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_591_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_592_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_593_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_594_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_595_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_596_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_597_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_598_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_599_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_600_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_601_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_602_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_603_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_604_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_605_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_606_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_607_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_608_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_609_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_610_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_611_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_612_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_613_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_614_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_615_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_616_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_617_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_618_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_619_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_620_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_621_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_622_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_623_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_624_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_625_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_626_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_627_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_628_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_629_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_630_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_631_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_632_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_633_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_634_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_635_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_636_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_637_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_638_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_639_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_640_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_641_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_642_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_643_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_644_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_645_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_646_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_647_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_648_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_649_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_650_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_651_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_652_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_653_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_654_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_655_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_656_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_657_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_658_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_659_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_660_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_661_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_662_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_663_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_664_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_665_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_666_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_667_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_668_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_669_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_670_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_671_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_672_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_673_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_674_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_675_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_676_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_677_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_678_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_679_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_680_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_681_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_682_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_683_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_684_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_685_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_686_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_687_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_688_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_689_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_690_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_691_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_692_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_693_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_694_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_695_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_696_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_697_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_698_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_699_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_700_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_701_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_702_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_703_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_704_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_705_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_706_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_707_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_708_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_709_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_710_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_711_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_712_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_713_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_714_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_715_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_716_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_717_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_718_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_719_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_720_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_721_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_722_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_723_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_724_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_725_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_726_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_727_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_728_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_729_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_730_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_731_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_732_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_733_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_734_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_735_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_736_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_737_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_738_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_739_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_740_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_741_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_742_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_743_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_744_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_745_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_746_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_747_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_748_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_749_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_750_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_751_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_752_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_753_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_754_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_755_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_756_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_757_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_758_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_759_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_760_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_761_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_762_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_763_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_764_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_765_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_766_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_767_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_768_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_769_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_770_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_771_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_772_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_773_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_774_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_775_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_776_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_777_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_778_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_779_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_780_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_781_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_782_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_783_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_784_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_785_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_786_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_787_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_788_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_789_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_790_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_791_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_792_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_793_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_794_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_795_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_796_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_797_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_798_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_799_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_800_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_801_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_802_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_803_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_804_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_805_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_806_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_807_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_808_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_809_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_810_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_811_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_812_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_813_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_814_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_815_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_816_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_817_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_818_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_819_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_820_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_821_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_822_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_823_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_824_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_825_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_826_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_827_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_828_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_829_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_830_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_831_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_832_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_833_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_834_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_835_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_836_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_837_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_838_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_839_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_840_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_841_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_842_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_843_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_844_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_845_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_846_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_847_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_848_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_849_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_850_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_851_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_852_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_853_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_854_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_855_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_856_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_857_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_858_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_859_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_860_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_861_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_862_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_863_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_864_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_865_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_866_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_867_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_868_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_869_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_870_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_871_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_872_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_873_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_874_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_875_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_876_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_877_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_878_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_879_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_880_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_881_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_882_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_883_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_884_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_885_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_886_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_887_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_888_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_889_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_890_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_891_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_892_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_893_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_894_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_895_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_896_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_897_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_898_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_899_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_900_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_901_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_902_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_903_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_904_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_905_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_906_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_907_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_908_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_909_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_910_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_911_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_912_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_913_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_914_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_915_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_916_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_917_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_918_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_919_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_920_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_921_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_922_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_923_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_924_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_925_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_926_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_927_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_928_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_929_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_930_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_931_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_932_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_933_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_934_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_935_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_936_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_937_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_938_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_939_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_940_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_941_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_942_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_943_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_944_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_945_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_946_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_947_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_948_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_949_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_950_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_951_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_952_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_953_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_954_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_955_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_956_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_957_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_958_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_959_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_960_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_961_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_962_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_963_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_964_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_965_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_966_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_967_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_968_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_969_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_970_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_971_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_972_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_973_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_974_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_975_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_976_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_977_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_978_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_979_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_980_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_981_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_982_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_983_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_984_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_985_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_986_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_987_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_988_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_989_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_990_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_991_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_992_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_993_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_994_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_995_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_996_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_997_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_998_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_999_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1000_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1001_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1002_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1003_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1004_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1005_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1006_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1007_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1008_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1009_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1010_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1011_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1012_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1013_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1014_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1015_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1016_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1017_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_1018_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1019_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1020_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1021_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1022_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1023_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1024_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1025_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1026_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1027_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1028_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_1029_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_1030_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1031_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1032_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1033_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1034_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1035_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1036_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1037_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1038_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1039_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1040_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1041_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1042_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1043_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1044_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1045_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1046_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1047_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1048_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1049_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1050_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1051_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1052_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1053_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_1054_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1055_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1056_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1057_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1058_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1059_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1060_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1061_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1062_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1063_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1064_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_1065_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_1066_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1067_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1068_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1069_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1070_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1071_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1072_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1073_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1074_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1075_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1076_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1077_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1078_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1079_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1080_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1081_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1082_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1083_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1084_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1085_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1086_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1087_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1088_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1089_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_1090_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1091_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1092_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1093_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1094_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1095_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1096_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1097_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1098_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1099_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1100_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_1101_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_1102_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1103_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1104_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1105_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1106_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1107_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1108_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1109_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1110_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1111_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1112_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1113_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1114_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1115_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1116_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1117_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1118_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1119_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1120_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1121_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1122_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1123_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1124_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1125_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_1126_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1127_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1128_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1129_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1130_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1131_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1132_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1133_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1134_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1135_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1136_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_1137_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_1138_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1139_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1140_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1141_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1142_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1143_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1144_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1145_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1146_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1147_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1148_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1149_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1150_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1151_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1152_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1153_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1154_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1155_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1156_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1157_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1158_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1159_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1160_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1161_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_1162_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1163_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1164_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1165_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1166_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1167_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1168_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1169_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1170_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1171_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1172_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_1173_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_1174_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1175_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1176_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1177_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1178_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1179_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1180_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1181_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1182_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1183_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1184_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1185_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1186_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1187_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1188_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1189_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1190_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1191_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1192_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1193_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1194_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1195_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1196_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1197_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_1198_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1199_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1200_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1201_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1202_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1203_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1204_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1205_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1206_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1207_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1208_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_1209_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_1210_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1211_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1212_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1213_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1214_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1215_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1216_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1217_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1218_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1219_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1220_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1221_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1222_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1223_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1224_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1225_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1226_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1227_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1228_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1229_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1230_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1231_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1232_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1233_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_1234_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1235_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1236_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1237_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1238_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1239_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1240_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1241_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1242_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1243_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1244_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_1245_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_1246_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1247_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1248_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1249_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1250_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1251_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1252_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1253_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1254_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1255_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1256_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1257_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1258_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1259_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1260_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1261_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1262_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1263_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1264_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1265_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1266_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1267_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1268_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1269_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_1270_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1271_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1272_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1273_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1274_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1275_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1276_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1277_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1278_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1279_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1280_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_1281_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_1282_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1283_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1284_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1285_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1286_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1287_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1288_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1289_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1290_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1291_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1292_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1293_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1294_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1295_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1296_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1297_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1298_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1299_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1300_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1301_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1302_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1303_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1304_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1305_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_1306_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1307_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1308_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1309_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1310_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1311_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1312_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1313_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1314_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1315_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1316_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_1317_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_1318_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1319_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1320_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1321_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1322_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1323_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1324_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1325_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1326_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1327_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1328_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1329_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1330_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1331_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1332_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1333_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1334_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1335_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1336_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1337_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1338_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1339_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1340_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1341_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_1342_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1343_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1344_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1345_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1346_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1347_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1348_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1349_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1350_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1351_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1352_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_1353_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_1354_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1355_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1356_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1357_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1358_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1359_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1360_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1361_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1362_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1363_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1364_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1365_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1366_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1367_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1368_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1369_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1370_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1371_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1372_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1373_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1374_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1375_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1376_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1377_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_1378_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1379_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1380_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1381_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1382_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1383_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1384_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1385_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1386_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1387_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1388_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_1389_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_1390_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1391_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1392_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1393_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1394_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1395_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1396_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1397_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1398_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1399_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1400_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1401_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1402_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1403_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1404_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1405_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1406_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1407_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1408_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1409_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1410_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1411_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1412_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1413_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_1414_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1415_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1416_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1417_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1418_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1419_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1420_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1421_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1422_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1423_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1424_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_1425_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_1426_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1427_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1428_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1429_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1430_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1431_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1432_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1433_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1434_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1435_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1436_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1437_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1438_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1439_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1440_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1441_END
### DropdownMenu.ViewportImpl

This component is the implementation detail for the DropdownMenu.Viewport component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1442_END
### DropdownMenu.SubImpl

This component is the implementation detail for the DropdownMenu.Sub component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1443_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1444_END
### DropdownMenu.PortalImpl

This component is the implementation detail for the DropdownMenu.Portal component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1445_END
### DropdownMenu.RootImpl

This component is the implementation detail for the DropdownMenu.Root component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1446_END
### DropdownMenu.TriggerItemImpl

This component is the implementation detail for the DropdownMenu.TriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1447_END
### DropdownMenu.SubTriggerItemImpl

This component is the implementation detail for the DropdownMenu.SubTriggerItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1448_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1449_END
### DropdownMenu.Sub

This component is used to create nested dropdown menus.
GRAVITY_TRANSLATION_BLOCK_1450_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1451_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1452_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1453_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_1454_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1455_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1456_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1457_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1458_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a selected checkbox dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1459_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected radio dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1460_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger element.
GRAVITY_TRANSLATION_BLOCK_1461_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu. This is the area within which the dropdown menu content is displayed.
GRAVITY_TRANSLATION_BLOCK_1462_END
### DropdownMenu.ContentImpl

This component is the implementation detail for the DropdownMenu.Content component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1463_END
### DropdownMenu.SubContentImpl

This component is the implementation detail for the DropdownMenu.SubContent component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1464_END
### DropdownMenu.ItemImpl

This component is the implementation detail for the DropdownMenu.Item component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1465_END
### DropdownMenu.CheckboxItemImpl

This component is the implementation detail for the DropdownMenu.CheckboxItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1466_END
### DropdownMenu.RadioItemImpl

This component is the implementation detail for the DropdownMenu.RadioItem component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1467_END
### DropdownMenu.SubTriggerImpl

This component is the implementation detail for the DropdownMenu.SubTrigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1468_END
### DropdownMenu.TriggerImpl

This component is the implementation detail for the DropdownMenu.Trigger component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1469_END
### DropdownMenu.GroupImpl

This component is the implementation detail for the DropdownMenu.Group component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1470_END
### DropdownMenu.LabelImpl

This component is the implementation detail for the DropdownMenu.Label component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1471_END
### DropdownMenu.SeparatorImpl

This component is the implementation detail for the DropdownMenu.Separator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1472_END
### DropdownMenu.ScrollAreaImpl

This component is the implementation detail for the DropdownMenu.ScrollArea component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1473_END
### DropdownMenu.ItemIndicatorImpl

This component is the implementation detail for the DropdownMenu.ItemIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1474_END
### DropdownMenu.CheckboxIndicatorImpl

This component is the implementation detail for the DropdownMenu.CheckboxIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1475_END
### DropdownMenu.RadioIndicatorImpl

This component is the implementation detail for the DropdownMenu.RadioIndicator component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1476_END
### DropdownMenu.ArrowImpl

This component is the implementation detail for the DropdownMenu.Arrow component. It is not intended to be used directly.
GRAVITY_TRANSLATION_BLOCK_1477_END
### DropdownMenu.ViewportImpl

This component is the implementation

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