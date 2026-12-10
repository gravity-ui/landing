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

El ejemplo anterior está simplificado en exceso para demostrar la idea del alternador de menú personalizable. En una aplicación real, generalmente se recomienda que el alternador de menú clickeable sea un componente accesible con teclado y otras tecnologías de asistencia, como un botón.

## Iconos personalizados

Puedes añadir iconos personalizados a un elemento de `DropdownMenu` usando la propiedad `iconStart` o `iconEnd`. Por defecto, los elementos de `DropdownMenu` no llevan iconos.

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
| `children`                 | Contenido personalizado dentro del popup del menú.                                                              |                 `React.ReactNode`                  |               |

### DropdownMenuItem

Este tipo describe los elementos individuales de un menú desplegable.
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This component renders a menu that can be triggered by a button or other element.
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenu.Item

This component renders an individual dropdown menu item. It should be used as a child of `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu.Separator

This component renders a separator line between dropdown menu items. It should be used as a child of `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.Trigger

This component renders the element that triggers the dropdown menu. It should be used as a child of `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.Content

This component renders the content of the dropdown menu. It should be used as a child of `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.Group

This component renders a group of dropdown menu items. It should be used as a child of `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items. It should be used as a child of `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu. It should be used as a child of `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu. It should be used as a child of `DropdownMenu`.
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
### DropdownMenu.Portal

This component renders the dropdown menu content in a portal. This is useful for positioning the menu outside of its parent element.
GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_15_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenu.ItemIndicator

This component renders an indicator for selected items in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenu.Arrow

This component renders an arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenu.Root

This component is the root of the dropdown menu. It should wrap all other dropdown menu components.
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenu.TriggerItem

This component renders a trigger item in a dropdown menu. It should be used as a child of `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenu.RadioGroup

This component renders a group of radio items in a dropdown menu. It should be used as a child of `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenu.Checkbox

This component renders a checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenu.Radio

This component renders a radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenu.ItemText

This component renders the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenu.SubTriggerText

This component renders the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenu.LabelText

This component renders the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenu.SeparatorLine

This component renders a line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenu.ContentWrapper

This component renders a wrapper for the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenu.ItemIndicatorWrapper

This component renders a wrapper for the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_29_END
### DropdownMenu.ArrowWrapper

This component renders a wrapper for the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_30_END
### DropdownMenu.TriggerWrapper

This component renders a wrapper for the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_31_END
### DropdownMenu.SubTriggerWrapper

This component renders a wrapper for the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_32_END
### DropdownMenu.SubContentWrapper

This component renders a wrapper for the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_33_END
### DropdownMenu.ScrollAreaWrapper

This component renders a wrapper for the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_34_END
### DropdownMenu.ViewportWrapper

This component renders a wrapper for the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_35_END
### DropdownMenu.CheckboxWrapper

This component renders a wrapper for the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_36_END
### DropdownMenu.RadioWrapper

This component renders a wrapper for the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_37_END
### DropdownMenu.ItemTextWrapper

This component renders a wrapper for the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_38_END
### DropdownMenu.SubTriggerTextWrapper

This component renders a wrapper for the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_39_END
### DropdownMenu.LabelTextWrapper

This component renders a wrapper for the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_40_END
### DropdownMenu.SeparatorLineWrapper

This component renders a wrapper for the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_41_END
### DropdownMenu.ContentWrapperWrapper

This component renders a wrapper for the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_42_END
### DropdownMenu.ItemIndicatorWrapperWrapper

This component renders a wrapper for the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_43_END
### DropdownMenu.ArrowWrapperWrapper

This component renders a wrapper for the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_44_END
### DropdownMenu.TriggerWrapperWrapper

This component renders a wrapper for the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_45_END
### DropdownMenu.SubTriggerWrapperWrapper

This component renders a wrapper for the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_46_END
### DropdownMenu.SubContentWrapperWrapper

This component renders a wrapper for the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_47_END
### DropdownMenu.ScrollAreaWrapperWrapper

This component renders a wrapper for the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_48_END
### DropdownMenu.ViewportWrapperWrapper

This component renders a wrapper for the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_49_END
### DropdownMenu.CheckboxWrapperWrapper

This component renders a wrapper for the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_50_END
### DropdownMenu.RadioWrapperWrapper

This component renders a wrapper for the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_51_END
### DropdownMenu.ItemTextWrapperWrapper

This component renders a wrapper for the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_52_END
### DropdownMenu.SubTriggerTextWrapperWrapper

This component renders a wrapper for the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_53_END
### DropdownMenu.LabelTextWrapperWrapper

This component renders a wrapper for the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_54_END
### DropdownMenu.SeparatorLineWrapperWrapper

This component renders a wrapper for the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_55_END
### DropdownMenu.ContentWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_56_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_57_END
### DropdownMenu.ArrowWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_58_END
### DropdownMenu.TriggerWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_59_END
### DropdownMenu.SubTriggerWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_60_END
### DropdownMenu.SubContentWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_61_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_62_END
### DropdownMenu.ViewportWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_63_END
### DropdownMenu.CheckboxWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_64_END
### DropdownMenu.RadioWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_65_END
### DropdownMenu.ItemTextWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_66_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_67_END
### DropdownMenu.LabelTextWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_68_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_69_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_70_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_71_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_72_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_73_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_74_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_75_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_76_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_77_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_78_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_79_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_80_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_81_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_82_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_83_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_84_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_85_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_86_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_87_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_88_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_89_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_90_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_91_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_92_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_93_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_94_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_95_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_96_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_97_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_98_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_99_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_100_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_101_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_102_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_103_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_104_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_105_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_106_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_107_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_108_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_109_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_110_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_111_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_112_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_113_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_114_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_115_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_116_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_117_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_118_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_119_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_120_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_121_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_122_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_123_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_124_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_125_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_126_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_127_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_128_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_129_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_130_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_131_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_132_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_133_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_134_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_135_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_136_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_137_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_138_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_139_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_140_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_141_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_142_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_143_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_144_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_145_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_146_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_147_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_148_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_149_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_150_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_151_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_152_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_153_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_154_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_155_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_156_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_157_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_158_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_159_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_160_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_161_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_162_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_163_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_164_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_165_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_166_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_167_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_168_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_169_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_170_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_171_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_172_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_173_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_174_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_175_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_176_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_177_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_178_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_179_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_180_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_181_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_182_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_183_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_184_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_185_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_186_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_187_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_188_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_189_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_190_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_191_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_192_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_193_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_194_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_195_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_196_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_197_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_198_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_199_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_200_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_201_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_202_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_203_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_204_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_205_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_206_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_207_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_208_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_209_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_210_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_211_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_212_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_213_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_214_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_215_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_216_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_217_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_218_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_219_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_220_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_221_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_222_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_223_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_224_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_225_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_226_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_227_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_228_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_229_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_230_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_231_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_232_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_233_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_234_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_235_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_236_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_237_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_238_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_239_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_240_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_241_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_242_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_243_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_244_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_245_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_246_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_247_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_248_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_249_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_250_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_251_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_252_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_253_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_254_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_255_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_256_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_257_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_258_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_259_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_260_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_261_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_262_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_263_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_264_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_265_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_266_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_267_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_268_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_269_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_270_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_271_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_272_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_273_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_274_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_275_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_276_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_277_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_278_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_279_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_280_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_281_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_282_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_283_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_284_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_285_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_286_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_287_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_288_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_289_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_290_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_291_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_292_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_293_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_294_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_295_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_296_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_297_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_298_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_299_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_300_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_301_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_302_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_303_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_304_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_305_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_306_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_307_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_308_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_309_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_310_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_311_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_312_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_313_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_314_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_315_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_316_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_317_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_318_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_319_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_320_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_321_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_322_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_323_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_324_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_325_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_326_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_327_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_328_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_329_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_330_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_331_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_332_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_333_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_334_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_335_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_336_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_337_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_338_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_339_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_340_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_341_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_342_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_343_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_344_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_345_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_346_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_347_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_348_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_349_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_350_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_351_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_352_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_353_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_354_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_355_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_356_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_357_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_358_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_359_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_360_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_361_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_362_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_363_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_364_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_365_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_366_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_367_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_368_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_369_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_370_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_371_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_372_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_373_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_374_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_375_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_376_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_377_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_378_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_379_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_380_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_381_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_382_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_383_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_384_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_385_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_386_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_387_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_388_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_389_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_390_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_391_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_392_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_393_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_394_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_395_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_396_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_397_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_398_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_399_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_400_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_401_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_402_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_403_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_404_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_405_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_406_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_407_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_408_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_409_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_410_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_411_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_412_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_413_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_414_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_415_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_416_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_417_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_418_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_419_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_420_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_421_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_422_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_423_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_424_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_425_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_426_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_427_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_428_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_429_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_430_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_431_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_432_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_433_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_434_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_435_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_436_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_437_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_438_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_439_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_440_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_441_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_442_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_443_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_444_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_445_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_446_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_447_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_448_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_449_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_450_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_451_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_452_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_453_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_454_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_455_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_456_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_457_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_458_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_459_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_460_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_461_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_462_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_463_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_464_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_465_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_466_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_467_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_468_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_469_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_470_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_471_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_472_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_473_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_474_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_475_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_476_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_477_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_478_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_479_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_480_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_481_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_482_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_483_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_484_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_485_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_486_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_487_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_488_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_489_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_490_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_491_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_492_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_493_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_494_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_495_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_496_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_497_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_498_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_499_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_500_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_501_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_502_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_503_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_504_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_505_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_506_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_507_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_508_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_509_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_510_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_511_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_512_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_513_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_514_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_515_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_516_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_517_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_518_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_519_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_520_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_521_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_522_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_523_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_524_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_525_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_526_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_527_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_528_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_529_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_530_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_531_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_532_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_533_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_534_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_535_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_536_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_537_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_538_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_539_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_540_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_541_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_542_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_543_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_544_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_545_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_546_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_547_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_548_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_549_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_550_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_551_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_552_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_553_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_554_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_555_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_556_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_557_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_558_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_559_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_560_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_561_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_562_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_563_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_564_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_565_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_566_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_567_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_568_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_569_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_570_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_571_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_572_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_573_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_574_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_575_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_576_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_577_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_578_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_579_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_580_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_581_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_582_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_583_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_584_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_585_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_586_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_587_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_588_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_589_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_590_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_591_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_592_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_593_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_594_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_595_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_596_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_597_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_598_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_599_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_600_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_601_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_602_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_603_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_604_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_605_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_606_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_607_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_608_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_609_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_610_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_611_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_612_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_613_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_614_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_615_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_616_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_617_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_618_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_619_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_620_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_621_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_622_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_623_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_624_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_625_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_626_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_627_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_628_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_629_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_630_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_631_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_632_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_633_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_634_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_635_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_636_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_637_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_638_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_639_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_640_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_641_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_642_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_643_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_644_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_645_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_646_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_647_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_648_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_649_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_650_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_651_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_652_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_653_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_654_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_655_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_656_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_657_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_658_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_659_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_660_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_661_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_662_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_663_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the scrollable area within the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_664_END
### DropdownMenu.ViewportWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the viewport of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_665_END
### DropdownMenu.CheckboxWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the checkbox within a `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_666_END
### DropdownMenu.RadioWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the radio button within a `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_667_END
### DropdownMenu.ItemTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_668_END
### DropdownMenu.SubTriggerTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_669_END
### DropdownMenu.LabelTextWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the text of a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_670_END
### DropdownMenu.SeparatorLineWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the line that separates dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_671_END
### DropdownMenu.ContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_672_END
### DropdownMenu.ItemIndicatorWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the indicator of a selected dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_673_END
### DropdownMenu.ArrowWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the arrow that points from the dropdown menu content to the trigger.
GRAVITY_TRANSLATION_BLOCK_674_END
### DropdownMenu.TriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_675_END
### DropdownMenu.SubTriggerWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_676_END
### DropdownMenu.SubContentWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the nested dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_677_END
### DropdownMenu.ScrollAreaWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapperWrapper

This component renders a wrapper for the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the wrapper of the

| Nombre         | Descripción                                                                                                                                                              |                      Tipo                      | Por defecto |
| :------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :-------: |
| `text`       | Contenido del elemento del menú.                                                                                                                                         |               `React.ReactNode`                |           |
| `action`     | Manejador de clics del elemento del menú. Recibe los parámetros del componente padre del menú desplegable (tanto `event` como `data`).                                  | `(event: React.MouseEvent, data: any) => void` |           |
| `iconStart`  | Icono del elemento del menú antes del contenido del elemento.                                                                                                              |               `React.ReactNode`                |           |
| `iconEnd`    | Icono del elemento del menú después del contenido del elemento. Se ignora si el elemento tiene un submenú.                                                                 |               `React.ReactNode`                |           |
| `hidden`     | Determina si el elemento está oculto.                                                                                                                                    |                   `boolean`                    |           |
| `disabled`   | Determina si el elemento está deshabilitado.                                                                                                                             |                   `boolean`                    |           |
| `href`       | El elemento del menú con esta propiedad se convierte en un enlace a la ubicación especificada.                                                                             |                    `string`                    |           |
| `target`     | Igual que el atributo `target` de la etiqueta `<a>`.                                                                                                                     |                    `string`                    |           |
| `rel`        | Igual que el atributo `rel` de la etiqueta `<a>`.                                                                                                                        |                    `string`                    |           |
| `extraProps` | Propiedades adicionales del elemento del menú.                                                                                                                           |                    `object`                    |           |
| `title`      | Texto de la información sobre herramientas (tooltip).                                                                                                                    |                    `string`                    |           |
| `className`  | Valor del atributo `class` de HTML.                                                                                                                                       |                    `string`                    |           |
| `items`      | Elementos del submenú.                                                                                                                                                   |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |           |
| `popupProps` | Propiedades del popup del submenú.                                                                                                                                       |                    `string`                    |           |
| `path`       | Ruta de los índices desde la raíz hasta el elemento actual.                                                                                                              |                   `number[]`                   |           |
| `closeMenu`  | Callback personalizado `closeMenu`. Se puede llamar en lugar de cerrar el menú principal y se utiliza para cerrar submenús antes del menú principal.                   |                  `() => void`                  |           |

### SwitcherProps

| Nombre        | Descripción                                                              |     Tipo     |
| :------------ | :----------------------------------------------------------------------- | :----------: |
| `onClick`   | Se llama cuando se hace clic en el selector.                           | `() => void` |
| `onKeyDown` | Se llama cuando el selector tiene el foco y se presiona la tecla de acción. | `() => void` |