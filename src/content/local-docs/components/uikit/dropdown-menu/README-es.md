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
| `open`                     | Alterna la visibilidad del menú desplegable.                                                                  |                     `boolean`                      |               |
| `onOpenToggle`             | Se llama cuando el menú se abre o se cierra.                                                          |                    `() => void`                    |               |
| `onSwitcherClick`          | Se llama cuando se hace clic en `switcher`.                                                                 |       `React.MouseEventHandler<HTMLElement>`       |               |
| `hideOnScroll`             | Especifica si se debe ocultar el menú cuando se desplaza un elemento padre.                              |                     `boolean`                      |    `true`     |
| `children`                 | Contenido personalizado dentro del popup del menú.                                                              |                 `React.ReactNode`                  |               |

### DropdownMenuItem

Este tipo describe los elementos individuales de un menú desplegable.
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This component renders a menu with a list of `DropdownMenuItem` components.
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenu.Item

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenu.RadioItem

This component renders a radio item in a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenu.SubTrigger

This component renders the trigger for a submenu.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenu.SubLabel

This component renders a label for a submenu.
GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenu.SubSeparator

This component renders a separator between items in a submenu.
GRAVITY_TRANSLATION_BLOCK_15_END
### DropdownMenu.SubCheckboxItem

This component renders a checkbox item in a submenu.
GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenu.SubRadioItem

This component renders a radio item in a submenu.
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenu.SubGroup

This component renders a group of items in a submenu.
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenu.SubGroupLabel

This component renders a label for a group of items in a submenu.
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenu.SubGroupSeparator

This component renders a separator between items in a group within a submenu.
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenu.SubGroupCheckboxItem

This component renders a checkbox item in a group within a submenu.
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenu.SubGroupRadioItem

This component renders a radio item in a group within a submenu.
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenu.SubGroupTrigger

This component renders the trigger for a group within a submenu.
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenu.SubGroupContent

This component renders the content of a group within a submenu.
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenu.SubGroupItem

This component renders an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenu.SubGroupLabelItem

This component renders a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenu.SubGroupSeparatorItem

This component renders a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenu.SubGroupCheckboxItemItem

This component renders a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenu.SubGroupRadioItemItem

This component renders a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_29_END
### DropdownMenu.SubGroupTriggerItem

This component renders the trigger item for a group within a submenu.
GRAVITY_TRANSLATION_BLOCK_30_END
### DropdownMenu.SubGroupContentItem

This component renders the content item of a group within a submenu.
GRAVITY_TRANSLATION_BLOCK_31_END
### DropdownMenu.SubGroupLabelContent

This component renders the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_32_END
### DropdownMenu.SubGroupSeparatorContent

This component renders the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_33_END
### DropdownMenu.SubGroupCheckboxItemContent

This component renders the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_34_END
### DropdownMenu.SubGroupRadioItemContent

This component renders the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_35_END
### DropdownMenu.SubGroupTriggerContent

This component renders the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_36_END
### DropdownMenu.SubGroupItemContent

This component renders the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_37_END
### DropdownMenu.SubGroupLabelItemContent

This component renders the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_38_END
### DropdownMenu.SubGroupSeparatorItemContent

This component renders the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_39_END
### DropdownMenu.SubGroupCheckboxItemItemContent

This component renders the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_40_END
### DropdownMenu.SubGroupRadioItemItemContent

This component renders the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_41_END
### DropdownMenu.SubGroupTriggerItemContent

This component renders the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_42_END
### DropdownMenu.SubGroupItemContentContent

This component renders the content of the content item of a group within a submenu.
GRAVITY_TRANSLATION_BLOCK_43_END
### DropdownMenu.SubGroupLabelContentContent

This component renders the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_44_END
### DropdownMenu.SubGroupSeparatorContentContent

This component renders the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_45_END
### DropdownMenu.SubGroupCheckboxItemContentContent

This component renders the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_46_END
### DropdownMenu.SubGroupRadioItemContentContent

This component renders the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_47_END
### DropdownMenu.SubGroupTriggerContentContent

This component renders the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_48_END
### DropdownMenu.SubGroupItemContentContent

This component renders the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_49_END
### DropdownMenu.SubGroupLabelItemContentContent

This component renders the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_50_END
### DropdownMenu.SubGroupSeparatorItemContentContent

This component renders the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_51_END
### DropdownMenu.SubGroupCheckboxItemItemContentContent

This component renders the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_52_END
### DropdownMenu.SubGroupRadioItemItemContentContent

This component renders the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_53_END
### DropdownMenu.SubGroupTriggerItemContentContent

This component renders the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_54_END
### DropdownMenu.SubGroupItemContentContentContent

This component renders the content of the content of the content item of a group within a submenu.
GRAVITY_TRANSLATION_BLOCK_55_END
### DropdownMenu.SubGroupLabelContentContentContent

This component renders the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_56_END
### DropdownMenu.SubGroupSeparatorContentContentContent

This component renders the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_57_END
### DropdownMenu.SubGroupCheckboxItemContentContentContent

This component renders the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_58_END
### DropdownMenu.SubGroupRadioItemContentContentContent

This component renders the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_59_END
### DropdownMenu.SubGroupTriggerContentContentContent

This component renders the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_60_END
### DropdownMenu.SubGroupItemContentContentContent

This component renders the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_61_END
### DropdownMenu.SubGroupLabelItemContentContentContent

This component renders the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_62_END
### DropdownMenu.SubGroupSeparatorItemContentContentContent

This component renders the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_63_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContent

This component renders the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_64_END
### DropdownMenu.SubGroupRadioItemItemContentContentContent

This component renders the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_65_END
### DropdownMenu.SubGroupTriggerItemContentContentContent

This component renders the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_66_END
### DropdownMenu.SubGroupItemContentContentContentContent

This component renders the content of the content of the content of the content item of a group within a submenu.
GRAVITY_TRANSLATION_BLOCK_67_END
### DropdownMenu.SubGroupLabelContentContentContentContent

This component renders the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_68_END
### DropdownMenu.SubGroupSeparatorContentContentContentContent

This component renders the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_69_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContent

This component renders the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_70_END
### DropdownMenu.SubGroupRadioItemContentContentContentContent

This component renders the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_71_END
### DropdownMenu.SubGroupTriggerContentContentContentContent

This component renders the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_72_END
### DropdownMenu.SubGroupItemContentContentContentContent

This component renders the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_73_END
### DropdownMenu.SubGroupLabelItemContentContentContentContent

This component renders the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_74_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContent

This component renders the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_75_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContent

This component renders the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_76_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContent

This component renders the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_77_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContent

This component renders the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_78_END
### DropdownMenu.SubGroupItemContentContentContentContentContent

This component renders the content of the content of the content of the content of the content item of a group within a submenu.
GRAVITY_TRANSLATION_BLOCK_79_END
### DropdownMenu.SubGroupLabelContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_80_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_81_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_82_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_83_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_84_END
### DropdownMenu.SubGroupItemContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_85_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_86_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_87_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_88_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_89_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_90_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content item of a group within a submenu.
GRAVITY_TRANSLATION_BLOCK_91_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_92_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_93_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_94_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_95_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_96_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_97_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_98_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_99_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_100_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_101_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_102_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content item of a group within a submenu.
GRAVITY_TRANSLATION_BLOCK_103_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_104_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_105_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_106_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_107_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_108_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_109_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_110_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_111_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_112_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_113_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_114_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content item of a group within a submenu.
GRAVITY_TRANSLATION_BLOCK_115_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_116_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_117_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_118_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_119_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_120_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_121_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_122_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_123_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_124_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_125_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_126_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content item of a group within a submenu.
GRAVITY_TRANSLATION_BLOCK_127_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_128_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_129_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_130_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_131_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_132_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_133_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_134_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_135_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_136_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_137_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_138_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content item of a group within a submenu.
GRAVITY_TRANSLATION_BLOCK_139_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_140_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_141_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_142_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_143_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_144_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_145_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_146_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_147_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_148_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_149_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_150_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content item of a group within a submenu.
GRAVITY_TRANSLATION_BLOCK_151_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_152_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_153_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_154_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_155_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_156_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_157_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_158_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_159_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_160_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_161_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_162_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content item of a group within a submenu.
GRAVITY_TRANSLATION_BLOCK_163_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_164_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_165_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_166_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_167_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_168_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_169_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_170_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_171_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_172_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_173_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_174_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content item of a group within a submenu.
GRAVITY_TRANSLATION_BLOCK_175_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_176_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_177_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_178_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_179_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_180_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_181_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_182_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_183_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_184_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_185_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_186_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content item of a group within a submenu.
GRAVITY_TRANSLATION_BLOCK_187_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_188_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_189_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_190_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_191_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_192_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_193_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_194_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_195_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_196_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_197_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_198_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content item of a group within a submenu.
GRAVITY_TRANSLATION_BLOCK_199_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_200_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_201_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_202_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_203_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_204_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_205_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_206_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_207_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_208_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_209_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_210_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content item of a group within a submenu.
GRAVITY_TRANSLATION_BLOCK_211_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_212_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_213_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_214_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_215_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_216_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_217_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_218_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_219_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_220_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_221_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_222_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content item of a group within a submenu.
GRAVITY_TRANSLATION_BLOCK_223_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_224_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_225_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_226_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_227_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_228_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_229_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_230_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_231_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_232_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_233_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_234_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content item of a group within a submenu.
GRAVITY_TRANSLATION_BLOCK_235_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_236_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_237_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_238_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_239_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_240_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_241_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_242_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_243_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_244_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_245_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_246_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_247_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_248_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_249_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_250_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_251_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_252_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_253_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_254_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_255_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_256_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_257_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_258_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_259_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_260_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_261_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_262_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_263_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_264_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_265_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_266_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_267_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_268_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_269_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_270_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_271_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_272_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_273_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_274_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_275_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_276_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_277_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_278_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_279_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_280_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_281_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_282_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_283_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_284_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_285_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_286_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_287_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_288_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_289_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_290_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_291_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_292_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_293_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_294_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_295_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_296_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_297_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_298_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_299_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_300_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_301_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_302_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_303_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_304_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_305_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_306_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_307_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_308_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_309_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_310_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_311_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_312_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_313_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_314_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_315_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_316_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_317_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_318_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_319_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_320_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_321_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_322_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_323_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_324_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_325_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_326_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_327_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_328_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_329_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_330_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_331_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_332_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_333_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_334_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_335_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_336_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_337_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_338_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_339_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_340_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_341_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_342_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_343_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_344_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_345_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_346_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_347_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_348_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_349_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_350_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_351_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_352_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_353_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_354_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_355_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_356_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_357_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_358_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_359_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_360_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_361_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_362_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_363_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_364_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_365_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_366_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_367_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_368_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_369_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_370_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_371_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_372_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_373_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_374_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_375_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_376_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_377_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_378_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_379_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_380_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_381_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_382_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_383_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_384_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_385_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_386_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_387_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_388_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_389_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_390_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_391_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_392_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_393_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_394_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_395_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_396_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_397_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_398_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_399_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_400_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_401_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_402_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_403_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_404_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_405_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_406_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_407_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_408_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_409_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_410_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_411_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_412_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_413_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_414_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_415_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_416_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_417_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_418_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_419_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_420_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_421_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_422_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_423_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_424_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_425_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_426_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_427_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_428_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_429_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_430_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_431_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_432_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_433_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_434_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_435_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_436_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_437_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_438_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_439_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_440_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_441_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_442_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_443_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_444_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_445_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_446_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_447_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_448_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_449_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_450_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_451_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_452_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_453_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_454_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_455_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_456_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_457_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_458_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_459_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_460_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_461_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_462_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_463_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_464_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_465_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_466_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_467_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_468_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_469_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_470_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_471_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_472_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_473_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_474_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_475_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_476_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_477_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_478_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_479_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_480_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_481_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_482_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_483_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_484_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_485_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_486_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_487_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_488_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_489_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_490_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_491_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_492_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_493_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_494_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_495_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_496_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_497_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_498_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_499_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_500_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_501_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_502_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_503_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_504_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_505_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_506_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_507_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_508_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_509_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_510_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_511_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_512_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_513_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_514_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_515_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_516_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_517_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_518_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_519_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_520_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_521_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_522_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_523_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_524_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_525_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_526_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_527_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_528_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_529_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_530_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_531_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_532_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_533_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_534_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_535_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_536_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_537_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_538_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_539_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_540_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_541_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_542_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_543_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_544_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_545_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_546_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_547_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_548_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_549_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_550_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_551_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_552_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_553_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_554_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_555_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_556_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_557_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_558_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_559_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_560_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_561_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_562_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_563_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_564_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_565_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_566_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_567_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_568_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_569_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_570_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_571_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_572_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_573_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_574_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_575_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_576_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_577_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_578_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_579_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_580_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_581_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_582_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_583_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_584_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_585_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_586_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_587_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_588_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_589_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_590_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_591_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_592_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_593_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_594_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_595_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_596_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_597_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_598_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_599_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_600_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_601_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_602_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_603_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_604_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_605_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_606_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_607_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_608_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_609_END
### DropdownMenu.SubGroupCheckboxItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_610_END
### DropdownMenu.SubGroupRadioItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_611_END
### DropdownMenu.SubGroupTriggerContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_612_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_613_END
### DropdownMenu.SubGroupLabelItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_614_END
### DropdownMenu.SubGroupSeparatorItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a separator item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_615_END
### DropdownMenu.SubGroupCheckboxItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a checkbox item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_616_END
### DropdownMenu.SubGroupRadioItemItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a radio item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_617_END
### DropdownMenu.SubGroupTriggerItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a trigger item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_618_END
### DropdownMenu.SubGroupItemContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of an individual item within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_619_END
### DropdownMenu.SubGroupLabelContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of the content of a label within a group in a submenu.
GRAVITY_TRANSLATION_BLOCK_620_END
### DropdownMenu.SubGroupSeparatorContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContentContent

This component renders the content of the content of the content of the content of the content of the

| Nombre         | Descripción                                                                                                                               |                      Tipo                      | Predeterminado |
| :------------- | :---------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :------------: |
| `text`         | Contenido del elemento del menú.                                                                                                          |               `React.ReactNode`                |                |
| `action`       | Manejador de clics del elemento del menú. Recibe los parámetros del componente padre del menú desplegable (tanto `event` como `data`). | `(event: React.MouseEvent, data: any) => void` |                |
| `iconStart`    | Icono del elemento del menú antes del contenido del elemento.                                                                             |               `React.ReactNode`                |                |
| `iconEnd`      | Icono del elemento del menú después del contenido del elemento. Se ignora si el elemento tiene un submenú.                                 |               `React.ReactNode`                |                |
| `hidden`       | Determina si el elemento está oculto.                                                                                                     |                   `boolean`                    |                |
| `disabled`     | Determina si el elemento está deshabilitado.                                                                                              |                   `boolean`                    |                |
| `href`         | El elemento del menú con esta propiedad se convierte en un enlace a la ubicación especificada.                                             |                    `string`                    |                |
| `target`       | Igual que el atributo `target` de la etiqueta `<a>`.                                                                                      |                    `string`                    |                |
| `rel`          | Igual que el atributo `rel` de la etiqueta `<a>`.                                                                                         |                    `string`                    |                |
| `extraProps`   | Propiedades adicionales del elemento del menú.                                                                                            |                    `object`                    |                |
| `title`        | Texto de la información sobre herramientas.                                                                                               |                    `string`                    |                |
| `className`    | Valor del atributo `class` de HTML.                                                                                                       |                    `string`                    |                |
| `items`        | Elementos del submenú.                                                                                                                    |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |                |
| `popupProps`   | Propiedades del popup del submenú.                                                                                                        |                    `string`                    |                |
| `path`         | Ruta de los índices desde la raíz hasta el elemento actual.                                                                               |                   `number[]`                   |                |
| `closeMenu`    | Callback personalizado `closeMenu`. Se puede llamar en lugar de cerrar el menú principal y se utiliza para cerrar submenús antes del menú principal. |                  `() => void`                  |                |

### SwitcherProps

| Nombre        | Descripción                                                              |     Tipo     |
| :------------ | :----------------------------------------------------------------------- | :----------: |
| `onClick`   | Se llama cuando se hace clic en el selector.                           | `() => void` |
| `onKeyDown` | Se llama cuando el selector tiene el foco y se presiona la tecla de acción. | `() => void` |