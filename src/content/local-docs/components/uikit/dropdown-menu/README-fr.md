Le composant `DropdownMenu` permet de regrouper des éléments, d'utiliser des sous-menus et un sélecteur personnalisable. Les éléments du menu déroulant sont configurés avec la propriété `items`. Par défaut, le sélecteur du menu est un bouton avec l'icône d'ellipse (**⋯**), qui peut être remplacé par la propriété `renderSwitcher`.

```tsx
import {DropdownMenu} from '@gravity-ui/uikit/legacy';
```

GRAVITY_TRANSLATION_BLOCK_1_END

GRAVITY_TRANSLATION_BLOCK_2_END

## Éléments groupés

Les éléments de `DropdownMenu` peuvent être groupés et séparés visuellement des autres éléments du menu en introduisant des tableaux d'éléments de menu imbriqués dans le tableau `items`.

GRAVITY_TRANSLATION_BLOCK_3_END

GRAVITY_TRANSLATION_BLOCK_4_END

## Sous-menus

La propriété `items` d'un élément de menu individuel ajoute des sous-éléments imbriqués à cet élément.

Les éléments de menu avec des sous-menus obtiennent les classes supplémentaires suivantes pour permettre un style supplémentaire :

- `.g-dropdown-menu-legacy__menu-item_with-submenu` : Pour les éléments comportant plus d'un élément imbriqué.
- `.g-dropdown-menu-legacy__menu-item_active-parent` : Pour l'élément dont le sous-menu est actuellement ouvert.

GRAVITY_TRANSLATION_BLOCK_5_END

GRAVITY_TRANSLATION_BLOCK_6_END

## Sélecteur de menu personnalisé

Pour configurer le sélecteur du menu, utilisez la propriété `renderSwitcher`. Il peut s'agir de n'importe quelle fonction retournant un composant React (ou n'importe quel `(props: SwitcherProps) => React.ReactNode` en termes TypeScript, voir [`SwitcherProps`](#switcherprops) ci-dessous). Par défaut, le sélecteur du menu est un bouton avec l'icône d'ellipse (**⋯**).

GRAVITY_TRANSLATION_BLOCK_7_END

GRAVITY_TRANSLATION_BLOCK_8_END

L'exemple ci-dessus est très simplifié pour démontrer l'idée d'un sélecteur de menu personnalisable. Dans une application réelle, il est généralement recommandé que le sélecteur de menu cliquable soit un composant accessible au clavier et aux autres technologies d'assistance, tel qu'un bouton.

## Icônes personnalisées

Vous pouvez ajouter des icônes personnalisées à un élément `DropdownMenu` en utilisant la propriété `iconStart` ou `iconEnd`. Par défaut, les éléments `DropdownMenu` n'ont pas d'icônes.

Vous pouvez changer l'icône du sélecteur de menu avec les propriétés `renderSwitcher` de `DropdownMenu`. Par défaut, le sélecteur de menu est un bouton avec l'icône d'ellipse (**⋯**).

GRAVITY_TRANSLATION_BLOCK_9_END

GRAVITY_TRANSLATION_BLOCK_10_END

## Propriétés

| Nom                       | Description                                                                                             |                        Type                        |    Défaut    |
| :------------------------- | :------------------------------------------------------------------------------------------------------ | :------------------------------------------------: | :----------: |
| `items`                    | Tableau d'éléments. Les tableaux imbriqués d'éléments représentent des groupes visuellement séparés. | `(DropdownMenuItem \| DropdownMenuItem[])[] \| []` |              |
| `data`                     | Une charge utile fournie aux actions appelées depuis le menu. (Cela peut être utile pour les menus contextuels.) |                       `any`                        |              |
| `icon`                     | Icône du `switcher` par défaut.                                                                         |                 `React.ReactNode`                  | Icône Ellipsis |
| `size`                     | Appliqué au `switcher` par défaut et au menu.                                                           |            `'s' \| 'm' \| 'l' \| 'xl'`             |     `'m'`     |
| `disabled`                 | Définir cette propriété sur `true` désactive le bouton `switcher` et empêche l'ouverture du menu.      |                     `boolean`                      |              |
| `renderSwitcher`           | Fonction de rendu pour le contrôle de bascule du menu.                                                  |                 `React.ReactNode`                  |              |
| `switcherWrapperClassName` | Valeur de la propriété `className` du composant parent du `switcher`.                                   |                      `string`                      |              |
| `defaultSwitcherProps`     | Propriétés `switcher` par défaut.                                                                       |                   `ButtonProps`                    |              |
| `defaultSwitcherClassName` | Valeur de la propriété `className` du `switcher` par défaut.                                            |                      `string`                      |              |
| `menuProps`                | Remplace les propriétés par défaut de la fenêtre contextuelle du menu déroulant.                        |                    `MenuProps`                     |              |
| `popupProps`               | Remplace les propriétés par défaut de la fenêtre contextuelle.                                         |                    `PopupProps`                    |              |
| `open`                     | Bascule la visibilité du menu déroulant.                                                                |                     `boolean`                      |              |
| `onOpenToggle`             | Appelée lorsque le menu est ouvert ou fermé.                                                            |                    `() => void`                    |              |
| `onSwitcherClick`          | Appelée lorsque le `switcher` est cliqué.                                                              |       `React.MouseEventHandler<HTMLElement>`       |              |
| `hideOnScroll`             | Spécifie s'il faut masquer le menu lorsqu'un élément parent est défilé.                                 |                     `boolean`                      |    `true`    |
| `children`                 | Contenu personnalisé à l'intérieur de la fenêtre contextuelle du menu.                                  |                 `React.ReactNode`                  |              |

### DropdownMenuItem

Ce type décrit les éléments individuels d'un menu déroulant.
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This component renders a menu that can be triggered by a button or other element.
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenu.Trigger

This component is a placeholder for the element that will trigger the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu.Content

This component renders the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.Group

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.Sub

This component is used to create nested submenus.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.SubTrigger

This component is a placeholder for the element that will trigger a submenu.
GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenu.SubContent

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenu.Label

This component renders a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenu.Separator

This component renders a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenu.CheckboxItem

This component renders a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenu.RadioItem

This component renders a radio item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenu.ItemIndicator

This component renders an indicator for selected items in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenu.Root

This component is the root of the dropdown menu. It should wrap all other DropdownMenu components.
GRAVITY_TRANSLATION_BLOCK_15_END
### DropdownMenu.Portal

This component renders the dropdown menu content in a portal. This is useful for controlling the stacking order of the menu.
GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenu.Viewport

This component renders the viewport of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenu.Chiclet

This component renders a chiclet in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenu.ChicletText

This component renders text within a chiclet in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenu.ChicletIcon

This component renders an icon within a chiclet in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenu.ChicletIndicator

This component renders an indicator within a chiclet in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenu.ChicletClose

This component renders a close button within a chiclet in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenu.ChicletGroup

This component is used to group related chiclets in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenu.ChicletItem

This component renders an individual chiclet item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenu.ChicletItemText

This component renders text within an individual chiclet item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenu.ChicletItemIcon

This component renders an icon within an individual chiclet item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenu.ChicletItemIndicator

This component renders an indicator within an individual chiclet item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenu.ChicletItemClose

This component renders a close button within an individual chiclet item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenu.ChicletItemGroup

This component is used to group related chiclet items in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_29_END
### DropdownMenu.ChicletItemSub

This component is used to create nested submenus within a chiclet item.
GRAVITY_TRANSLATION_BLOCK_30_END
### DropdownMenu.ChicletItemSubTrigger

This component is a placeholder for the element that will trigger a submenu within a chiclet item.
GRAVITY_TRANSLATION_BLOCK_31_END
### DropdownMenu.ChicletItemSubContent

This component renders the content of a submenu within a chiclet item.
GRAVITY_TRANSLATION_BLOCK_32_END
### DropdownMenu.ChicletItemLabel

This component renders a label for a group of chiclet items.
GRAVITY_TRANSLATION_BLOCK_33_END
### DropdownMenu.ChicletItemSeparator

This component renders a separator between chiclet items.
GRAVITY_TRANSLATION_BLOCK_34_END
### DropdownMenu.ChicletItemCheckboxItem

This component renders a checkbox item within a chiclet item.
GRAVITY_TRANSLATION_BLOCK_35_END
### DropdownMenu.ChicletItemRadioItem

This component renders a radio item within a chiclet item.
GRAVITY_TRANSLATION_BLOCK_36_END
### DropdownMenu.ChicletItemScrollArea

This component renders a scrollable area within a chiclet item.
GRAVITY_TRANSLATION_BLOCK_37_END
### DropdownMenu.ChicletItemItemIndicator

This component renders an indicator for selected items within a chiclet item.
GRAVITY_TRANSLATION_BLOCK_38_END
### DropdownMenu.ChicletItemRoot

This component is the root of a chiclet item. It should wrap all other ChicletItem components.
GRAVITY_TRANSLATION_BLOCK_39_END
### DropdownMenu.ChicletItemPortal

This component renders the chiclet item content in a portal. This is useful for controlling the stacking order of the chiclet item.
GRAVITY_TRANSLATION_BLOCK_40_END
### DropdownMenu.ChicletItemViewport

This component renders the viewport of a chiclet item.
GRAVITY_TRANSLATION_BLOCK_41_END
### DropdownMenu.ChicletItemChiclet

This component renders a chiclet within a chiclet item.
GRAVITY_TRANSLATION_BLOCK_42_END
### DropdownMenu.ChicletItemChicletText

This component renders text within a chiclet in a chiclet item.
GRAVITY_TRANSLATION_BLOCK_43_END
### DropdownMenu.ChicletItemChicletIcon

This component renders an icon within a chiclet in a chiclet item.
GRAVITY_TRANSLATION_BLOCK_44_END
### DropdownMenu.ChicletItemChicletIndicator

This component renders an indicator within a chiclet in a chiclet item.
GRAVITY_TRANSLATION_BLOCK_45_END
### DropdownMenu.ChicletItemChicletClose

This component renders a close button within a chiclet in a chiclet item.
GRAVITY_TRANSLATION_BLOCK_46_END
### DropdownMenu.ChicletItemChicletGroup

This component is used to group related chiclets in a chiclet item.
GRAVITY_TRANSLATION_BLOCK_47_END
### DropdownMenu.ChicletItemChicletItem

This component renders an individual chiclet item within a chiclet item.
GRAVITY_TRANSLATION_BLOCK_48_END
### DropdownMenu.ChicletItemChicletItemText

This component renders text within an individual chiclet item in a chiclet item.
GRAVITY_TRANSLATION_BLOCK_49_END
### DropdownMenu.ChicletItemChicletItemIcon

This component renders an icon within an individual chiclet item in a chiclet item.
GRAVITY_TRANSLATION_BLOCK_50_END
### DropdownMenu.ChicletItemChicletItemIndicator

This component renders an indicator within an individual chiclet item in a chiclet item.
GRAVITY_TRANSLATION_BLOCK_51_END
### DropdownMenu.ChicletItemChicletItemClose

This component renders a close button within an individual chiclet item in a chiclet item.
GRAVITY_TRANSLATION_BLOCK_52_END
### DropdownMenu.ChicletItemChicletItemGroup

This component is used to group related chiclet items within a chiclet item.
GRAVITY_TRANSLATION_BLOCK_53_END
### DropdownMenu.ChicletItemChicletItemSub

This component is used to create nested submenus within a chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_54_END
### DropdownMenu.ChicletItemChicletItemSubTrigger

This component is a placeholder for the element that will trigger a submenu within a chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_55_END
### DropdownMenu.ChicletItemChicletItemSubContent

This component renders the content of a submenu within a chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_56_END
### DropdownMenu.ChicletItemChicletItemLabel

This component renders a label for a group of chiclet items within a chiclet item.
GRAVITY_TRANSLATION_BLOCK_57_END
### DropdownMenu.ChicletItemChicletItemSeparator

This component renders a separator between chiclet items within a chiclet item.
GRAVITY_TRANSLATION_BLOCK_58_END
### DropdownMenu.ChicletItemChicletItemCheckboxItem

This component renders a checkbox item within a chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_59_END
### DropdownMenu.ChicletItemChicletItemRadioItem

This component renders a radio item within a chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_60_END
### DropdownMenu.ChicletItemChicletItemScrollArea

This component renders a scrollable area within a chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_61_END
### DropdownMenu.ChicletItemChicletItemItemIndicator

This component renders an indicator for selected items within a chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_62_END
### DropdownMenu.ChicletItemChicletItemRoot

This component is the root of a chiclet item's chiclet item. It should wrap all other ChicletItemChicletItem components.
GRAVITY_TRANSLATION_BLOCK_63_END
### DropdownMenu.ChicletItemChicletItemPortal

This component renders the chiclet item's chiclet item content in a portal. This is useful for controlling the stacking order of the chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_64_END
### DropdownMenu.ChicletItemChicletItemViewport

This component renders the viewport of a chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_65_END
### DropdownMenu.ChicletItemChicletItemChiclet

This component renders a chiclet within a chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_66_END
### DropdownMenu.ChicletItemChicletItemChicletText

This component renders text within a chiclet in a chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_67_END
### DropdownMenu.ChicletItemChicletItemChicletIcon

This component renders an icon within a chiclet in a chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_68_END
### DropdownMenu.ChicletItemChicletItemChicletIndicator

This component renders an indicator within a chiclet in a chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_69_END
### DropdownMenu.ChicletItemChicletItemChicletClose

This component renders a close button within a chiclet in a chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_70_END
### DropdownMenu.ChicletItemChicletItemChicletGroup

This component is used to group related chiclets in a chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_71_END
### DropdownMenu.ChicletItemChicletItemChicletItem

This component renders an individual chiclet item within a chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_72_END
### DropdownMenu.ChicletItemChicletItemChicletItemText

This component renders text within an individual chiclet item in a chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_73_END
### DropdownMenu.ChicletItemChicletItemChicletItemIcon

This component renders an icon within an individual chiclet item in a chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_74_END
### DropdownMenu.ChicletItemChicletItemChicletItemIndicator

This component renders an indicator within an individual chiclet item in a chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_75_END
### DropdownMenu.ChicletItemChicletItemChicletItemClose

This component renders a close button within an individual chiclet item in a chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_76_END
### DropdownMenu.ChicletItemChicletItemChicletItemGroup

This component is used to group related chiclet items within a chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_77_END
### DropdownMenu.ChicletItemChicletItemChicletItemSub

This component is used to create nested submenus within a chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_78_END
### DropdownMenu.ChicletItemChicletItemChicletItemSubTrigger

This component is a placeholder for the element that will trigger a submenu within a chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_79_END
### DropdownMenu.ChicletItemChicletItemChicletItemSubContent

This component renders the content of a submenu within a chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_80_END
### DropdownMenu.ChicletItemChicletItemChicletItemLabel

This component renders a label for a group of chiclet items within a chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_81_END
### DropdownMenu.ChicletItemChicletItemChicletItemSeparator

This component renders a separator between chiclet items within a chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_82_END
### DropdownMenu.ChicletItemChicletItemChicletItemCheckboxItem

This component renders a checkbox item within a chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_83_END
### DropdownMenu.ChicletItemChicletItemChicletItemRadioItem

This component renders a radio item within a chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_84_END
### DropdownMenu.ChicletItemChicletItemChicletItemScrollArea

This component renders a scrollable area within a chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_85_END
### DropdownMenu.ChicletItemChicletItemChicletItemItemIndicator

This component renders an indicator for selected items within a chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_86_END
### DropdownMenu.ChicletItemChicletItemChicletItemRoot

This component is the root of a chiclet item's chiclet item's chiclet item. It should wrap all other ChicletItemChicletItemChicletItem components.
GRAVITY_TRANSLATION_BLOCK_87_END
### DropdownMenu.ChicletItemChicletItemChicletItemPortal

This component renders the chiclet item's chiclet item's chiclet item content in a portal. This is useful for controlling the stacking order of the chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_88_END
### DropdownMenu.ChicletItemChicletItemChicletItemViewport

This component renders the viewport of a chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_89_END
### DropdownMenu.ChicletItemChicletItemChicletItemChiclet

This component renders a chiclet within a chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_90_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletText

This component renders text within a chiclet in a chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_91_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletIcon

This component renders an icon within a chiclet in a chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_92_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletIndicator

This component renders an indicator within a chiclet in a chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_93_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletClose

This component renders a close button within a chiclet in a chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_94_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletGroup

This component is used to group related chiclets in a chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_95_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItem

This component renders an individual chiclet item within a chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_96_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemText

This component renders text within an individual chiclet item in a chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_97_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemIcon

This component renders an icon within an individual chiclet item in a chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_98_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemIndicator

This component renders an indicator within an individual chiclet item in a chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_99_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemClose

This component renders a close button within an individual chiclet item in a chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_100_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemGroup

This component is used to group related chiclet items within a chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_101_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemSub

This component is used to create nested submenus within a chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_102_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemSubTrigger

This component is a placeholder for the element that will trigger a submenu within a chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_103_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemSubContent

This component renders the content of a submenu within a chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_104_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemLabel

This component renders a label for a group of chiclet items within a chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_105_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemSeparator

This component renders a separator between chiclet items within a chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_106_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemCheckboxItem

This component renders a checkbox item within a chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_107_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemRadioItem

This component renders a radio item within a chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_108_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemScrollArea

This component renders a scrollable area within a chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_109_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemItemIndicator

This component renders an indicator for selected items within a chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_110_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemRoot

This component is the root of a chiclet item's chiclet item's chiclet item's chiclet item. It should wrap all other ChicletItemChicletItemChicletItemChicletItem components.
GRAVITY_TRANSLATION_BLOCK_111_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemPortal

This component renders the chiclet item's chiclet item's chiclet item's chiclet item content in a portal. This is useful for controlling the stacking order of the chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_112_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemViewport

This component renders the viewport of a chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_113_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChiclet

This component renders a chiclet within a chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_114_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletText

This component renders text within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_115_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletIcon

This component renders an icon within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_116_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletIndicator

This component renders an indicator within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_117_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletClose

This component renders a close button within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_118_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletGroup

This component is used to group related chiclets in a chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_119_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItem

This component renders an individual chiclet item within a chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_120_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemText

This component renders text within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_121_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemIcon

This component renders an icon within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_122_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemIndicator

This component renders an indicator within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_123_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemClose

This component renders a close button within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_124_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemGroup

This component is used to group related chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_125_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemSub

This component is used to create nested submenus within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_126_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemSubTrigger

This component is a placeholder for the element that will trigger a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_127_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemSubContent

This component renders the content of a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_128_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemLabel

This component renders a label for a group of chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_129_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemSeparator

This component renders a separator between chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_130_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemCheckboxItem

This component renders a checkbox item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_131_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemRadioItem

This component renders a radio item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_132_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemScrollArea

This component renders a scrollable area within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_133_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemItemIndicator

This component renders an indicator for selected items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_134_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemRoot

This component is the root of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item. It should wrap all other ChicletItemChicletItemChicletItemChicletItemChicletItem components.
GRAVITY_TRANSLATION_BLOCK_135_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemPortal

This component renders the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item content in a portal. This is useful for controlling the stacking order of the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_136_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemViewport

This component renders the viewport of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_137_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChiclet

This component renders a chiclet within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_138_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletText

This component renders text within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_139_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletIcon

This component renders an icon within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_140_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletIndicator

This component renders an indicator within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_141_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletClose

This component renders a close button within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_142_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletGroup

This component is used to group related chiclets in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_143_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem

This component renders an individual chiclet item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_144_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemText

This component renders text within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_145_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemIcon

This component renders an icon within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_146_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemIndicator

This component renders an indicator within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_147_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemClose

This component renders a close button within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_148_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemGroup

This component is used to group related chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_149_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSub

This component is used to create nested submenus within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_150_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubTrigger

This component is a placeholder for the element that will trigger a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_151_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubContent

This component renders the content of a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_152_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletLabel

This component renders a label for a group of chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_153_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletSeparator

This component renders a separator between chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_154_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemCheckboxItem

This component renders a checkbox item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_155_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRadioItem

This component renders a radio item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_156_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemScrollArea

This component renders a scrollable area within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_157_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemItemIndicator

This component renders an indicator for selected items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_158_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRoot

This component is the root of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item. It should wrap all other ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem components.
GRAVITY_TRANSLATION_BLOCK_159_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemPortal

This component renders the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item content in a portal. This is useful for controlling the stacking order of the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_160_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemViewport

This component renders the viewport of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_161_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChiclet

This component renders a chiclet within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_162_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletText

This component renders text within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_163_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIcon

This component renders an icon within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_164_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIndicator

This component renders an indicator within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_165_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletClose

This component renders a close button within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_166_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletGroup

This component is used to group related chiclets in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_167_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem

This component renders an individual chiclet item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_168_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemText

This component renders text within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_169_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemIcon

This component renders an icon within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_170_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemIndicator

This component renders an indicator within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_171_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemClose

This component renders a close button within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_172_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemGroup

This component is used to group related chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_173_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSub

This component is used to create nested submenus within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_174_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubTrigger

This component is a placeholder for the element that will trigger a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_175_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubContent

This component renders the content of a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_176_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletLabel

This component renders a label for a group of chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_177_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletSeparator

This component renders a separator between chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_178_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemCheckboxItem

This component renders a checkbox item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_179_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRadioItem

This component renders a radio item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_180_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemScrollArea

This component renders a scrollable area within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_181_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemItemIndicator

This component renders an indicator for selected items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_182_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRoot

This component is the root of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item. It should wrap all other ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem components.
GRAVITY_TRANSLATION_BLOCK_183_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemPortal

This component renders the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item content in a portal. This is useful for controlling the stacking order of the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_184_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemViewport

This component renders the viewport of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_185_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChiclet

This component renders a chiclet within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_186_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletText

This component renders text within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_187_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIcon

This component renders an icon within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_188_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIndicator

This component renders an indicator within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_189_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletClose

This component renders a close button within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_190_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletGroup

This component is used to group related chiclets in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_191_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem

This component renders an individual chiclet item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_192_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemText

This component renders text within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_193_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemIcon

This component renders an icon within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_194_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemIndicator

This component renders an indicator within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_195_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemClose

This component renders a close button within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_196_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemGroup

This component is used to group related chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_197_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSub

This component is used to create nested submenus within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_198_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubTrigger

This component is a placeholder for the element that will trigger a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_199_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubContent

This component renders the content of a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_200_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletLabel

This component renders a label for a group of chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_201_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletSeparator

This component renders a separator between chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_202_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemCheckboxItem

This component renders a checkbox item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_203_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRadioItem

This component renders a radio item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_204_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemScrollArea

This component renders a scrollable area within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_205_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemItemIndicator

This component renders an indicator for selected items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_206_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRoot

This component is the root of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item. It should wrap all other ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem components.
GRAVITY_TRANSLATION_BLOCK_207_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemPortal

This component renders the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item content in a portal. This is useful for controlling the stacking order of the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_208_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemViewport

This component renders the viewport of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_209_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChiclet

This component renders a chiclet within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_210_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletText

This component renders text within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_211_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIcon

This component renders an icon within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_212_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIndicator

This component renders an indicator within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_213_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletClose

This component renders a close button within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_214_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletGroup

This component is used to group related chiclets in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_215_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem

This component renders an individual chiclet item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_216_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemText

This component renders text within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_217_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemIcon

This component renders an icon within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_218_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemIndicator

This component renders an indicator within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_219_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemClose

This component renders a close button within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_220_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemGroup

This component is used to group related chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_221_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSub

This component is used to create nested submenus within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_222_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubTrigger

This component is a placeholder for the element that will trigger a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_223_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubContent

This component renders the content of a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_224_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletLabel

This component renders a label for a group of chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_225_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletSeparator

This component renders a separator between chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_226_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemCheckboxItem

This component renders a checkbox item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_227_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRadioItem

This component renders a radio item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_228_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemScrollArea

This component renders a scrollable area within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_229_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemItemIndicator

This component renders an indicator for selected items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_230_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRoot

This component is the root of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item. It should wrap all other ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem components.
GRAVITY_TRANSLATION_BLOCK_231_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemPortal

This component renders the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item content in a portal. This is useful for controlling the stacking order of the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_232_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemViewport

This component renders the viewport of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_233_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChiclet

This component renders a chiclet within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_234_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletText

This component renders text within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_235_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIcon

This component renders an icon within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_236_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIndicator

This component renders an indicator within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_237_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletClose

This component renders a close button within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_238_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletGroup

This component is used to group related chiclets in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_239_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem

This component renders an individual chiclet item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_240_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemText

This component renders text within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_241_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemIcon

This component renders an icon within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_242_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemIndicator

This component renders an indicator within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_243_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletClose

This component renders a close button within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_244_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemGroup

This component is used to group related chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_245_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSub

This component is used to create nested submenus within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_246_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubTrigger

This component is a placeholder for the element that will trigger a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_247_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubContent

This component renders the content of a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_248_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletLabel

This component renders a label for a group of chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_249_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletSeparator

This component renders a separator between chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_250_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemCheckboxItem

This component renders a checkbox item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_251_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRadioItem

This component renders a radio item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_252_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemScrollArea

This component renders a scrollable area within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_253_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemItemIndicator

This component renders an indicator for selected items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_254_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRoot

This component is the root of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item. It should wrap all other ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem components.
GRAVITY_TRANSLATION_BLOCK_255_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemPortal

This component renders the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item content in a portal. This is useful for controlling the stacking order of the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_256_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemViewport

This component renders the viewport of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_257_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChiclet

This component renders a chiclet within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_258_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletText

This component renders text within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_259_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIcon

This component renders an icon within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_260_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIndicator

This component renders an indicator within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_261_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletClose

This component renders a close button within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_262_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletGroup

This component is used to group related chiclets in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_263_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem

This component renders an individual chiclet item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_264_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemText

This component renders text within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_265_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemIcon

This component renders an icon within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_266_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemIndicator

This component renders an indicator within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_267_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemClose

This component renders a close button within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_268_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemGroup

This component is used to group related chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_269_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSub

This component is used to create nested submenus within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_270_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubTrigger

This component is a placeholder for the element that will trigger a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_271_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubContent

This component renders the content of a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_272_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletLabel

This component renders a label for a group of chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_273_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletSeparator

This component renders a separator between chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_274_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemCheckboxItem

This component renders a checkbox item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_275_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRadioItem

This component renders a radio item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_276_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemScrollArea

This component renders a scrollable area within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_277_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemItemIndicator

This component renders an indicator for selected items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_278_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRoot

This component is the root of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item. It should wrap all other ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem components.
GRAVITY_TRANSLATION_BLOCK_279_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemPortal

This component renders the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item content in a portal. This is useful for controlling the stacking order of the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_280_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemViewport

This component renders the viewport of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_281_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChiclet

This component renders a chiclet within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_282_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletText

This component renders text within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_283_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIcon

This component renders an icon within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_284_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIndicator

This component renders an indicator within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_285_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletClose

This component renders a close button within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_286_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletGroup

This component is used to group related chiclets in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_287_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem

This component renders an individual chiclet item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_288_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemText

This component renders text within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_289_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemIcon

This component renders an icon within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_290_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemIndicator

This component renders an indicator within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_291_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemClose

This component renders a close button within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_292_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemGroup

This component is used to group related chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_293_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSub

This component is used to create nested submenus within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_294_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubTrigger

This component is a placeholder for the element that will trigger a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_295_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubContent

This component renders the content of a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_296_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletLabel

This component renders a label for a group of chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_297_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletSeparator

This component renders a separator between chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_298_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemCheckboxItem

This component renders a checkbox item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_299_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRadioItem

This component renders a radio item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_300_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemScrollArea

This component renders a scrollable area within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_301_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemItemIndicator

This component renders an indicator for selected items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_302_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRoot

This component is the root of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item. It should wrap all other ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem components.
GRAVITY_TRANSLATION_BLOCK_303_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemPortal

This component renders the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item content in a portal. This is useful for controlling the stacking order of the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_304_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemViewport

This component renders the viewport of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_305_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChiclet

This component renders a chiclet within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_306_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletText

This component renders text within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_307_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIcon

This component renders an icon within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_308_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIndicator

This component renders an indicator within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_309_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletClose

This component renders a close button within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_310_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletGroup

This component is used to group related chiclets in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_311_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem

This component renders an individual chiclet item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_312_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemText

This component renders text within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_313_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemIcon

This component renders an icon within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_314_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemIndicator

This component renders an indicator within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_315_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemClose

This component renders a close button within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_316_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemGroup

This component is used to group related chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_317_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSub

This component is used to create nested submenus within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_318_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubTrigger

This component is a placeholder for the element that will trigger a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_319_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubContent

This component renders the content of a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_320_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletLabel

This component renders a label for a group of chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_321_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletSeparator

This component renders a separator between chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_322_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemCheckboxItem

This component renders a checkbox item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_323_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRadioItem

This component renders a radio item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_324_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemScrollArea

This component renders a scrollable area within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_325_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemItemIndicator

This component renders an indicator for selected items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_326_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRoot

This component is the root of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item. It should wrap all other ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem components.
GRAVITY_TRANSLATION_BLOCK_327_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemPortal

This component renders the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item content in a portal. This is useful for controlling the stacking order of the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_328_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemViewport

This component renders the viewport of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_329_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChiclet

This component renders a chiclet within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_330_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletText

This component renders text within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_331_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIcon

This component renders an icon within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_332_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIndicator

This component renders an indicator within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_333_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletClose

This component renders a close button within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_334_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletGroup

This component is used to group related chiclets in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_335_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem

This component renders an individual chiclet item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_336_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemText

This component renders text within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_337_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemIcon

This component renders an icon within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_338_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemIndicator

This component renders an indicator within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_339_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemClose

This component renders a close button within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_340_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemGroup

This component is used to group related chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_341_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSub

This component is used to create nested submenus within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_342_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubTrigger

This component is a placeholder for the element that will trigger a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_343_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubContent

This component renders the content of a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_344_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletLabel

This component renders a label for a group of chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_345_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletSeparator

This component renders a separator between chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_346_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemCheckboxItem

This component renders a checkbox item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_347_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRadioItem

This component renders a radio item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_348_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemScrollArea

This component renders a scrollable area within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_349_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemItemIndicator

This component renders an indicator for selected items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_350_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRoot

This component is the root of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item. It should wrap all other ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem components.
GRAVITY_TRANSLATION_BLOCK_351_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemPortal

This component renders the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item content in a portal. This is useful for controlling the stacking order of the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_352_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemViewport

This component renders the viewport of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_353_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChiclet

This component renders a chiclet within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_354_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletText

This component renders text within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_355_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIcon

This component renders an icon within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_356_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIndicator

This component renders an indicator within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_357_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletClose

This component renders a close button within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_358_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletGroup

This component is used to group related chiclets in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_359_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem

This component renders an individual chiclet item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_360_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemText

This component renders text within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_361_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemIcon

This component renders an icon within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_362_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemIndicator

This component renders an indicator within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_363_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemClose

This component renders a close button within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_364_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemGroup

This component is used to group related chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_365_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSub

This component is used to create nested submenus within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_366_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubTrigger

This component is a placeholder for the element that will trigger a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_367_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubContent

This component renders the content of a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_368_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletLabel

This component renders a label for a group of chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_369_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletSeparator

This component renders a separator between chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_370_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemCheckboxItem

This component renders a checkbox item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_371_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRadioItem

This component renders a radio item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_372_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemScrollArea

This component renders a scrollable area within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_373_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemItemIndicator

This component renders an indicator for selected items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_374_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRoot

This component is the root of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item. It should wrap all other ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem components.
GRAVITY_TRANSLATION_BLOCK_375_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemPortal

This component renders the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item content in a portal. This is useful for controlling the stacking order of the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_376_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemViewport

This component renders the viewport of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_377_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChiclet

This component renders a chiclet within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_378_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletText

This component renders text within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_379_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIcon

This component renders an icon within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_380_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIndicator

This component renders an indicator within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_381_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletClose

This component renders a close button within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_382_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletGroup

This component is used to group related chiclets in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_383_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem

This component renders an individual chiclet item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_384_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemText

This component renders text within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_385_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemIcon

This component renders an icon within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_386_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIndicator

This component renders an indicator within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_387_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletClose

This component renders a close button within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_388_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemGroup

This component is used to group related chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_389_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSub

This component is used to create nested submenus within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_390_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubTrigger

This component is a placeholder for the element that will trigger a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_391_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubContent

This component renders the content of a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_392_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletLabel

This component renders a label for a group of chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_393_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletSeparator

This component renders a separator between chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_394_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemCheckboxItem

This component renders a checkbox item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_395_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRadioItem

This component renders a radio item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_396_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemScrollArea

This component renders a scrollable area within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_397_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemItemIndicator

This component renders an indicator for selected items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_398_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRoot

This component is the root of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item. It should wrap all other ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem components.
GRAVITY_TRANSLATION_BLOCK_399_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemPortal

This component renders the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item content in a portal. This is useful for controlling the stacking order of the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_400_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemViewport

This component renders the viewport of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_401_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChiclet

This component renders a chiclet within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_402_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletText

This component renders text within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_403_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIcon

This component renders an icon within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_404_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIndicator

This component renders an indicator within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_405_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletClose

This component renders a close button within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_406_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletGroup

This component is used to group related chiclets in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_407_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem

This component renders an individual chiclet item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_408_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemText

This component renders text within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_409_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemIcon

This component renders an icon within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_410_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIndicator

This component renders an indicator within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_411_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletClose

This component renders a close button within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_412_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemGroup

This component is used to group related chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_413_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSub

This component is used to create nested submenus within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_414_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubTrigger

This component is a placeholder for the element that will trigger a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_415_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubContent

This component renders the content of a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_416_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletLabel

This component renders a label for a group of chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_417_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletSeparator

This component renders a separator between chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_418_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemCheckboxItem

This component renders a checkbox item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_419_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRadioItem

This component renders a radio item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_420_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemScrollArea

This component renders a scrollable area within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_421_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemItemIndicator

This component renders an indicator for selected items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_422_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRoot

This component is the root of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item. It should wrap all other ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem components.
GRAVITY_TRANSLATION_BLOCK_423_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemPortal

This component renders the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item content in a portal. This is useful for controlling the stacking order of the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_424_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemViewport

This component renders the viewport of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_425_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChiclet

This component renders a chiclet within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_426_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletText

This component renders text within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_427_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIcon

This component renders an icon within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_428_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIndicator

This component renders an indicator within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_429_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletClose

This component renders a close button within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_430_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletGroup

This component is used to group related chiclets in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_431_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem

This component renders an individual chiclet item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_432_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemText

This component renders text within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_433_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemIcon

This component renders an icon within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_434_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIndicator

This component renders an indicator within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_435_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletClose

This component renders a close button within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_436_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemGroup

This component is used to group related chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_437_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSub

This component is used to create nested submenus within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_438_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubTrigger

This component is a placeholder for the element that will trigger a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_439_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubContent

This component renders the content of a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_440_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletLabel

This component renders a label for a group of chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_441_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletSeparator

This component renders a separator between chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_442_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemCheckboxItem

This component renders a checkbox item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_443_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRadioItem

This component renders a radio item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_444_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemScrollArea

This component renders a scrollable area within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_445_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemItemIndicator

This component renders an indicator for selected items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_446_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRoot

This component is the root of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item. It should wrap all other ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem components.
GRAVITY_TRANSLATION_BLOCK_447_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemPortal

This component renders the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item content in a portal. This is useful for controlling the stacking order of the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_448_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemViewport

This component renders the viewport of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_449_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChiclet

This component renders a chiclet within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_450_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletText

This component renders text within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_451_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIcon

This component renders an icon within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_452_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIndicator

This component renders an indicator within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_453_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletClose

This component renders a close button within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_454_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletGroup

This component is used to group related chiclets in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_455_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem

This component renders an individual chiclet item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_456_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemText

This component renders text within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_457_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemIcon

This component renders an icon within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_458_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIndicator

This component renders an indicator within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_459_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletClose

This component renders a close button within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_460_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemGroup

This component is used to group related chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_461_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSub

This component is used to create nested submenus within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_462_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubTrigger

This component is a placeholder for the element that will trigger a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_463_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubContent

This component renders the content of a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_464_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletLabel

This component renders a label for a group of chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_465_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletSeparator

This component renders a separator between chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_466_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemCheckboxItem

This component renders a checkbox item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_467_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRadioItem

This component renders a radio item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_468_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemScrollArea

This component renders a scrollable area within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_469_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemItemIndicator

This component renders an indicator for selected items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_470_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRoot

This component is the root of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item. It should wrap all other ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem components.
GRAVITY_TRANSLATION_BLOCK_471_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemPortal

This component renders the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item content in a portal. This is useful for controlling the stacking order of the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_472_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemViewport

This component renders the viewport of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_473_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChiclet

This component renders a chiclet within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_474_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletText

This component renders text within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_475_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIcon

This component renders an icon within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_476_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIndicator

This component renders an indicator within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_477_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletClose

This component renders a close button within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_478_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletGroup

This component is used to group related chiclets in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_479_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem

This component renders an individual chiclet item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_480_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemText

This component renders text within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_481_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemIcon

This component renders an icon within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_482_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIndicator

This component renders an indicator within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_483_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletClose

This component renders a close button within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_484_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemGroup

This component is used to group related chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_485_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSub

This component is used to create nested submenus within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_486_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubTrigger

This component is a placeholder for the element that will trigger a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_487_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubContent

This component renders the content of a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_488_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletLabel

This component renders a label for a group of chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_489_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletSeparator

This component renders a separator between chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_490_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemCheckboxItem

This component renders a checkbox item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_491_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRadioItem

This component renders a radio item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_492_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemScrollArea

This component renders a scrollable area within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_493_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemItemIndicator

This component renders an indicator for selected items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_494_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRoot

This component is the root of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item. It should wrap all other ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem components.
GRAVITY_TRANSLATION_BLOCK_495_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemPortal

This component renders the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item content in a portal. This is useful for controlling the stacking order of the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_496_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemViewport

This component renders the viewport of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_497_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChiclet

This component renders a chiclet within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_498_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletText

This component renders text within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_499_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIcon

This component renders an icon within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_500_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIndicator

This component renders an indicator within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_501_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletClose

This component renders a close button within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_502_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletGroup

This component is used to group related chiclets in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_503_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem

This component renders an individual chiclet item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_504_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemText

This component renders text within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_505_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemIcon

This component renders an icon within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_506_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIndicator

This component renders an indicator within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_507_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletClose

This component renders a close button within an individual chiclet item in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_508_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemGroup

This component is used to group related chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_509_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSub

This component is used to create nested submenus within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_510_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubTrigger

This component is a placeholder for the element that will trigger a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_511_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemSubContent

This component renders the content of a submenu within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_512_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletLabel

This component renders a label for a group of chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_513_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletSeparator

This component renders a separator between chiclet items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_514_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemCheckboxItem

This component renders a checkbox item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_515_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRadioItem

This component renders a radio item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_516_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemScrollArea

This component renders a scrollable area within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_517_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemItemIndicator

This component renders an indicator for selected items within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_518_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemRoot

This component is the root of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item. It should wrap all other ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem components.
GRAVITY_TRANSLATION_BLOCK_519_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemPortal

This component renders the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item content in a portal. This is useful for controlling the stacking order of the chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_520_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemViewport

This component renders the viewport of a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_521_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChiclet

This component renders a chiclet within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_522_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletText

This component renders text within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_523_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIcon

This component renders an icon within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_524_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletIndicator

This component renders an indicator within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_525_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletClose

This component renders a close button within a chiclet in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_526_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletGroup

This component is used to group related chiclets in a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_527_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItem

This component renders an individual chiclet item within a chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item's chiclet item.
GRAVITY_TRANSLATION_BLOCK_528_END
### DropdownMenu.ChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemChicletItemText

This component renders text within an individual chiclet

| Nom         | Description                                                                                                                                                           |                      Type                      | Défaut |
| :---------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :-----: |
| `text`      | Contenu de l'élément de menu.                                                                                                                                         |               `React.ReactNode`                |         |
| `action`    | Gestionnaire de clic de l'élément de menu. Il reçoit les paramètres du composant de menu déroulant parent (à la fois `event` et `data`).                                | `(event: React.MouseEvent, data: any) => void` |         |
| `iconStart` | Icône de l'élément de menu avant le contenu de l'élément.                                                                                                             |               `React.ReactNode`                |         |
| `iconEnd`   | Icône de l'élément de menu après le contenu de l'élément. Ignoré si l'élément a un sous-menu.                                                                         |               `React.ReactNode`                |         |
| `hidden`    | Détermine si l'élément est masqué.                                                                                                                                    |                   `boolean`                    |         |
| `disabled`  | Détermine si l'élément est désactivé.                                                                                                                                 |                   `boolean`                    |         |
| `href`      | L'élément de menu avec cette propriété devient un lien vers l'emplacement spécifié.                                                                                   |                    `string`                    |         |
| `target`    | Identique à l'attribut `target` de la balise `<a>`.                                                                                                                   |                    `string`                    |         |
| `rel`       | Identique à l'attribut `rel` de la balise `<a>`.                                                                                                                      |                    `string`                    |         |
| `extraProps`| Propriétés supplémentaires de l'élément de menu.                                                                                                                      |                    `object`                    |         |
| `title`     | Texte de l'infobulle.                                                                                                                                                 |                    `string`                    |         |
| `className` | Valeur de l'attribut HTML `class`.                                                                                                                                    |                    `string`                    |         |
| `items`     | Éléments du sous-menu.                                                                                                                                                |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |         |
| `popupProps`| Propriétés de la fenêtre contextuelle du sous-menu.                                                                                                                   |                    `string`                    |         |
| `path`      | Chemin des index de la racine à l'élément actuel.                                                                                                                     |                   `number[]`                   |         |
| `closeMenu` | Rappel `closeMenu` personnalisé. Il peut être appelé au lieu de fermer le menu principal et utilisé pour fermer les sous-menus avant le menu principal.              |                  `() => void`                  |         |

### SwitcherProps

| Nom        | Description                                                              |     Type     |
| :--------- | :----------------------------------------------------------------------- | :----------: |
| `onClick`  | Appelée lorsque le sélecteur est cliqué.                                 | `() => void` |
| `onKeyDown` | Appelée lorsque le sélecteur est focalisé et que la touche d'action est pressée. | `() => void` |