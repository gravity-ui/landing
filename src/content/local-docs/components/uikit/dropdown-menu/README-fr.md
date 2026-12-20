Le composant `DropdownMenu` permet de regrouper des éléments, d'avoir des sous-menus et un sélecteur personnalisable. Les éléments du menu déroulant sont configurés avec la propriété `items`. Par défaut, le sélecteur du menu est un bouton avec l'icône d'ellipse (**⋯**), qui peut être remplacé par la propriété `renderSwitcher`.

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

- `.g-dropdown-menu-legacy__menu-item_with-submenu` : Pour les éléments ayant plus d'un élément imbriqué.
- `.g-dropdown-menu-legacy__menu-item_active-parent` : Pour l'élément dont le sous-menu est actuellement ouvert.

GRAVITY_TRANSLATION_BLOCK_5_END

GRAVITY_TRANSLATION_BLOCK_6_END

## Sélecteur de menu personnalisé

Pour configurer le sélecteur du menu, utilisez la propriété `renderSwitcher`. Il peut s'agir de n'importe quelle fonction retournant un composant React (ou tout `(props: SwitcherProps) => React.ReactNode` en termes TypeScript, voir [`SwitcherProps`](#switcherprops) ci-dessous). Par défaut, le sélecteur du menu est un bouton avec l'icône d'ellipse (**⋯**).

GRAVITY_TRANSLATION_BLOCK_7_END

GRAVITY_TRANSLATION_BLOCK_8_END

L'exemple ci-dessus est très simplifié pour démontrer l'idée d'un sélecteur de menu personnalisable. Dans une application réelle, il est généralement recommandé que le sélecteur de menu cliquable soit un composant accessible au clavier et aux autres technologies d'assistance, tel qu'un bouton.

## Icônes personnalisées

Vous pouvez ajouter des icônes personnalisées à un élément `DropdownMenu` en utilisant la propriété `iconStart` ou `iconEnd`. Par défaut, les éléments `DropdownMenu` n'ont pas d'icônes.

Vous pouvez changer l'icône du sélecteur de menu avec les propriétés `renderSwitcher` de `DropdownMenu`. Par défaut, le sélecteur du menu est un bouton avec l'icône d'ellipse (**⋯**).

GRAVITY_TRANSLATION_BLOCK_9_END

GRAVITY_TRANSLATION_BLOCK_10_END

## Propriétés

| Nom                       | Description                                                                                                  |                        Type                        |    Défaut    |
| :------------------------- | :----------------------------------------------------------------------------------------------------------- | :------------------------------------------------: | :----------: |
| `items`                    | Tableau d'éléments. Les tableaux imbriqués d'éléments représentent des groupes visuellement séparés.        | `(DropdownMenuItem \| DropdownMenuItem[])[] \| []` |              |
| `data`                     | Une charge utile fournie aux actions appelées depuis le menu. (Cela peut être utile pour les menus contextuels.) |                       `any`                        |              |
| `icon`                     | Icône du `switcher` par défaut.                                                                              |                 `React.ReactNode`                  | Icône Ellipsis |
| `size`                     | Appliqué à la fois au `switcher` par défaut et au menu.                                                      |            `'s' \| 'm' \| 'l' \| 'xl'`             |     `'m'`     |
| `disabled`                 | Définir cette propriété sur `true` désactive le bouton `switcher` et empêche l'ouverture du menu.           |                     `boolean`                      |              |
| `renderSwitcher`           | Fonction de rendu pour le contrôle de bascule du menu.                                                       |                 `React.ReactNode`                  |              |
| `switcherWrapperClassName` | Valeur de la propriété `className` du composant parent du `switcher`.                                        |                      `string`                      |              |
| `defaultSwitcherProps`     | Propriétés `switcher` par défaut.                                                                            |                   `ButtonProps`                    |              |
| `defaultSwitcherClassName` | Valeur de la propriété `className` du `switcher` par défaut.                                                 |                      `string`                      |              |
| `menuProps`                | Remplace les propriétés de popup du menu déroulant par défaut.                                                |                    `MenuProps`                     |              |
| `popupProps`               | Remplace les propriétés de popup par défaut.                                                                |                    `PopupProps`                    |              |
| `open`                     | Bascule la visibilité du menu déroulant.                                                                     |                     `boolean`                      |              |
| `onOpenToggle`             | Appelée lorsque le menu est ouvert ou fermé.                                                                 |                    `() => void`                    |              |
| `onSwitcherClick`          | Appelée lorsque le `switcher` est cliqué.                                                                   |       `React.MouseEventHandler<HTMLElement>`       |              |
| `hideOnScroll`             | Spécifie s'il faut masquer le menu lorsqu'un élément parent est défilé.                                      |                     `boolean`                      |    `true`    |
| `children`                 | Contenu personnalisé à l'intérieur de la popup du menu.                                                      |                 `React.ReactNode`                  |              |

### DropdownMenuItem

Ce type décrit les éléments individuels d'un menu déroulant.
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This component renders a menu that can be triggered by a button or other element.
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenu.Item

This component renders a single item within a `DropdownMenu`. It should be used as a child of `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu.Separator

This component renders a horizontal divider between `DropdownMenu.Item` components.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.Label

This component renders a non-interactive label within a `DropdownMenu`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.CheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.RadioItem

This component renders a `DropdownMenu.Item` that includes a radio button. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenu.Sub

This component renders a nested submenu within a `DropdownMenu`. It should be used as a child of `DropdownMenu.Item`.
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenu.SubTrigger

This component renders the trigger for a `DropdownMenu.Sub`. It should be used as a child of `DropdownMenu.Item` and a parent of `DropdownMenu.SubContent`.
GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenu.SubContent

This component renders the content of a `DropdownMenu.Sub`. It should be used as a child of `DropdownMenu.SubTrigger`.
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenu.Group

This component renders a group of `DropdownMenu.Item` components. It can be used to visually separate related items within a `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenu.Portal

This component renders the `DropdownMenu` content in a portal. This is useful for managing focus and stacking order.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenu.Trigger

This component renders the element that triggers the `DropdownMenu`. It should be used as a child of `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenu.Content

This component renders the content of the `DropdownMenu`. It should be used as a child of `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenu.Root

This component is the root of the `DropdownMenu` and is used to manage its state. All other `DropdownMenu` components should be nested within `DropdownMenu.Root`.
GRAVITY_TRANSLATION_BLOCK_15_END
### DropdownMenu.TriggerItem

This component renders a `DropdownMenu.Item` that triggers another `DropdownMenu`. It should be used as a child of `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenu.CheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.CheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenu.RadioIndicator

This component renders an indicator for a selected `DropdownMenu.RadioItem`.
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenu.Arrow

This component renders an arrow that points from the `DropdownMenu.Content` to the `DropdownMenu.Trigger`.
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenu.Viewport

This component renders the viewport of the `DropdownMenu.Content`. It is useful for applying styles or controlling the scroll behavior of the menu.
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within the `DropdownMenu.Content`. It is useful for menus with many items.
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenu.Scrollbar

This component renders a scrollbar for the `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenu.Scrollbutton

This component renders a scroll button for the `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenu.Thumb

This component renders the thumb of the `DropdownMenu.Scrollbar`.
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenu.Track

This component renders the track of the `DropdownMenu.Scrollbar`.
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenu.Corner

This component renders the corner of the `DropdownMenu.ScrollArea`.
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenu.ViewportScrollArea

This component renders a scrollable viewport for the `DropdownMenu.Content`. It is useful for menus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenu.ViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.ViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenu.ViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.ViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_29_END
### DropdownMenu.ViewportThumb

This component renders the thumb of the `DropdownMenu.ViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_30_END
### DropdownMenu.ViewportTrack

This component renders the track of the `DropdownMenu.ViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_31_END
### DropdownMenu.ViewportCorner

This component renders the corner of the `DropdownMenu.ViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_32_END
### DropdownMenu.SubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_33_END
### DropdownMenu.SubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_34_END
### DropdownMenu.SubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_35_END
### DropdownMenu.SubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_36_END
### DropdownMenu.SubViewportThumb

This component renders the thumb of the `DropdownMenu.SubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_37_END
### DropdownMenu.SubViewportTrack

This component renders the track of the `DropdownMenu.SubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_38_END
### DropdownMenu.SubViewportCorner

This component renders the corner of the `DropdownMenu.SubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_39_END
### DropdownMenu.SubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubContent` to the `DropdownMenu.SubTrigger`.
GRAVITY_TRANSLATION_BLOCK_40_END
### DropdownMenu.SubTriggerItem

This component renders a `DropdownMenu.Item` that triggers a `DropdownMenu.Sub`. It should be used as a child of `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_41_END
### DropdownMenu.SubTriggerItemContent

This component renders the content of a `DropdownMenu.SubTriggerItem`. It should be used as a child of `DropdownMenu.SubTriggerItem`.
GRAVITY_TRANSLATION_BLOCK_42_END
### DropdownMenu.SubTriggerItemIndicator

This component renders an indicator for a `DropdownMenu.SubTriggerItem`.
GRAVITY_TRANSLATION_BLOCK_43_END
### DropdownMenu.SubTriggerItemLabel

This component renders a label for a `DropdownMenu.SubTriggerItem`.
GRAVITY_TRANSLATION_BLOCK_44_END
### DropdownMenu.SubTriggerItemDescription

This component renders a description for a `DropdownMenu.SubTriggerItem`.
GRAVITY_TRANSLATION_BLOCK_45_END
### DropdownMenu.SubTriggerItemShortcut

This component renders a shortcut for a `DropdownMenu.SubTriggerItem`.
GRAVITY_TRANSLATION_BLOCK_46_END
### DropdownMenu.SubTriggerItemIcon

This component renders an icon for a `DropdownMenu.SubTriggerItem`.
GRAVITY_TRANSLATION_BLOCK_47_END
### DropdownMenu.SubTriggerItemSeparator

This component renders a separator for a `DropdownMenu.SubTriggerItem`.
GRAVITY_TRANSLATION_BLOCK_48_END
### DropdownMenu.SubTriggerItemCheckbox

This component renders a checkbox for a `DropdownMenu.SubTriggerItem`.
GRAVITY_TRANSLATION_BLOCK_49_END
### DropdownMenu.SubTriggerItemRadio

This component renders a radio button for a `DropdownMenu.SubTriggerItem`.
GRAVITY_TRANSLATION_BLOCK_50_END
### DropdownMenu.SubTriggerItemCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemCheckbox`.
GRAVITY_TRANSLATION_BLOCK_51_END
### DropdownMenu.SubTriggerItemRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemRadio`.
GRAVITY_TRANSLATION_BLOCK_52_END
### DropdownMenu.SubTriggerItemSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItem`. It should be used as a child of `DropdownMenu.SubTriggerItem`.
GRAVITY_TRANSLATION_BLOCK_53_END
### DropdownMenu.SubTriggerItemSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSub`. It should be used as a child of `DropdownMenu.SubTriggerItem` and a parent of `DropdownMenu.SubTriggerItemSubContent`.
GRAVITY_TRANSLATION_BLOCK_54_END
### DropdownMenu.SubTriggerItemSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_55_END
### DropdownMenu.SubTriggerItemSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_56_END
### DropdownMenu.SubTriggerItemSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_57_END
### DropdownMenu.SubTriggerItemSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_58_END
### DropdownMenu.SubTriggerItemSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_59_END
### DropdownMenu.SubTriggerItemSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_60_END
### DropdownMenu.SubTriggerItemSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_61_END
### DropdownMenu.SubTriggerItemSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_62_END
### DropdownMenu.SubTriggerItemSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubContent` to the `DropdownMenu.SubTriggerItemSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_63_END
### DropdownMenu.SubTriggerItemSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_64_END
### DropdownMenu.SubTriggerItemSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_65_END
### DropdownMenu.SubTriggerItemSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSub`.
GRAVITY_TRANSLATION_BLOCK_66_END
### DropdownMenu.SubTriggerItemSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_67_END
### DropdownMenu.SubTriggerItemSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_68_END
### DropdownMenu.SubTriggerItemSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_69_END
### DropdownMenu.SubTriggerItemSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_70_END
### DropdownMenu.SubTriggerItemSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSub`.
GRAVITY_TRANSLATION_BLOCK_71_END
### DropdownMenu.SubTriggerItemSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSub` and a parent of `DropdownMenu.SubTriggerItemSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_72_END
### DropdownMenu.SubTriggerItemSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_73_END
### DropdownMenu.SubTriggerItemSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_74_END
### DropdownMenu.SubTriggerItemSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_75_END
### DropdownMenu.SubTriggerItemSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_76_END
### DropdownMenu.SubTriggerItemSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_77_END
### DropdownMenu.SubTriggerItemSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_78_END
### DropdownMenu.SubTriggerItemSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_79_END
### DropdownMenu.SubTriggerItemSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_80_END
### DropdownMenu.SubTriggerItemSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_81_END
### DropdownMenu.SubTriggerItemSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_82_END
### DropdownMenu.SubTriggerItemSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_83_END
### DropdownMenu.SubTriggerItemSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSub`.
GRAVITY_TRANSLATION_BLOCK_84_END
### DropdownMenu.SubTriggerItemSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_85_END
### DropdownMenu.SubTriggerItemSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_86_END
### DropdownMenu.SubTriggerItemSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_87_END
### DropdownMenu.SubTriggerItemSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_88_END
### DropdownMenu.SubTriggerItemSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSub`.
GRAVITY_TRANSLATION_BLOCK_89_END
### DropdownMenu.SubTriggerItemSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_90_END
### DropdownMenu.SubTriggerItemSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_91_END
### DropdownMenu.SubTriggerItemSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_92_END
### DropdownMenu.SubTriggerItemSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_93_END
### DropdownMenu.SubTriggerItemSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_94_END
### DropdownMenu.SubTriggerItemSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_95_END
### DropdownMenu.SubTriggerItemSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_96_END
### DropdownMenu.SubTriggerItemSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_97_END
### DropdownMenu.SubTriggerItemSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_98_END
### DropdownMenu.SubTriggerItemSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_99_END
### DropdownMenu.SubTriggerItemSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_100_END
### DropdownMenu.SubTriggerItemSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_101_END
### DropdownMenu.SubTriggerItemSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_102_END
### DropdownMenu.SubTriggerItemSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_103_END
### DropdownMenu.SubTriggerItemSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_104_END
### DropdownMenu.SubTriggerItemSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_105_END
### DropdownMenu.SubTriggerItemSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_106_END
### DropdownMenu.SubTriggerItemSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_107_END
### DropdownMenu.SubTriggerItemSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_108_END
### DropdownMenu.SubTriggerItemSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_109_END
### DropdownMenu.SubTriggerItemSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_110_END
### DropdownMenu.SubTriggerItemSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_111_END
### DropdownMenu.SubTriggerItemSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_112_END
### DropdownMenu.SubTriggerItemSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_113_END
### DropdownMenu.SubTriggerItemSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_114_END
### DropdownMenu.SubTriggerItemSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_115_END
### DropdownMenu.SubTriggerItemSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_116_END
### DropdownMenu.SubTriggerItemSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_117_END
### DropdownMenu.SubTriggerItemSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_118_END
### DropdownMenu.SubTriggerItemSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_119_END
### DropdownMenu.SubTriggerItemSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_120_END
### DropdownMenu.SubTriggerItemSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_121_END
### DropdownMenu.SubTriggerItemSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_122_END
### DropdownMenu.SubTriggerItemSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_123_END
### DropdownMenu.SubTriggerItemSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_124_END
### DropdownMenu.SubTriggerItemSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_125_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_126_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_127_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_128_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_129_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_130_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_131_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_132_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_133_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_134_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_135_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_136_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_137_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_138_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_139_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_140_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_141_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_142_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_143_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_144_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_145_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_146_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_147_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_148_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_149_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_150_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_151_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_152_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_153_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_154_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_155_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_156_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_157_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_158_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_159_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_160_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_161_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_162_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_163_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_164_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_165_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_166_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_167_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_168_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_169_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_170_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_171_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_172_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_173_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_174_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_175_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_176_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_177_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_178_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_179_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_180_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_181_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_182_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_183_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_184_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_185_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_186_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_187_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_188_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_189_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_190_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_191_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_192_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_193_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_194_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_195_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_196_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_197_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_198_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_199_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_200_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_201_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_202_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_203_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_204_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_205_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_206_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_207_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_208_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_209_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_210_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_211_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_212_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_213_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_214_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_215_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_216_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_217_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_218_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_219_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_220_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_221_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_222_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_223_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_224_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_225_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_226_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_227_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_228_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_229_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_230_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_231_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_232_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_233_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_234_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_235_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_236_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_237_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_238_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_239_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_240_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_241_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_242_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_243_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_244_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_245_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_246_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_247_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_248_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_249_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_250_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_251_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_252_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_253_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_254_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_255_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_256_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_257_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_258_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_259_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_260_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_261_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_262_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_263_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_264_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_265_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_266_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_267_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_268_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_269_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_270_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_271_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_272_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_273_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_274_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_275_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_276_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_277_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_278_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_279_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_280_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_281_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_282_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_283_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_284_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_285_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_286_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_287_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_288_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_289_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_290_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_291_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_292_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_293_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_294_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_295_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_296_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_297_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_298_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_299_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_300_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_301_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_302_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_303_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_304_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_305_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_306_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_307_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_308_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_309_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_310_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_311_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_312_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_313_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_314_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_315_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_316_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_317_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_318_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_319_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_320_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_321_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_322_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_323_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_324_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_325_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_326_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_327_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_328_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_329_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_330_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_331_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_332_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_333_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_334_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_335_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_336_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_337_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_338_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_339_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_340_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_341_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_342_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_343_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_344_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_345_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_346_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_347_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_348_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_349_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_350_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_351_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_352_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_353_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_354_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_355_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_356_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_357_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_358_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_359_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_360_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_361_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_362_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_363_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_364_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_365_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_366_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_367_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_368_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_369_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_370_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_371_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_372_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_373_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_374_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_375_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_376_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_377_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_378_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_379_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_380_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_381_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_382_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_383_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_384_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_385_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_386_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_387_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_388_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_389_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_390_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_391_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_392_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_393_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_394_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_395_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_396_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_397_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_398_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_399_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_400_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_401_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_402_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_403_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_404_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_405_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_406_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_407_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_408_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_409_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_410_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_411_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_412_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_413_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_414_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_415_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_416_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_417_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_418_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_419_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_420_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_421_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_422_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_423_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_424_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_425_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_426_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_427_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_428_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_429_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_430_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_431_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_432_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_433_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_434_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_435_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_436_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_437_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_438_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_439_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_440_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_441_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_442_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_443_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_444_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_445_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_446_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_447_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_448_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_449_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_450_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_451_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_452_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_453_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_454_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_455_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_456_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_457_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_458_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_459_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_460_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_461_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_462_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_463_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_464_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_465_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_466_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_467_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_468_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_469_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_470_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_471_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_472_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_473_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_474_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_475_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_476_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_477_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_478_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_479_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_480_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_481_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_482_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_483_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_484_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_485_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_486_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_487_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_488_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_489_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_490_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_491_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_492_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_493_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_494_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_495_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_496_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_497_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_498_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_499_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_500_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_501_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_502_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_503_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_504_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_505_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_506_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_507_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_508_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_509_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_510_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_511_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_512_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_513_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_514_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_515_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_516_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_517_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_518_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_519_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_520_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_521_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_522_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_523_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_524_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_525_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_526_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_527_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_528_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_529_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_530_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_531_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_532_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_533_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_534_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_535_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_536_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_537_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_538_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_539_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_540_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_541_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_542_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_543_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_544_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_545_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_546_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_547_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_548_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_549_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_550_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_551_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_552_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_553_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_554_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_555_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_556_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_557_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_558_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_559_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_560_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_561_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_562_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_563_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_564_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_565_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_566_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_567_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_568_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_569_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_570_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_571_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_572_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_573_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_574_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_575_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_576_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_577_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_578_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_579_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_580_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_581_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_582_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_583_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_584_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_585_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_586_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_587_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_588_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_589_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_590_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_591_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_592_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_593_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_594_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_595_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_596_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_597_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_598_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_599_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_600_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_601_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_602_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_603_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_604_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_605_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_606_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_607_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_608_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_609_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_610_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_611_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_612_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_613_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_614_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_615_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_616_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_617_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_618_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_619_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_620_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_621_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_622_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_623_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_624_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_625_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_626_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_627_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_628_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_629_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_630_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_631_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_632_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_633_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_634_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_635_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_636_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_637_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_638_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_639_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_640_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_641_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_642_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_643_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_644_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_645_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_646_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_647_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_648_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_649_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_650_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_651_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_652_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_653_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_654_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_655_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_656_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_657_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_658_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_659_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_660_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_661_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_662_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_663_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_664_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_665_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_666_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_667_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_668_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_669_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_670_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_671_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_672_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_673_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_674_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_675_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_676_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_677_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_678_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_679_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_680_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_681_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_682_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_683_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_684_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_685_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_686_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_687_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_688_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_689_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_690_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_691_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_692_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_693_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_694_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_695_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_696_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_697_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_698_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_699_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_700_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_701_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_702_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_703_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_704_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_705_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_706_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_707_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_708_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportTrack

This component renders the track of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar`.
GRAVITY_TRANSLATION_BLOCK_709_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportCorner

This component renders the corner of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_710_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportArrow

This component renders an arrow that points from the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent` to the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_711_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubGroup

This component renders a group of `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to visually separate related items.
GRAVITY_TRANSLATION_BLOCK_712_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubLabel

This component renders a non-interactive label within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It can be used to group items or provide additional context.
GRAVITY_TRANSLATION_BLOCK_713_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSeparator

This component renders a horizontal divider between `DropdownMenu.Item` components within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_714_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem

This component renders a `DropdownMenu.Item` that includes a checkbox within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for options that can be toggled on or off.
GRAVITY_TRANSLATION_BLOCK_715_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem

This component renders a `DropdownMenu.Item` that includes a radio button within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It is typically used for selecting one option from a group of mutually exclusive options.
GRAVITY_TRANSLATION_BLOCK_716_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxIndicator

This component renders an indicator for a checked `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubCheckboxItem`.
GRAVITY_TRANSLATION_BLOCK_717_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioIndicator

This component renders an indicator for a selected `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubRadioItem`.
GRAVITY_TRANSLATION_BLOCK_718_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

This component renders a nested submenu within a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`.
GRAVITY_TRANSLATION_BLOCK_719_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger

This component renders the trigger for a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub` and a parent of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`.
GRAVITY_TRANSLATION_BLOCK_720_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent

This component renders the content of a `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub`. It should be used as a child of `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubTrigger`.
GRAVITY_TRANSLATION_BLOCK_721_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport

This component renders a scrollable viewport for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubContent`. It is useful for submenus with many items that need to be scrollable.
GRAVITY_TRANSLATION_BLOCK_722_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea

This component renders a scrollable area within the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewport`. It is useful for submenus with many items.
GRAVITY_TRANSLATION_BLOCK_723_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbar

This component renders a scrollbar for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_724_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollbutton

This component renders a scroll button for the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportScrollArea`.
GRAVITY_TRANSLATION_BLOCK_725_END
### DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubViewportThumb

This component renders the thumb of the `DropdownMenu.SubTriggerItemSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSubSub

| Nom         | Description                                                                                                                               |                      Type                      | Défaut |
| :---------- | :---------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :-----: |
| `text`      | Contenu de l'élément de menu.                                                                                                             |               `React.ReactNode`                |         |
| `action`    | Gestionnaire de clic de l'élément de menu. Il reçoit les paramètres du composant parent du menu déroulant (à la fois `event` et `data`). | `(event: React.MouseEvent, data: any) => void` |         |
| `iconStart` | Icône de l'élément de menu avant le contenu de l'élément.                                                                                 |               `React.ReactNode`                |         |
| `iconEnd`   | Icône de l'élément de menu après le contenu de l'élément. Ignoré si l'élément a un sous-menu.                                             |               `React.ReactNode`                |         |
| `hidden`    | Détermine si l'élément est masqué.                                                                                                        |                   `boolean`                    |         |
| `disabled`  | Détermine si l'élément est désactivé.                                                                                                     |                   `boolean`                    |         |
| `href`      | L'élément de menu avec cette propriété devient un lien vers l'emplacement spécifié.                                                       |                    `string`                    |         |
| `target`    | Identique à l'attribut `target` de la balise `<a>`.                                                                                       |                    `string`                    |         |
| `rel`       | Identique à l'attribut `rel` de la balise `<a>`.                                                                                          |                    `string`                    |         |
| `extraProps`| Propriétés supplémentaires de l'élément de menu.                                                                                          |                    `object`                    |         |
| `title`     | Texte de l'infobulle.                                                                                                                     |                    `string`                    |         |
| `className` | Valeur de l'attribut HTML `class`.                                                                                                        |                    `string`                    |         |
| `items`     | Éléments du sous-menu.                                                                                                                    |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |         |
| `popupProps`| Propriétés de la fenêtre contextuelle du sous-menu.                                                                                       |                    `string`                    |         |
| `path`      | Chemin des index de la racine à l'élément actuel.                                                                                         |                   `number[]`                   |         |
| `closeMenu` | Rappel `closeMenu` personnalisé. Il peut être appelé au lieu de fermer le menu principal et utilisé pour fermer les sous-menus avant le menu principal. |                  `() => void`                  |         |

### SwitcherProps

| Nom        | Description                                                    |     Type     |
| :--------- | :------------------------------------------------------------- | :----------: |
| `onClick`   | Appelée lorsque le sélecteur est cliqué.                           | `() => void` |
| `onKeyDown` | Appelée lorsque le sélecteur est focalisé et que la touche d'action est pressée. | `() => void` |