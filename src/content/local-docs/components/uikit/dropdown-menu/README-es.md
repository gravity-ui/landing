El componente `DropdownMenu` proporciona agrupación de elementos, submenús y un interruptor personalizable. Los elementos del menú desplegable se configuran con la propiedad `items`. Por defecto, el interruptor del menú es un botón con el icono de puntos suspensivos (**⋯**), que puede ser reemplazado con la propiedad `renderSwitcher`.

```tsx
import {DropdownMenu} from '@gravity-ui/uikit/legacy';
```

GRAVITY_TRANSLATION_BLOCK_0_END

GRAVITY_TRANSLATION_BLOCK_1_END

## Elementos agrupados

Los elementos de `DropdownMenu` se pueden agrupar y separar visualmente de otros elementos del menú introduciendo arrays de elementos de menú anidados en el array `items`.

GRAVITY_TRANSLATION_BLOCK_2_END

GRAVITY_TRANSLATION_BLOCK_3_END

## Submenús

La propiedad `items` en un elemento de menú individual añade sub-elementos anidados a dicho elemento.

Los elementos de menú con submenús obtienen los siguientes nombres de clase adicionales para permitir un estilo extra:

- `.g-dropdown-menu-legacy__menu-item_with-submenu`: Para elementos con más de un elemento anidado.
- `.g-dropdown-menu-legacy__menu-item_active-parent`: Para el elemento cuyo submenú está actualmente abierto.

GRAVITY_TRANSLATION_BLOCK_4_END

GRAVITY_TRANSLATION_BLOCK_5_END

## Interruptor de menú personalizado

Para configurar el interruptor del menú, utiliza la propiedad `renderSwitcher`. Puede ser cualquier función que devuelva un componente React (o cualquier `(props: SwitcherProps) => React.ReactNode` en términos de TypeScript, consulta [`SwitcherProps`](#switcherprops) a continuación). Por defecto, el interruptor del menú es un botón con el icono de puntos suspensivos (**⋯**).

GRAVITY_TRANSLATION_BLOCK_6_END

GRAVITY_TRANSLATION_BLOCK_7_END

El ejemplo anterior está simplificado en exceso para demostrar la idea del interruptor de menú personalizable. En una aplicación real, generalmente se recomienda que el interruptor de menú clicable sea un componente accesible con teclado y otras tecnologías de asistencia, como un botón.

## Iconos personalizados

Puedes añadir iconos personalizados a un elemento de `DropdownMenu` utilizando la propiedad `iconStart` o `iconEnd`. Por defecto, los elementos de `DropdownMenu` no llevan iconos.

Puedes cambiar el icono del interruptor del menú con las propiedades `renderSwitcher` de `DropdownMenu`. Por defecto, el interruptor del menú es un botón con el icono de puntos suspensivos (**⋯**).

GRAVITY_TRANSLATION_BLOCK_8_END

GRAVITY_TRANSLATION_BLOCK_9_END

## Propiedades

GRAVITY_TRANSLATION_BLOCK_10_END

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

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu.Separator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.SubMenu

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.SubMenuTrigger

This component renders a trigger for a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.SubMenuContent

This component renders the content of a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenu.Group

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenu.Label

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenu.RadioItem

This component renders a radio item within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenu.RadioGroup

This component renders a radio group within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenu.Portal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenu.Trigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenu.TriggerItem

This component renders a trigger item for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_15_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenu.Arrow

This component renders an arrow for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenu.Indicator

This component renders an indicator for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenu.Icon

This component renders an icon for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenu.Title

This component renders a title for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenu.Description

This component renders a description for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenu.Close

This component renders a close button for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenu.Cancel

This component renders a cancel button for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenu.ItemIndicator

This component renders an indicator for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenu.SubTrigger

This component renders a trigger for a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenu.SubContent

This component renders the content of a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenu.Sub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_29_END
### DropdownMenu.SubViewport

This component renders the viewport of a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_30_END
### DropdownMenu.SubArrow

This component renders an arrow for a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_31_END
### DropdownMenu.SubIndicator

This component renders an indicator for a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_32_END
### DropdownMenu.SubIcon

This component renders an icon for a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_33_END
### DropdownMenu.SubTitle

This component renders a title for a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_34_END
### DropdownMenu.SubDescription

This component renders a description for a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_35_END
### DropdownMenu.SubClose

This component renders a close button for a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_36_END
### DropdownMenu.SubCancel

This component renders a cancel button for a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_37_END
### DropdownMenu.SubItemIndicator

This component renders an indicator for a submenu item within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_38_END
### DropdownMenu.SubSubTrigger

This component renders a trigger for a sub-submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_39_END
### DropdownMenu.SubSubContent

This component renders the content of a sub-submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_40_END
### DropdownMenu.SubSub

This component renders a sub-submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_41_END
### DropdownMenu.SubSubViewport

This component renders the viewport of a sub-submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_42_END
### DropdownMenu.SubSubArrow

This component renders an arrow for a sub-submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_43_END
### DropdownMenu.SubSubIndicator

This component renders an indicator for a sub-submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_44_END
### DropdownMenu.SubSubIcon

This component renders an icon for a sub-submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_45_END
### DropdownMenu.SubSubTitle

This component renders a title for a sub-submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_46_END
### DropdownMenu.SubSubDescription

This component renders a description for a sub-submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_47_END
### DropdownMenu.SubSubClose

This component renders a close button for a sub-submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_48_END
### DropdownMenu.SubSubCancel

This component renders a cancel button for a sub-submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_49_END
### DropdownMenu.SubSubItemIndicator

This component renders an indicator for a sub-submenu item within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_50_END
### DropdownMenu.Root

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_51_END
### DropdownMenu.Provider

This component provides the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_52_END
### DropdownMenu.Consumer

This component consumes the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_53_END
### DropdownMenu.Context

This object provides the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_54_END
### DropdownMenu.useDropdownMenu

This hook provides access to the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_55_END
### DropdownMenu.useDropdownMenuItem

This hook provides access to the dropdown menu item context.
GRAVITY_TRANSLATION_BLOCK_56_END
### DropdownMenu.useDropdownMenuSeparator

This hook provides access to the dropdown menu separator context.
GRAVITY_TRANSLATION_BLOCK_57_END
### DropdownMenu.useDropdownMenuSubMenu

This hook provides access to the dropdown menu submenu context.
GRAVITY_TRANSLATION_BLOCK_58_END
### DropdownMenu.useDropdownMenuSubMenuTrigger

This hook provides access to the dropdown menu submenu trigger context.
GRAVITY_TRANSLATION_BLOCK_59_END
### DropdownMenu.useDropdownMenuSubMenuContent

This hook provides access to the dropdown menu submenu content context.
GRAVITY_TRANSLATION_BLOCK_60_END
### DropdownMenu.useDropdownMenuGroup

This hook provides access to the dropdown menu group context.
GRAVITY_TRANSLATION_BLOCK_61_END
### DropdownMenu.useDropdownMenuLabel

This hook provides access to the dropdown menu label context.
GRAVITY_TRANSLATION_BLOCK_62_END
### DropdownMenu.useDropdownMenuCheckboxItem

This hook provides access to the dropdown menu checkbox item context.
GRAVITY_TRANSLATION_BLOCK_63_END
### DropdownMenu.useDropdownMenuRadioItem

This hook provides access to the dropdown menu radio item context.
GRAVITY_TRANSLATION_BLOCK_64_END
### DropdownMenu.useDropdownMenuRadioGroup

This hook provides access to the dropdown menu radio group context.
GRAVITY_TRANSLATION_BLOCK_65_END
### DropdownMenu.useDropdownMenuPortal

This hook provides access to the dropdown menu portal context.
GRAVITY_TRANSLATION_BLOCK_66_END
### DropdownMenu.useDropdownMenuTrigger

This hook provides access to the dropdown menu trigger context.
GRAVITY_TRANSLATION_BLOCK_67_END
### DropdownMenu.useDropdownMenuTriggerItem

This hook provides access to the dropdown menu trigger item context.
GRAVITY_TRANSLATION_BLOCK_68_END
### DropdownMenu.useDropdownMenuContent

This hook provides access to the dropdown menu content context.
GRAVITY_TRANSLATION_BLOCK_69_END
### DropdownMenu.useDropdownMenuScrollArea

This hook provides access to the dropdown menu scroll area context.
GRAVITY_TRANSLATION_BLOCK_70_END
### DropdownMenu.useDropdownMenuViewport

This hook provides access to the dropdown menu viewport context.
GRAVITY_TRANSLATION_BLOCK_71_END
### DropdownMenu.useDropdownMenuArrow

This hook provides access to the dropdown menu arrow context.
GRAVITY_TRANSLATION_BLOCK_72_END
### DropdownMenu.useDropdownMenuIndicator

This hook provides access to the dropdown menu indicator context.
GRAVITY_TRANSLATION_BLOCK_73_END
### DropdownMenu.useDropdownMenuIcon

This hook provides access to the dropdown menu icon context.
GRAVITY_TRANSLATION_BLOCK_74_END
### DropdownMenu.useDropdownMenuTitle

This hook provides access to the dropdown menu title context.
GRAVITY_TRANSLATION_BLOCK_75_END
### DropdownMenu.useDropdownMenuDescription

This hook provides access to the dropdown menu description context.
GRAVITY_TRANSLATION_BLOCK_76_END
### DropdownMenu.useDropdownMenuClose

This hook provides access to the dropdown menu close context.
GRAVITY_TRANSLATION_BLOCK_77_END
### DropdownMenu.useDropdownMenuCancel

This hook provides access to the dropdown menu cancel context.
GRAVITY_TRANSLATION_BLOCK_78_END
### DropdownMenu.useDropdownMenuItemIndicator

This hook provides access to the dropdown menu item indicator context.
GRAVITY_TRANSLATION_BLOCK_79_END
### DropdownMenu.useDropdownMenuSubTrigger

This hook provides access to the dropdown menu sub trigger context.
GRAVITY_TRANSLATION_BLOCK_80_END
### DropdownMenu.useDropdownMenuSubContent

This hook provides access to the dropdown menu sub content context.
GRAVITY_TRANSLATION_BLOCK_81_END
### DropdownMenu.useDropdownMenuSub

This hook provides access to the dropdown menu sub context.
GRAVITY_TRANSLATION_BLOCK_82_END
### DropdownMenu.useDropdownMenuSubViewport

This hook provides access to the dropdown menu sub viewport context.
GRAVITY_TRANSLATION_BLOCK_83_END
### DropdownMenu.useDropdownMenuSubArrow

This hook provides access to the dropdown menu sub arrow context.
GRAVITY_TRANSLATION_BLOCK_84_END
### DropdownMenu.useDropdownMenuSubIndicator

This hook provides access to the dropdown menu sub indicator context.
GRAVITY_TRANSLATION_BLOCK_85_END
### DropdownMenu.useDropdownMenuSubIcon

This hook provides access to the dropdown menu sub icon context.
GRAVITY_TRANSLATION_BLOCK_86_END
### DropdownMenu.useDropdownMenuSubTitle

This hook provides access to the dropdown menu sub title context.
GRAVITY_TRANSLATION_BLOCK_87_END
### DropdownMenu.useDropdownMenuSubDescription

This hook provides access to the dropdown menu sub description context.
GRAVITY_TRANSLATION_BLOCK_88_END
### DropdownMenu.useDropdownMenuSubClose

This hook provides access to the dropdown menu sub close context.
GRAVITY_TRANSLATION_BLOCK_89_END
### DropdownMenu.useDropdownMenuSubCancel

This hook provides access to the dropdown menu sub cancel context.
GRAVITY_TRANSLATION_BLOCK_90_END
### DropdownMenu.useDropdownMenuSubItemIndicator

This hook provides access to the dropdown menu sub item indicator context.
GRAVITY_TRANSLATION_BLOCK_91_END
### DropdownMenu.useDropdownMenuSubSubTrigger

This hook provides access to the dropdown menu sub sub trigger context.
GRAVITY_TRANSLATION_BLOCK_92_END
### DropdownMenu.useDropdownMenuSubSubContent

This hook provides access to the dropdown menu sub sub content context.
GRAVITY_TRANSLATION_BLOCK_93_END
### DropdownMenu.useDropdownMenuSubSub

This hook provides access to the dropdown menu sub sub context.
GRAVITY_TRANSLATION_BLOCK_94_END
### DropdownMenu.useDropdownMenuSubSubViewport

This hook provides access to the dropdown menu sub sub viewport context.
GRAVITY_TRANSLATION_BLOCK_95_END
### DropdownMenu.useDropdownMenuSubSubArrow

This hook provides access to the dropdown menu sub sub arrow context.
GRAVITY_TRANSLATION_BLOCK_96_END
### DropdownMenu.useDropdownMenuSubSubIndicator

This hook provides access to the dropdown menu sub sub indicator context.
GRAVITY_TRANSLATION_BLOCK_97_END
### DropdownMenu.useDropdownMenuSubSubIcon

This hook provides access to the dropdown menu sub sub icon context.
GRAVITY_TRANSLATION_BLOCK_98_END
### DropdownMenu.useDropdownMenuSubSubTitle

This hook provides access to the dropdown menu sub sub title context.
GRAVITY_TRANSLATION_BLOCK_99_END
### DropdownMenu.useDropdownMenuSubSubDescription

This hook provides access to the dropdown menu sub sub description context.
GRAVITY_TRANSLATION_BLOCK_100_END
### DropdownMenu.useDropdownMenuSubSubClose

This hook provides access to the dropdown menu sub sub close context.
GRAVITY_TRANSLATION_BLOCK_101_END
### DropdownMenu.useDropdownMenuSubSubCancel

This hook provides access to the dropdown menu sub sub cancel context.
GRAVITY_TRANSLATION_BLOCK_102_END
### DropdownMenu.useDropdownMenuSubSubItemIndicator

This hook provides access to the dropdown menu sub sub item indicator context.
GRAVITY_TRANSLATION_BLOCK_103_END
### DropdownMenu.useDropdownMenuRoot

This hook provides access to the dropdown menu root context.
GRAVITY_TRANSLATION_BLOCK_104_END
### DropdownMenu.useDropdownMenuProvider

This hook provides access to the dropdown menu provider context.
GRAVITY_TRANSLATION_BLOCK_105_END
### DropdownMenu.useDropdownMenuConsumer

This hook provides access to the dropdown menu consumer context.
GRAVITY_TRANSLATION_BLOCK_106_END
### DropdownMenu.useDropdownMenuContext

This hook provides access to the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_107_END
### DropdownMenu.DropdownMenuRoot

This component renders the root of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_108_END
### DropdownMenu.DropdownMenuProvider

This component provides the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_109_END
### DropdownMenu.DropdownMenuConsumer

This component consumes the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_110_END
### DropdownMenu.DropdownMenuContext

This object provides the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_111_END
### DropdownMenu.useDropdownMenuRoot

This hook provides access to the dropdown menu root context.
GRAVITY_TRANSLATION_BLOCK_112_END
### DropdownMenu.useDropdownMenuProvider

This hook provides access to the dropdown menu provider context.
GRAVITY_TRANSLATION_BLOCK_113_END
### DropdownMenu.useDropdownMenuConsumer

This hook provides access to the dropdown menu consumer context.
GRAVITY_TRANSLATION_BLOCK_114_END
### DropdownMenu.useDropdownMenuContext

This hook provides access to the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_115_END
### DropdownMenu.DropdownMenuItem

This component renders an individual dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_116_END
### DropdownMenu.DropdownMenuSeparator

This component renders a separator between dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_117_END
### DropdownMenu.DropdownMenuSubMenu

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_118_END
### DropdownMenu.DropdownMenuSubMenuTrigger

This component renders a trigger for a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_119_END
### DropdownMenu.DropdownMenuSubMenuContent

This component renders the content of a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_120_END
### DropdownMenu.DropdownMenuGroup

This component renders a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_121_END
### DropdownMenu.DropdownMenuLabel

This component renders a label for a group of dropdown menu items.
GRAVITY_TRANSLATION_BLOCK_122_END
### DropdownMenu.DropdownMenuCheckboxItem

This component renders a checkbox item within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_123_END
### DropdownMenu.DropdownMenuRadioItem

This component renders a radio item within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_124_END
### DropdownMenu.DropdownMenuRadioGroup

This component renders a radio group within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_125_END
### DropdownMenu.DropdownMenuPortal

This component renders the dropdown menu in a portal.
GRAVITY_TRANSLATION_BLOCK_126_END
### DropdownMenu.DropdownMenuTrigger

This component renders the trigger for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_127_END
### DropdownMenu.DropdownMenuTriggerItem

This component renders a trigger item for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_128_END
### DropdownMenu.DropdownMenuContent

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_129_END
### DropdownMenu.DropdownMenuScrollArea

This component renders a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_130_END
### DropdownMenu.DropdownMenuViewPort

This component renders the viewport of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_131_END
### DropdownMenu.DropdownMenuArrow

This component renders an arrow for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_132_END
### DropdownMenu.DropdownMenuIndicator

This component renders an indicator for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_133_END
### DropdownMenu.DropdownMenuIcon

This component renders an icon for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_134_END
### DropdownMenu.DropdownMenuTitle

This component renders a title for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_135_END
### DropdownMenu.DropdownMenuDescription

This component renders a description for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_136_END
### DropdownMenu.DropdownMenuClose

This component renders a close button for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_137_END
### DropdownMenu.DropdownMenuCancel

This component renders a cancel button for the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_138_END
### DropdownMenu.DropdownMenuItemIndicator

This component renders an indicator for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_139_END
### DropdownMenu.DropdownMenuSubTrigger

This component renders a trigger for a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_140_END
### DropdownMenu.DropdownMenuSubContent

This component renders the content of a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_141_END
### DropdownMenu.DropdownMenuSub

This component renders a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_142_END
### DropdownMenu.DropdownMenuSubViewport

This component renders the viewport of a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_143_END
### DropdownMenu.DropdownMenuSubArrow

This component renders an arrow for a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_144_END
### DropdownMenu.DropdownMenuSubIndicator

This component renders an indicator for a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_145_END
### DropdownMenu.DropdownMenuSubIcon

This component renders an icon for a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_146_END
### DropdownMenu.DropdownMenuSubTitle

This component renders a title for a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_147_END
### DropdownMenu.DropdownMenuSubDescription

This component renders a description for a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_148_END
### DropdownMenu.DropdownMenuSubClose

This component renders a close button for a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_149_END
### DropdownMenu.DropdownMenuSubCancel

This component renders a cancel button for a submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_150_END
### DropdownMenu.DropdownMenuSubItemIndicator

This component renders an indicator for a submenu item within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_151_END
### DropdownMenu.DropdownMenuSubSubTrigger

This component renders a trigger for a sub-submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_152_END
### DropdownMenu.DropdownMenuSubSubContent

This component renders the content of a sub-submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_153_END
### DropdownMenu.DropdownMenuSubSub

This component renders a sub-submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_154_END
### DropdownMenu.DropdownMenuSubSubViewport

This component renders the viewport of a sub-submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_155_END
### DropdownMenu.DropdownMenuSubSubArrow

This component renders an arrow for a sub-submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_156_END
### DropdownMenu.DropdownMenuSubSubIndicator

This component renders an indicator for a sub-submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_157_END
### DropdownMenu.DropdownMenuSubSubIcon

This component renders an icon for a sub-submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_158_END
### DropdownMenu.DropdownMenuSubSubTitle

This component renders a title for a sub-submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_159_END
### DropdownMenu.DropdownMenuSubSubDescription

This component renders a description for a sub-submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_160_END
### DropdownMenu.DropdownMenuSubSubClose

This component renders a close button for a sub-submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_161_END
### DropdownMenu.DropdownMenuSubSubCancel

This component renders a cancel button for a sub-submenu within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_162_END
### DropdownMenu.DropdownMenuSubSubItemIndicator

This component renders an indicator for a sub-submenu item within a dropdown menu.
GRAVITY_TRANSLATION_BLOCK_163_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_164_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_165_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_166_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_167_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_168_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_169_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_170_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_171_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_172_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_173_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_174_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_175_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_176_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_177_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_178_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_179_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_180_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_181_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_182_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_183_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_184_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_185_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_186_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_187_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_188_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_189_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_190_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_191_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_192_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_193_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_194_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_195_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_196_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_197_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_198_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_199_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_200_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_201_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_202_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_203_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_204_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_205_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_206_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_207_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_208_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_209_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_210_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_211_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_212_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_213_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_214_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_215_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_216_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_217_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_218_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_219_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_220_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_221_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_222_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_223_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_224_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_225_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_226_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_227_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_228_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_229_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_230_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_231_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_232_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_233_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_234_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_235_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_236_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_237_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_238_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_239_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_240_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_241_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_242_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_243_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_244_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_245_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_246_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_247_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_248_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_249_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_250_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_251_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_252_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_253_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_254_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_255_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_256_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_257_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_258_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_259_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_260_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_261_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_262_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_263_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_264_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_265_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_266_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_267_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_268_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_269_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_270_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_271_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_272_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_273_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_274_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_275_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_276_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_277_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_278_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_279_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_280_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_281_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_282_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_283_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_284_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_285_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_286_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_287_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_288_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_289_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_290_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_291_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_292_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_293_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_294_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_295_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_296_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_297_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_298_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_299_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_300_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_301_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_302_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_303_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_304_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_305_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_306_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_307_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_308_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_309_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_310_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_311_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_312_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_313_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_314_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_315_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_316_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_317_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_318_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_319_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_320_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_321_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_322_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_323_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_324_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_325_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_326_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_327_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_328_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_329_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_330_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_331_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_332_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_333_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_334_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_335_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_336_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_337_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_338_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_339_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_340_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_341_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_342_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_343_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_344_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_345_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_346_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_347_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_348_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_349_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_350_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_351_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_352_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_353_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_354_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_355_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_356_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_357_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_358_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_359_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_360_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_361_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_362_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_363_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_364_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_365_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_366_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_367_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_368_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_369_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_370_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_371_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_372_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_373_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_374_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_375_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_376_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_377_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_378_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_379_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_380_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_381_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_382_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_383_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_384_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_385_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_386_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_387_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_388_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_389_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_390_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_391_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_392_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_393_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_394_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_395_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_396_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_397_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_398_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_399_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_400_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_401_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_402_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_403_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_404_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_405_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_406_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_407_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_408_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_409_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_410_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_411_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_412_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_413_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_414_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_415_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_416_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_417_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_418_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_419_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_420_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_421_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_422_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_423_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_424_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_425_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_426_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_427_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_428_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_429_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_430_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_431_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_432_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_433_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_434_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_435_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_436_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_437_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_438_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_439_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_440_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_441_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_442_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_443_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_444_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_445_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_446_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_447_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_448_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_449_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_450_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_451_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_452_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_453_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_454_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_455_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_456_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_457_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_458_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_459_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_460_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_461_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_462_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_463_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_464_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_465_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_466_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_467_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_468_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_469_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_470_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_471_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_472_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_473_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_474_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_475_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_476_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_477_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_478_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_479_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_480_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_481_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_482_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_483_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_484_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_485_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_486_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_487_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_488_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_489_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_490_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_491_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_492_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_493_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_494_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_495_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_496_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_497_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_498_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_499_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_500_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_501_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_502_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_503_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_504_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_505_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_506_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_507_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_508_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_509_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_510_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_511_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_512_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_513_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_514_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_515_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_516_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_517_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_518_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_519_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_520_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_521_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_522_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_523_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_524_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_525_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_526_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_527_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_528_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_529_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_530_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_531_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_532_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_533_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_534_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_535_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_536_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_537_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_538_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_539_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_540_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_541_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_542_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_543_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_544_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_545_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_546_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_547_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_548_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_549_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_550_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_551_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_552_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_553_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_554_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_555_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_556_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_557_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_558_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_559_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_560_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_561_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_562_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_563_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_564_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_565_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_566_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_567_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_568_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_569_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_570_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_571_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_572_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_573_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_574_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_575_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_576_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_577_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_578_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_579_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_580_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_581_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_582_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_583_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_584_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_585_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_586_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_587_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_588_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_589_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_590_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_591_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_592_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_593_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_594_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_595_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_596_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_597_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_598_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_599_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_600_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_601_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_602_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_603_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_604_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_605_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_606_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_607_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_608_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_609_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_610_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_611_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_612_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_613_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_614_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_615_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_616_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_617_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_618_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_619_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_620_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_621_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_622_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_623_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_624_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_625_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_626_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_627_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_628_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_629_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_630_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_631_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_632_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_633_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_634_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_635_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_636_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_637_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_638_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_639_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_640_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_641_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_642_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_643_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_644_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_645_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_646_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_647_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_648_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_649_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_650_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_651_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_652_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_653_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_654_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_655_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_656_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_657_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_658_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_659_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_660_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_661_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_662_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_663_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_664_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_665_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_666_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_667_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_668_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_669_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_670_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_671_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_672_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_673_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_674_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_675_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_676_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_677_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_678_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_679_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_680_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_681_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_682_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_683_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_684_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_685_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_686_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_687_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_688_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_689_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_690_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_691_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_692_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_693_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_694_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_695_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_696_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_697_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_698_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_699_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_700_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_701_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_702_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_703_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_704_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_705_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_706_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_707_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_708_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_709_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_710_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_711_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_712_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_713_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_714_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_715_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_716_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_717_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_718_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_719_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_720_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_721_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_722_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_723_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_724_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_725_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_726_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_727_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_728_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_729_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_730_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_731_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_732_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_733_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_734_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_735_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_736_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_737_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_738_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_739_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_740_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_741_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_742_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_743_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_744_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_745_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_746_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_747_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_748_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_749_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_750_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_751_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_752_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_753_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_754_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_755_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_756_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_757_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_758_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_759_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_760_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_761_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_762_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_763_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_764_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_765_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_766_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_767_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_768_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_769_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_770_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_771_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_772_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_773_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_774_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_775_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_776_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_777_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_778_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_779_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_780_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_781_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_782_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_783_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_784_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_785_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_786_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_787_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_788_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_789_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_790_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_791_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_792_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_793_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_794_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_795_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_796_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_797_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_798_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_799_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_800_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_801_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_802_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_803_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_804_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_805_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_806_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_807_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_808_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_809_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_810_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_811_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_812_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_813_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_814_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_815_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_816_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_817_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_818_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_819_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_820_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_821_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_822_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_823_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_824_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_825_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_826_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_827_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_828_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_829_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_830_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_831_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_832_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_833_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_834_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_835_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_836_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_837_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_838_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_839_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_840_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_841_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_842_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_843_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_844_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_845_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_846_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_847_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_848_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_849_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_850_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_851_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_852_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_853_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_854_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_855_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_856_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_857_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_858_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_859_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_860_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_861_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_862_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_863_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_864_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_865_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_866_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_867_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_868_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_869_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_870_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_871_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_872_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_873_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_874_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_875_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_876_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_877_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_878_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_879_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_880_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_881_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_882_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_883_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_884_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_885_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_886_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_887_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_888_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_889_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_890_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_891_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_892_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_893_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_894_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_895_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_896_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_897_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_898_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_899_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_900_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_901_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_902_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_903_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_904_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_905_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_906_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_907_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_908_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_909_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_910_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_911_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_912_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_913_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_914_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_915_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_916_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_917_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_918_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_919_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_920_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_921_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_922_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_923_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_924_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_925_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_926_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_927_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_928_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_929_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_930_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_931_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_932_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_933_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_934_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_935_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_936_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_937_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_938_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_939_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_940_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_941_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_942_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_943_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_944_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_945_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_946_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_947_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_948_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_949_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_950_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_951_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_952_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_953_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_954_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_955_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_956_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_957_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_958_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_959_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_960_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_961_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_962_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_963_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_964_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_965_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_966_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_967_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_968_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_969_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_970_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_971_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_972_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_973_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_974_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_975_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_976_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_977_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_978_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_979_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_980_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_981_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_982_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_983_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_984_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_985_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_986_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_987_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_988_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_989_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_990_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_991_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_992_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_993_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_994_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_995_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_996_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_997_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_998_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_999_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_1000_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_1001_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_1002_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_1003_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_1004_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_1005_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_1006_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_1007_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_1008_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_1009_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_1010_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_1011_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_1012_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_1013_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_1014_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_1015_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_1016_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_1017_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_1018_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_1019_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_1020_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_1021_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_1022_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_1023_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_1024_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_1025_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_1026_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_1027_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_1028_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_1029_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_1030_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_1031_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_1032_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_1033_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_1034_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1035_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_1036_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_1037_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1038_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_1039_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_1040_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_1041_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1042_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_1043_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_1044_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_1045_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_1046_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_1047_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_1048_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_1049_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_1050_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_1051_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_1052_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_1053_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_1054_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_1055_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_1056_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_1057_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_1058_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_1059_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_1060_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_1061_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_1062_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_1063_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_1064_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_1065_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_1066_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_1067_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_1068_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_1069_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_1070_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_1071_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_1072_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_1073_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_1074_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_1075_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_1076_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_1077_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_1078_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_1079_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_1080_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_1081_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_1082_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_1083_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_1084_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_1085_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_1086_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1087_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_1088_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_1089_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1090_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_1091_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_1092_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_1093_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1094_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_1095_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_1096_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_1097_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_1098_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_1099_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_1100_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_1101_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_1102_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_1103_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_1104_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_1105_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_1106_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_1107_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_1108_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_1109_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_1110_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_1111_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_1112_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_1113_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_1114_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_1115_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_1116_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_1117_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_1118_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_1119_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_1120_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_1121_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_1122_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_1123_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_1124_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_1125_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_1126_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_1127_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_1128_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_1129_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_1130_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_1131_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_1132_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_1133_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_1134_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_1135_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_1136_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_1137_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_1138_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1139_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_1140_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_1141_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1142_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_1143_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_1144_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_1145_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1146_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_1147_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_1148_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_1149_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_1150_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_1151_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_1152_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_1153_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_1154_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_1155_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_1156_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_1157_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_1158_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_1159_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_1160_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_1161_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_1162_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_1163_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_1164_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_1165_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_1166_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_1167_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_1168_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_1169_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_1170_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_1171_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_1172_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_1173_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_1174_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_1175_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_1176_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_1177_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_1178_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_1179_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_1180_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_1181_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_1182_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_1183_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_1184_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_1185_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_1186_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_1187_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_1188_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_1189_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_1190_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1191_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_1192_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_1193_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1194_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_1195_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_1196_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_1197_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1198_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_1199_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_1200_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_1201_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_1202_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_1203_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_1204_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_1205_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_1206_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_1207_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_1208_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_1209_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_1210_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_1211_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_1212_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_1213_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_1214_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_1215_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_1216_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_1217_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_1218_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_1219_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_1220_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_1221_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_1222_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_1223_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_1224_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_1225_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_1226_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_1227_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_1228_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_1229_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_1230_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_1231_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_1232_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_1233_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_1234_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_1235_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_1236_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_1237_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_1238_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_1239_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_1240_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_1241_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_1242_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1243_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_1244_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_1245_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1246_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_1247_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_1248_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_1249_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1250_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_1251_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_1252_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_1253_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_1254_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_1255_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_1256_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_1257_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_1258_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_1259_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_1260_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_1261_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_1262_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_1263_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_1264_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_1265_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_1266_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_1267_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_1268_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_1269_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_1270_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_1271_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_1272_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_1273_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_1274_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_1275_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_1276_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_1277_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_1278_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_1279_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_1280_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_1281_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_1282_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_1283_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_1284_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_1285_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_1286_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_1287_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_1288_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_1289_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_1290_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_1291_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_1292_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_1293_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_1294_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1295_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_1296_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_1297_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1298_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_1299_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_1300_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_1301_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1302_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_1303_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_1304_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_1305_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_1306_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_1307_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_1308_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_1309_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_1310_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_1311_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_1312_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_1313_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_1314_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_1315_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_1316_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_1317_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_1318_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_1319_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_1320_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_1321_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_1322_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_1323_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_1324_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_1325_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_1326_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_1327_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_1328_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_1329_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_1330_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_1331_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_1332_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_1333_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_1334_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_1335_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_1336_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_1337_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_1338_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_1339_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_1340_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_1341_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_1342_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_1343_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_1344_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_1345_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_1346_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1347_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_1348_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_1349_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1350_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_1351_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_1352_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_1353_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1354_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_1355_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_1356_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_1357_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_1358_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_1359_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_1360_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_1361_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_1362_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_1363_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_1364_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_1365_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_1366_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_1367_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_1368_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_1369_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_1370_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_1371_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_1372_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_1373_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_1374_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_1375_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_1376_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_1377_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_1378_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_1379_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_1380_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_1381_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_1382_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_1383_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_1384_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_1385_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_1386_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_1387_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_1388_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_1389_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_1390_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_1391_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_1392_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_1393_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_1394_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_1395_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_1396_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_1397_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_1398_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1399_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_1400_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_1401_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1402_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_1403_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_1404_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_1405_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1406_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_1407_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_1408_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_1409_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_1410_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_1411_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_1412_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_1413_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_1414_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_1415_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_1416_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_1417_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_1418_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_1419_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_1420_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_1421_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_1422_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_1423_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_1424_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_1425_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_1426_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_1427_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_1428_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_1429_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_1430_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_1431_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_1432_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_1433_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_1434_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_1435_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_1436_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_1437_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_1438_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_1439_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_1440_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_1441_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_1442_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_1443_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_1444_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_1445_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_1446_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_1447_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_1448_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_1449_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_1450_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1451_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_1452_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_1453_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1454_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_1455_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_1456_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_1457_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1458_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_1459_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_1460_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_1461_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_1462_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_1463_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_1464_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_1465_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_1466_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_1467_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_1468_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_1469_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_1470_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_1471_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_1472_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_1473_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_1474_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_1475_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_1476_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_1477_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_1478_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_1479_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_1480_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_1481_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_1482_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_1483_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_1484_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_1485_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_1486_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_1487_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_1488_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_1489_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_1490_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_1491_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_1492_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_1493_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_1494_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_1495_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_1496_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_1497_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_1498_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_1499_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_1500_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_1501_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_1502_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1503_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_1504_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_1505_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1506_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_1507_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_1508_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_1509_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1510_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_1511_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_1512_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_1513_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_1514_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_1515_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_1516_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_1517_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_1518_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_1519_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_1520_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_1521_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_1522_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_1523_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_1524_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_1525_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_1526_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_1527_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_1528_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_1529_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_1530_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_1531_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_1532_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_1533_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_1534_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_1535_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_1536_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_1537_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_1538_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_1539_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_1540_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_1541_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_1542_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_1543_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_1544_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_1545_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_1546_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_1547_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_1548_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_1549_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_1550_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_1551_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_1552_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_1553_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_1554_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1555_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_1556_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_1557_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1558_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_1559_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_1560_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_1561_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1562_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_1563_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_1564_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_1565_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_1566_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_1567_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_1568_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_1569_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_1570_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_1571_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_1572_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_1573_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_1574_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_1575_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_1576_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_1577_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_1578_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_1579_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_1580_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_1581_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_1582_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_1583_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_1584_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_1585_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_1586_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_1587_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_1588_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_1589_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_1590_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_1591_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_1592_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_1593_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_1594_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_1595_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_1596_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_1597_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_1598_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_1599_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_1600_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_1601_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_1602_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_1603_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_1604_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_1605_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_1606_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1607_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_1608_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_1609_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1610_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_1611_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_1612_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_1613_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1614_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_1615_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_1616_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_1617_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_1618_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_1619_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_1620_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_1621_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_1622_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_1623_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_1624_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_1625_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_1626_END
### DropdownMenu.DropdownMenuDescriptionProps

This type describes the props for a dropdown menu description.
GRAVITY_TRANSLATION_BLOCK_1627_END
### DropdownMenu.DropdownMenuCloseProps

This type describes the props for a dropdown menu close button.
GRAVITY_TRANSLATION_BLOCK_1628_END
### DropdownMenu.DropdownMenuCancelProps

This type describes the props for a dropdown menu cancel button.
GRAVITY_TRANSLATION_BLOCK_1629_END
### DropdownMenu.DropdownMenuItemIndicatorProps

This type describes the props for a dropdown menu item indicator.
GRAVITY_TRANSLATION_BLOCK_1630_END
### DropdownMenu.DropdownMenuSubTriggerProps

This type describes the props for a dropdown menu sub trigger.
GRAVITY_TRANSLATION_BLOCK_1631_END
### DropdownMenu.DropdownMenuSubContentProps

This type describes the props for a dropdown menu sub content.
GRAVITY_TRANSLATION_BLOCK_1632_END
### DropdownMenu.DropdownMenuSubProps

This type describes the props for a dropdown menu sub.
GRAVITY_TRANSLATION_BLOCK_1633_END
### DropdownMenu.DropdownMenuSubViewportProps

This type describes the props for a dropdown menu sub viewport.
GRAVITY_TRANSLATION_BLOCK_1634_END
### DropdownMenu.DropdownMenuSubArrowProps

This type describes the props for a dropdown menu sub arrow.
GRAVITY_TRANSLATION_BLOCK_1635_END
### DropdownMenu.DropdownMenuSubIndicatorProps

This type describes the props for a dropdown menu sub indicator.
GRAVITY_TRANSLATION_BLOCK_1636_END
### DropdownMenu.DropdownMenuSubIconProps

This type describes the props for a dropdown menu sub icon.
GRAVITY_TRANSLATION_BLOCK_1637_END
### DropdownMenu.DropdownMenuSubTitleProps

This type describes the props for a dropdown menu sub title.
GRAVITY_TRANSLATION_BLOCK_1638_END
### DropdownMenu.DropdownMenuSubDescriptionProps

This type describes the props for a dropdown menu sub description.
GRAVITY_TRANSLATION_BLOCK_1639_END
### DropdownMenu.DropdownMenuSubCloseProps

This type describes the props for a dropdown menu sub close button.
GRAVITY_TRANSLATION_BLOCK_1640_END
### DropdownMenu.DropdownMenuSubCancelProps

This type describes the props for a dropdown menu sub cancel button.
GRAVITY_TRANSLATION_BLOCK_1641_END
### DropdownMenu.DropdownMenuSubItemIndicatorProps

This type describes the props for a dropdown menu sub item indicator.
GRAVITY_TRANSLATION_BLOCK_1642_END
### DropdownMenu.DropdownMenuSubSubTriggerProps

This type describes the props for a dropdown menu sub sub trigger.
GRAVITY_TRANSLATION_BLOCK_1643_END
### DropdownMenu.DropdownMenuSubSubContentProps

This type describes the props for a dropdown menu sub sub content.
GRAVITY_TRANSLATION_BLOCK_1644_END
### DropdownMenu.DropdownMenuSubSubProps

This type describes the props for a dropdown menu sub sub.
GRAVITY_TRANSLATION_BLOCK_1645_END
### DropdownMenu.DropdownMenuSubSubViewportProps

This type describes the props for a dropdown menu sub sub viewport.
GRAVITY_TRANSLATION_BLOCK_1646_END
### DropdownMenu.DropdownMenuSubSubArrowProps

This type describes the props for a dropdown menu sub sub arrow.
GRAVITY_TRANSLATION_BLOCK_1647_END
### DropdownMenu.DropdownMenuSubSubIndicatorProps

This type describes the props for a dropdown menu sub sub indicator.
GRAVITY_TRANSLATION_BLOCK_1648_END
### DropdownMenu.DropdownMenuSubSubIconProps

This type describes the props for a dropdown menu sub sub icon.
GRAVITY_TRANSLATION_BLOCK_1649_END
### DropdownMenu.DropdownMenuSubSubTitleProps

This type describes the props for a dropdown menu sub sub title.
GRAVITY_TRANSLATION_BLOCK_1650_END
### DropdownMenu.DropdownMenuSubSubDescriptionProps

This type describes the props for a dropdown menu sub sub description.
GRAVITY_TRANSLATION_BLOCK_1651_END
### DropdownMenu.DropdownMenuSubSubCloseProps

This type describes the props for a dropdown menu sub sub close button.
GRAVITY_TRANSLATION_BLOCK_1652_END
### DropdownMenu.DropdownMenuSubSubCancelProps

This type describes the props for a dropdown menu sub sub cancel button.
GRAVITY_TRANSLATION_BLOCK_1653_END
### DropdownMenu.DropdownMenuSubSubItemIndicatorProps

This type describes the props for a dropdown menu sub sub item indicator.
GRAVITY_TRANSLATION_BLOCK_1654_END
### DropdownMenu.DropdownMenuRootProps

This type describes the props for the dropdown menu root.
GRAVITY_TRANSLATION_BLOCK_1655_END
### DropdownMenu.DropdownMenuProviderProps

This type describes the props for the dropdown menu provider.
GRAVITY_TRANSLATION_BLOCK_1656_END
### DropdownMenu.DropdownMenuConsumerProps

This type describes the props for the dropdown menu consumer.
GRAVITY_TRANSLATION_BLOCK_1657_END
### DropdownMenu.DropdownMenuContextValue

This type describes the value of the dropdown menu context.
GRAVITY_TRANSLATION_BLOCK_1658_END
### DropdownMenu.DropdownMenuItemProps

This type describes the props for a dropdown menu item.
GRAVITY_TRANSLATION_BLOCK_1659_END
### DropdownMenu.DropdownMenuSeparatorProps

This type describes the props for a dropdown menu separator.
GRAVITY_TRANSLATION_BLOCK_1660_END
### DropdownMenu.DropdownMenuSubMenuProps

This type describes the props for a dropdown menu submenu.
GRAVITY_TRANSLATION_BLOCK_1661_END
### DropdownMenu.DropdownMenuSubMenuTriggerProps

This type describes the props for a dropdown menu submenu trigger.
GRAVITY_TRANSLATION_BLOCK_1662_END
### DropdownMenu.DropdownMenuSubMenuContentProps

This type describes the props for a dropdown menu submenu content.
GRAVITY_TRANSLATION_BLOCK_1663_END
### DropdownMenu.DropdownMenuGroupProps

This type describes the props for a dropdown menu group.
GRAVITY_TRANSLATION_BLOCK_1664_END
### DropdownMenu.DropdownMenuLabelProps

This type describes the props for a dropdown menu label.
GRAVITY_TRANSLATION_BLOCK_1665_END
### DropdownMenu.DropdownMenuCheckboxItemProps

This type describes the props for a dropdown menu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1666_END
### DropdownMenu.DropdownMenuRadioItemProps

This type describes the props for a dropdown menu radio item.
GRAVITY_TRANSLATION_BLOCK_1667_END
### DropdownMenu.DropdownMenuRadioGroupProps

This type describes the props for a dropdown menu radio group.
GRAVITY_TRANSLATION_BLOCK_1668_END
### DropdownMenu.DropdownMenuPortalProps

This type describes the props for a dropdown menu portal.
GRAVITY_TRANSLATION_BLOCK_1669_END
### DropdownMenu.DropdownMenuTriggerProps

This type describes the props for a dropdown menu trigger.
GRAVITY_TRANSLATION_BLOCK_1670_END
### DropdownMenu.DropdownMenuTriggerItemProps

This type describes the props for a dropdown menu trigger item.
GRAVITY_TRANSLATION_BLOCK_1671_END
### DropdownMenu.DropdownMenuContentProps

This type describes the props for a dropdown menu content.
GRAVITY_TRANSLATION_BLOCK_1672_END
### DropdownMenu.DropdownMenuScrollAreaProps

This type describes the props for a dropdown menu scroll area.
GRAVITY_TRANSLATION_BLOCK_1673_END
### DropdownMenu.DropdownMenuViewPortProps

This type describes the props for a dropdown menu viewport.
GRAVITY_TRANSLATION_BLOCK_1674_END
### DropdownMenu.DropdownMenuArrowProps

This type describes the props for a dropdown menu arrow.
GRAVITY_TRANSLATION_BLOCK_1675_END
### DropdownMenu.DropdownMenuIndicatorProps

This type describes the props for a dropdown menu indicator.
GRAVITY_TRANSLATION_BLOCK_1676_END
### DropdownMenu.DropdownMenuIconProps

This type describes the props for a dropdown menu icon.
GRAVITY_TRANSLATION_BLOCK_1677_END
### DropdownMenu.DropdownMenuTitleProps

This type describes the props for a dropdown menu title.
GRAVITY_TRANSLATION_BLOCK_1678_END
### DropdownMenu.DropdownMenuDescriptionProps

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

| Nombre        | Descripción                                                              |     Tipo     |
| :------------ | :----------------------------------------------------------------------- | :----------: |
| `onClick`   | Se llama cuando se hace clic en el conmutador.                           | `() => void` |
| `onKeyDown` | Se llama cuando el conmutador tiene el foco y se presiona la tecla de acción. | `() => void` |