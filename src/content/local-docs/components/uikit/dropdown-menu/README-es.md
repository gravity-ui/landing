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

El ejemplo anterior está sobredimensionado para demostrar la idea del alternador de menú personalizable. En una aplicación real, generalmente se recomienda que el alternador de menú clickeable sea un componente accesible con teclado y otras tecnologías de asistencia, como un botón.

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
| `children`                 | Contenido personalizado dentro del elemento emergente del menú.                                                              |                 `React.ReactNode`                  |               |

### DropdownMenuItem

Este tipo describe los elementos individuales de un menú desplegable.
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This component renders a menu with a list of `DropdownMenuItem` components.
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenu.CheckboxItem

This component renders a dropdown menu item with a checkbox.
GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenu.RadioItem

This component renders a dropdown menu item with a radio button.
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenu.Sub

This component renders a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenu.SubTrigger

This component renders the trigger for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenu.SubContent

This component renders the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenu.SubLabel

This component renders a label for a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenu.SubSeparator

This component renders a separator between items in a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_15_END
### DropdownMenu.SubCheckboxItem

This component renders a nested dropdown menu item with a checkbox.
GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenu.SubRadioItem

This component renders a nested dropdown menu item with a radio button.
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenu.SubGroup

This component renders a group of items in a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenu.SubGroupLabel

This component renders a label for a group of items in a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenu.SubGroupSeparator

This component renders a separator between items in a group within a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenu.SubGroupCheckboxItem

This component renders an item with a checkbox in a group within a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenu.SubGroupRadioItem

This component renders an item with a radio button in a group within a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenu.SubGroupItem

This component renders an individual item within a group in a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenu.SubItem

This component renders an individual item within a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenu.SubContent.Item

This component renders an individual item within the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenu.SubContent.Group

This component renders a group of items within the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenu.SubContent.Label

This component renders a label for a group of items within the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenu.SubContent.Separator

This component renders a separator between items within the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenu.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_29_END
### DropdownMenu.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_30_END
### DropdownMenu.SubContent.Sub

This component renders a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_31_END
### DropdownMenu.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_32_END
### DropdownMenu.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_33_END
### DropdownMenu.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_34_END
### DropdownMenu.SubContent.SubSeparator

This component renders a separator between items in a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_35_END
### DropdownMenu.SubContent.SubCheckboxItem

This component renders a nested dropdown menu item with a checkbox within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_36_END
### DropdownMenu.SubContent.SubRadioItem

This component renders a nested dropdown menu item with a radio button within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_37_END
### DropdownMenu.SubContent.SubGroup

This component renders a group of items in a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_38_END
### DropdownMenu.SubContent.SubGroupLabel

This component renders a label for a group of items in a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_39_END
### DropdownMenu.SubContent.SubGroupSeparator

This component renders a separator between items in a group within a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_40_END
### DropdownMenu.SubContent.SubGroupCheckboxItem

This component renders an item with a checkbox in a group within a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_41_END
### DropdownMenu.SubContent.SubGroupRadioItem

This component renders an item with a radio button in a group within a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_42_END
### DropdownMenu.SubContent.SubGroupItem

This component renders an individual item within a group in a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_43_END
### DropdownMenu.SubContent.SubItem

This component renders an individual item within a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_44_END
### DropdownMenu.SubContent.SubContent.Item

This component renders an individual item within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_45_END
### DropdownMenu.SubContent.SubContent.Group

This component renders a group of items within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_46_END
### DropdownMenu.SubContent.SubContent.Label

This component renders a label for a group of items within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_47_END
### DropdownMenu.SubContent.SubContent.Separator

This component renders a separator between items within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_48_END
### DropdownMenu.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_49_END
### DropdownMenu.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_50_END
### DropdownMenu.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_51_END
### DropdownMenu.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_52_END
### DropdownMenu.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_53_END
### DropdownMenu.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_54_END
### DropdownMenu.SubContent.SubContent.SubSeparator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_55_END
### DropdownMenu.SubContent.SubContent.SubCheckboxItem

This component renders a nested dropdown menu item with a checkbox within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_56_END
### DropdownMenu.SubContent.SubContent.SubRadioItem

This component renders a nested dropdown menu item with a radio button within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_57_END
### DropdownMenu.SubContent.SubContent.SubGroup

This component renders a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_58_END
### DropdownMenu.SubContent.SubContent.SubGroupLabel

This component renders a label for a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_59_END
### DropdownMenu.SubContent.SubContent.SubGroupSeparator

This component renders a separator between items in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_60_END
### DropdownMenu.SubContent.SubContent.SubGroupCheckboxItem

This component renders an item with a checkbox in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_61_END
### DropdownMenu.SubContent.SubContent.SubGroupRadioItem

This component renders an item with a radio button in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_62_END
### DropdownMenu.SubContent.SubContent.SubGroupItem

This component renders an individual item within a group in a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_63_END
### DropdownMenu.SubContent.SubContent.SubItem

This component renders an individual item within a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_64_END
### DropdownMenu.SubContent.SubContent.SubContent.Item

This component renders an individual item within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_65_END
### DropdownMenu.SubContent.SubContent.SubContent.Group

This component renders a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_66_END
### DropdownMenu.SubContent.SubContent.SubContent.Label

This component renders a label for a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_67_END
### DropdownMenu.SubContent.SubContent.SubContent.Separator

This component renders a separator between items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_68_END
### DropdownMenu.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_69_END
### DropdownMenu.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_70_END
### DropdownMenu.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_71_END
### DropdownMenu.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_72_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_73_END
### DropdownMenu.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_74_END
### DropdownMenu.SubContent.SubContent.SubContent.SubSeparator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_75_END
### DropdownMenu.SubContent.SubContent.SubContent.SubCheckboxItem

This component renders a nested dropdown menu item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_76_END
### DropdownMenu.SubContent.SubContent.SubContent.SubRadioItem

This component renders a nested dropdown menu item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_77_END
### DropdownMenu.SubContent.SubContent.SubContent.SubGroup

This component renders a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_78_END
### DropdownMenu.SubContent.SubContent.SubContent.SubGroupLabel

This component renders a label for a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_79_END
### DropdownMenu.SubContent.SubContent.SubContent.SubGroupSeparator

This component renders a separator between items in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_80_END
### DropdownMenu.SubContent.SubContent.SubContent.SubGroupCheckboxItem

This component renders an item with a checkbox in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_81_END
### DropdownMenu.SubContent.SubContent.SubContent.SubGroupRadioItem

This component renders an item with a radio button in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_82_END
### DropdownMenu.SubContent.SubContent.SubContent.SubGroupItem

This component renders an individual item within a group in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_83_END
### DropdownMenu.SubContent.SubContent.SubContent.SubItem

This component renders an individual item within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_84_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.Item

This component renders an individual item within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_85_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.Group

This component renders a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_86_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.Label

This component renders a label for a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_87_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_88_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_89_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_90_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_91_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_92_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_93_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_94_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubSeparator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_95_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubCheckboxItem

This component renders a nested dropdown menu item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_96_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubRadioItem

This component renders a nested dropdown menu item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_97_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubGroup

This component renders a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_98_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubGroupLabel

This component renders a label for a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_99_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubGroupSeparator

This component renders a separator between items in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_100_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubGroupCheckboxItem

This component renders an item with a checkbox in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_101_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubGroupRadioItem

This component renders an item with a radio button in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_102_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubGroupItem

This component renders an individual item within a group in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_103_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubItem

This component renders an individual item within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_104_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.Item

This component renders an individual item within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_105_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.Group

This component renders a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_106_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.Label

This component renders a label for a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_107_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_108_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_109_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_110_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_111_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_112_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_113_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_114_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubSeparator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_115_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubCheckboxItem

This component renders a nested dropdown menu item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_116_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubRadioItem

This component renders a nested dropdown menu item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_117_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroup

This component renders a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_118_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupLabel

This component renders a label for a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_119_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupSeparator

This component renders a separator between items in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_120_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupCheckboxItem

This component renders an item with a checkbox in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_121_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupRadioItem

This component renders an item with a radio button in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_122_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupItem

This component renders an individual item within a group in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_123_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubItem

This component renders an individual item within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_124_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Item

This component renders an individual item within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_125_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Group

This component renders a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_126_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Label

This component renders a label for a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_127_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_128_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_129_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_130_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_131_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_132_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_133_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_134_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubSeparator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_135_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubCheckboxItem

This component renders a nested dropdown menu item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_136_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubRadioItem

This component renders a nested dropdown menu item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_137_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroup

This component renders a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_138_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupLabel

This component renders a label for a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_139_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupSeparator

This component renders a separator between items in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_140_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupCheckboxItem

This component renders an item with a checkbox in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_141_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupRadioItem

This component renders an item with a radio button in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_142_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupItem

This component renders an individual item within a group in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_143_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubItem

This component renders an individual item within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_144_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Item

This component renders an individual item within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_145_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Group

This component renders a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_146_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Label

This component renders a label for a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_147_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_148_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_149_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_150_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_151_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_152_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_153_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_154_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubSeparator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_155_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubCheckboxItem

This component renders a nested dropdown menu item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_156_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubRadioItem

This component renders a nested dropdown menu item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_157_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroup

This component renders a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_158_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupLabel

This component renders a label for a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_159_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupSeparator

This component renders a separator between items in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_160_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupCheckboxItem

This component renders an item with a checkbox in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_161_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupRadioItem

This component renders an item with a radio button in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_162_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupItem

This component renders an individual item within a group in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_163_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubItem

This component renders an individual item within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_164_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Item

This component renders an individual item within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_165_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Group

This component renders a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_166_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Label

This component renders a label for a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_167_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_168_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_169_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_170_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_171_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_172_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_173_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_174_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubSeparator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_175_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubCheckboxItem

This component renders a nested dropdown menu item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_176_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubRadioItem

This component renders a nested dropdown menu item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_177_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroup

This component renders a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_178_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupLabel

This component renders a label for a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_179_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupSeparator

This component renders a separator between items in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_180_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupCheckboxItem

This component renders an item with a checkbox in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_181_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupRadioItem

This component renders an item with a radio button in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_182_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupItem

This component renders an individual item within a group in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_183_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubItem

This component renders an individual item within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_184_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Item

This component renders an individual item within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_185_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Group

This component renders a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_186_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Label

This component renders a label for a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_187_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_188_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_189_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_190_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_191_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_192_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_193_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_194_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubSeparator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_195_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubCheckboxItem

This component renders a nested dropdown menu item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_196_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubRadioItem

This component renders a nested dropdown menu item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_197_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroup

This component renders a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_198_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupLabel

This component renders a label for a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_199_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupSeparator

This component renders a separator between items in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_200_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupCheckboxItem

This component renders an item with a checkbox in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_201_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupRadioItem

This component renders an item with a radio button in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_202_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupItem

This component renders an individual item within a group in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_203_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubItem

This component renders an individual item within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_204_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Item

This component renders an individual item within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_205_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Group

This component renders a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_206_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Label

This component renders a label for a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_207_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_208_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_209_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_210_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_211_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_212_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_213_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_214_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubSeparator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_215_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubCheckboxItem

This component renders a nested dropdown menu item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_216_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubRadioItem

This component renders a nested dropdown menu item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_217_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroup

This component renders a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_218_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupLabel

This component renders a label for a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_219_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupSeparator

This component renders a separator between items in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_220_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupCheckboxItem

This component renders an item with a checkbox in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_221_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupRadioItem

This component renders an item with a radio button in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_222_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupItem

This component renders an individual item within a group in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_223_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubItem

This component renders an individual item within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_224_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Item

This component renders an individual item within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_225_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Group

This component renders a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_226_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Label

This component renders a label for a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_227_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_228_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_229_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_230_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_231_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_232_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_233_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_234_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubSeparator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_235_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubCheckboxItem

This component renders a nested dropdown menu item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_236_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubRadioItem

This component renders a nested dropdown menu item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_237_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroup

This component renders a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_238_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupLabel

This component renders a label for a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_239_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupSeparator

This component renders a separator between items in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_240_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupCheckboxItem

This component renders an item with a checkbox in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_241_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupRadioItem

This component renders an item with a radio button in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_242_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupItem

This component renders an individual item within a group in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_243_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubItem

This component renders an individual item within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_244_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Item

This component renders an individual item within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_245_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Group

This component renders a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_246_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Label

This component renders a label for a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_247_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_248_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_249_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_250_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_251_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_252_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_253_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_254_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubSeparator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_255_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubCheckboxItem

This component renders a nested dropdown menu item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_256_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubRadioItem

This component renders a nested dropdown menu item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_257_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroup

This component renders a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_258_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupLabel

This component renders a label for a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_259_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupSeparator

This component renders a separator between items in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_260_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupCheckboxItem

This component renders an item with a checkbox in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_261_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupRadioItem

This component renders an item with a radio button in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_262_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupItem

This component renders an individual item within a group in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_263_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubItem

This component renders an individual item within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_264_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Item

This component renders an individual item within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_265_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Group

This component renders a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_266_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Label

This component renders a label for a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_267_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_268_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_269_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_270_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_271_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_272_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_273_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_274_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubSeparator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_275_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubCheckboxItem

This component renders a nested dropdown menu item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_276_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubRadioItem

This component renders a nested dropdown menu item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_277_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroup

This component renders a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_278_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupLabel

This component renders a label for a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_279_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupSeparator

This component renders a separator between items in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_280_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupCheckboxItem

This component renders an item with a checkbox in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_281_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupRadioItem

This component renders an item with a radio button in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_282_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupItem

This component renders an individual item within a group in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_283_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubItem

This component renders an individual item within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_284_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Item

This component renders an individual item within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_285_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Group

This component renders a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_286_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Label

This component renders a label for a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_287_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_288_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_289_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_290_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_291_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_292_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_293_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_294_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubSeparator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_295_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubCheckboxItem

This component renders a nested dropdown menu item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_296_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubRadioItem

This component renders a nested dropdown menu item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_297_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroup

This component renders a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_298_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupLabel

This component renders a label for a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_299_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupSeparator

This component renders a separator between items in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_300_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupCheckboxItem

This component renders an item with a checkbox in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_301_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupRadioItem

This component renders an item with a radio button in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_302_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupItem

This component renders an individual item within a group in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_303_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubItem

This component renders an individual item within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_304_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Item

This component renders an individual item within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_305_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Group

This component renders a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_306_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Label

This component renders a label for a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_307_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_308_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_309_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_310_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_311_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_312_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_313_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_314_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubSeparator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_315_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubCheckboxItem

This component renders a nested dropdown menu item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_316_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubRadioItem

This component renders a nested dropdown menu item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_317_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroup

This component renders a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_318_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupLabel

This component renders a label for a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_319_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupSeparator

This component renders a separator between items in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_320_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupCheckboxItem

This component renders an item with a checkbox in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_321_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupRadioItem

This component renders an item with a radio button in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_322_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupItem

This component renders an individual item within a group in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_323_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubItem

This component renders an individual item within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_324_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Item

This component renders an individual item within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_325_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Group

This component renders a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_326_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Label

This component renders a label for a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_327_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_328_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_329_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_330_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_331_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_332_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_333_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_334_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubSeparator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_335_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubCheckboxItem

This component renders a nested dropdown menu item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_336_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubRadioItem

This component renders a nested dropdown menu item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_337_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroup

This component renders a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_338_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupLabel

This component renders a label for a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_339_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupSeparator

This component renders a separator between items in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_340_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupCheckboxItem

This component renders an item with a checkbox in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_341_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupRadioItem

This component renders an item with a radio button in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_342_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupItem

This component renders an individual item within a group in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_343_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubItem

This component renders an individual item within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_344_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Item

This component renders an individual item within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_345_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Group

This component renders a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_346_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Label

This component renders a label for a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_347_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_348_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_349_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_350_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_351_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_352_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_353_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_354_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubSeparator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_355_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubCheckboxItem

This component renders a nested dropdown menu item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_356_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubRadioItem

This component renders a nested dropdown menu item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_357_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroup

This component renders a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_358_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupLabel

This component renders a label for a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_359_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupSeparator

This component renders a separator between items in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_360_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupCheckboxItem

This component renders an item with a checkbox in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_361_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupRadioItem

This component renders an item with a radio button in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_362_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupItem

This component renders an individual item within a group in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_363_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubItem

This component renders an individual item within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_364_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Item

This component renders an individual item within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_365_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Group

This component renders a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_366_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Label

This component renders a label for a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_367_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_368_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_369_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_370_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_371_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_372_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_373_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_374_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubSeparator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_375_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubCheckboxItem

This component renders a nested dropdown menu item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_376_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubRadioItem

This component renders a nested dropdown menu item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_377_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroup

This component renders a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_378_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupLabel

This component renders a label for a group of items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_379_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupSeparator

This component renders a separator between items in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_380_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupCheckboxItem

This component renders an item with a checkbox in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_381_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupRadioItem

This component renders an item with a radio button in a group within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_382_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubGroupItem

This component renders an individual item within a group in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_383_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubItem

This component renders an individual item within a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_384_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Item

This component renders an individual item within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_385_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Group

This component renders a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_386_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Label

This component renders a label for a group of items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_387_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_388_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_389_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_390_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_391_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_392_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_393_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_394_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_395_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_396_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_397_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_398_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_399_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_400_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_401_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_402_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_403_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_404_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_405_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_406_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_407_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_408_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_409_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_410_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_411_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_412_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_413_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_414_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_415_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_416_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_417_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_418_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_419_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_420_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_421_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_422_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_423_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_424_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_425_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_426_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_427_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_428_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_429_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_430_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_431_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_432_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_433_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_434_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_435_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_436_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_437_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_438_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_439_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_440_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_441_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_442_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_443_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_444_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_445_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_446_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_447_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_448_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_449_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_450_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_451_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_452_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_453_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_454_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_455_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_456_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_457_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_458_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_459_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_460_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_461_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_462_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_463_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_464_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_465_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_466_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_467_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_468_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_469_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_470_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_471_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_472_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_473_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_474_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_475_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_476_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_477_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_478_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_479_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_480_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_481_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_482_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_483_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_484_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_485_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_486_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_487_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_488_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_489_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_490_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_491_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_492_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_493_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_494_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_495_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_496_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_497_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_498_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_499_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_500_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_501_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_502_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_503_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_504_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_505_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_506_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_507_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_508_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_509_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_510_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_511_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_512_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_513_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_514_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_515_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_516_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_517_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_518_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_519_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubLabel

This component renders a label for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_520_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Separator

This component renders a separator between items in a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_521_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.CheckboxItem

This component renders an item with a checkbox within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_522_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.RadioItem

This component renders an item with a radio button within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_523_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.Sub

This component renders a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_524_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubTrigger

This component renders the trigger for a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of a nested dropdown menu within the content of another nested dropdown menu.
GRAVITY_TRANSLATION_BLOCK_525_END
### DropdownMenu.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent.SubContent

This component renders the content of a nested dropdown menu within the content of a nested dropdown menu within the content

| Nombre         | Descripción                                                                                                                                                           |                      Tipo                      | Por defecto |
| :------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :-------: |
| `text`       | Contenido del elemento del menú.                                                                                                                                      |               `React.ReactNode`                |           |
| `action`     | Manejador de clics del elemento del menú. Recibe los parámetros del componente padre del menú desplegable (tanto `event` como `data`).                               | `(event: React.MouseEvent, data: any) => void` |           |
| `iconStart`  | Icono del elemento del menú antes del contenido del elemento.                                                                                                         |               `React.ReactNode`                |           |
| `iconEnd`    | Icono del elemento del menú después del contenido del elemento. Se ignora si el elemento tiene un submenú.                                                             |               `React.ReactNode`                |           |
| `hidden`     | Determina si el elemento está oculto.                                                                                                                                 |                   `boolean`                    |           |
| `disabled`   | Determina si el elemento está deshabilitado.                                                                                                                         |                   `boolean`                    |           |
| `href`       | El elemento del menú con esta propiedad se convierte en un enlace a la ubicación especificada.                                                                         |                    `string`                    |           |
| `target`     | Igual que el atributo `target` de la etiqueta `<a>`.                                                                                                                  |                    `string`                    |           |
| `rel`        | Igual que el atributo `rel` de la etiqueta `<a>`.                                                                                                                     |                    `string`                    |           |
| `extraProps` | Propiedades adicionales del elemento del menú.                                                                                                                        |                    `object`                    |           |
| `title`      | Texto de la información sobre herramientas (tooltip).                                                                                                                 |                    `string`                    |           |
| `className`  | Valor del atributo `class` de HTML.                                                                                                                                  |                    `string`                    |           |
| `items`      | Elementos del submenú.                                                                                                                                                |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |           |
| `popupProps` | Propiedades del popup del submenú.                                                                                                                                    |                    `string`                    |           |
| `path`       | Ruta de los índices desde la raíz hasta el elemento actual.                                                                                                           |                   `number[]`                   |           |
| `closeMenu`  | Callback personalizado `closeMenu`. Se puede llamar en lugar de cerrar el menú principal y se utiliza para cerrar submenús antes del menú principal.                 |                  `() => void`                  |           |

### SwitcherProps

| Nombre        | Descripción                                                    |     Tipo     |
| :------------ | :------------------------------------------------------------- | :----------: |
| `onClick`   | Se llama cuando se hace clic en el conmutador.                           | `() => void` |
| `onKeyDown` | Se llama cuando el conmutador tiene el foco y se presiona la tecla de acción. | `() => void` |