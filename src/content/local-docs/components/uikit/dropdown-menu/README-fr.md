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
| `hideOnScroll`             | Spécifie s'il faut masquer le menu lorsqu'un élément parent défile.                                     |                     `boolean`                      |    `true`    |
| `children`                 | Contenu personnalisé à l'intérieur de la fenêtre contextuelle du menu.                                  |                 `React.ReactNode`                  |              |

### DropdownMenuItem

Ce type décrit les éléments individuels d'un menu déroulant.
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This component renders a menu that can be triggered by a button or other element.
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenu.Item

This component renders a single `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu.Separator

This component renders a separator between `DropdownMenuItem`s.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.Trigger

This component renders the element that triggers the `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.Content

This component renders the content of the `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.Label

This component renders a label for a group of `DropdownMenuItem`s.
GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenu.CheckboxItem

This component renders a `DropdownMenuItem` with a checkbox.
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenu.RadioItem

This component renders a `DropdownMenuItem` with a radio button.
GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenu.Sub

This component renders a nested `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenu.SubTrigger

This component renders the element that triggers a nested `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenu.SubContent

This component renders the content of a nested `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenu.Group

This component renders a group of `DropdownMenuItem`s.
GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenu.Portal

This component renders the `DropdownMenu` content in a portal.
GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within the `DropdownMenu` content.
GRAVITY_TRANSLATION_BLOCK_15_END
### DropdownMenu.SubHeader

This component renders a header for a nested `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenu.SubFooter

This component renders a footer for a nested `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenu.SubSeparator

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenu.SubLabel

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenu.SubCheckboxItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenu.SubRadioItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenu.SubGroup

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenu.SubPortal

This component renders the nested `DropdownMenu` content in a portal.
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenu.SubScrollArea

This component renders a scrollable area within the nested `DropdownMenu` content.
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenu.SubTriggerItem

This component renders a `DropdownMenuItem` that triggers a nested `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenu.SubTriggerLabel

This component renders a label for a `DropdownMenuItem` that triggers a nested `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenu.SubTriggerCheckboxItem

This component renders a `DropdownMenuItem` with a checkbox that triggers a nested `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenu.SubTriggerRadioItem

This component renders a `DropdownMenuItem` with a radio button that triggers a nested `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenu.SubTriggerGroup

This component renders a group of `DropdownMenuItem`s that trigger a nested `DropdownMenu`.
GRAVITY_TRANSLATION_BLOCK_29_END
### DropdownMenu.SubTriggerPortal

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_30_END
### DropdownMenu.SubTriggerScrollArea

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_31_END
### DropdownMenu.SubTriggerHeader

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_32_END
### DropdownMenu.SubTriggerFooter

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_33_END
### DropdownMenu.SubTriggerSeparator

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_34_END
### DropdownMenu.SubTriggerLabelItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_35_END
### DropdownMenu.SubTriggerCheckboxItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_36_END
### DropdownMenu.SubTriggerRadioItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_37_END
### DropdownMenu.SubTriggerGroupItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_38_END
### DropdownMenu.SubTriggerPortalItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_39_END
### DropdownMenu.SubTriggerScrollAreaItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_40_END
### DropdownMenu.SubTriggerHeaderItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_41_END
### DropdownMenu.SubTriggerFooterItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_42_END
### DropdownMenu.SubTriggerSeparatorItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_43_END
### DropdownMenu.SubTriggerLabelItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_44_END
### DropdownMenu.SubTriggerCheckboxItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_45_END
### DropdownMenu.SubTriggerRadioItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_46_END
### DropdownMenu.SubTriggerGroupItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_47_END
### DropdownMenu.SubTriggerPortalItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_48_END
### DropdownMenu.SubTriggerScrollAreaItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_49_END
### DropdownMenu.SubTriggerHeaderItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_50_END
### DropdownMenu.SubTriggerFooterItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_51_END
### DropdownMenu.SubTriggerSeparatorItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_52_END
### DropdownMenu.SubTriggerLabelItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_53_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_54_END
### DropdownMenu.SubTriggerRadioItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_55_END
### DropdownMenu.SubTriggerGroupItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_56_END
### DropdownMenu.SubTriggerPortalItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_57_END
### DropdownMenu.SubTriggerScrollAreaItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_58_END
### DropdownMenu.SubTriggerHeaderItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_59_END
### DropdownMenu.SubTriggerFooterItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_60_END
### DropdownMenu.SubTriggerSeparatorItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_61_END
### DropdownMenu.SubTriggerLabelItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_62_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_63_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_64_END
### DropdownMenu.SubTriggerGroupItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_65_END
### DropdownMenu.SubTriggerPortalItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_66_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_67_END
### DropdownMenu.SubTriggerHeaderItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_68_END
### DropdownMenu.SubTriggerFooterItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_69_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_70_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_71_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_72_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_73_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_74_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_75_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_76_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_77_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_78_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_79_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_80_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_81_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_82_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_83_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_84_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_85_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_86_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_87_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_88_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_89_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_90_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_91_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_92_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_93_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_94_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_95_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_96_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_97_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_98_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_99_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_100_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_101_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_102_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_103_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_104_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_105_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_106_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_107_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_108_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_109_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_110_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_111_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_112_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_113_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_114_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_115_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_116_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_117_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_118_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_119_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_120_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_121_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_122_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_123_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_124_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_125_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_126_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_127_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_128_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_129_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_130_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_131_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_132_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_133_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_134_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_135_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_136_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_137_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_138_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_139_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_140_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_141_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_142_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_143_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_144_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_145_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_146_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_147_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_148_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_149_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_150_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_151_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_152_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_153_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_154_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_155_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_156_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_157_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_158_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_159_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_160_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_161_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_162_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_163_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_164_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_165_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_166_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_167_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_168_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_169_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_170_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_171_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_172_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_173_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_174_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_175_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_176_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_177_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_178_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_179_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_180_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_181_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_182_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_183_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_184_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_185_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_186_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_187_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_188_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_189_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_190_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_191_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_192_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_193_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_194_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_195_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_196_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_197_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_198_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_199_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_200_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_201_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_202_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_203_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_204_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_205_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_206_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_207_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_208_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_209_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_210_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_211_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_212_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_213_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_214_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_215_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_216_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_217_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_218_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_219_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_220_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_221_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_222_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_223_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_224_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_225_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_226_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_227_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_228_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_229_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_230_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_231_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_232_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_233_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_234_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_235_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_236_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_237_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_238_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_239_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_240_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_241_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_242_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_243_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_244_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_245_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_246_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_247_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_248_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_249_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_250_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_251_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_252_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_253_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_254_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_255_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_256_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_257_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_258_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_259_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_260_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_261_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_262_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_263_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_264_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_265_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_266_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_267_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_268_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_269_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_270_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_271_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_272_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_273_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_274_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_275_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_276_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_277_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_278_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_279_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_280_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_281_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_282_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_283_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_284_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_285_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_286_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_287_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_288_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_289_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_290_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_291_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_292_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_293_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_294_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_295_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_296_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_297_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_298_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_299_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_300_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_301_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_302_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_303_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_304_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_305_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_306_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_307_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_308_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_309_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_310_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_311_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_312_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_313_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_314_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_315_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_316_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_317_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_318_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_319_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_320_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_321_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_322_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_323_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_324_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_325_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_326_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_327_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_328_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_329_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_330_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_331_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_332_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_333_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_334_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_335_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_336_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_337_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_338_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_339_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_340_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_341_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_342_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_343_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_344_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_345_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_346_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_347_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_348_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_349_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_350_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_351_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_352_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_353_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_354_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_355_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_356_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_357_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_358_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_359_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_360_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_361_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_362_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_363_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_364_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_365_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_366_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_367_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_368_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_369_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_370_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_371_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_372_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_373_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_374_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_375_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_376_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_377_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_378_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_379_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_380_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_381_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_382_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_383_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_384_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_385_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_386_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_387_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_388_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_389_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_390_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_391_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_392_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_393_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_394_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_395_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_396_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_397_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_398_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_399_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_400_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_401_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_402_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_403_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_404_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_405_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_406_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_407_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_408_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_409_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_410_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_411_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_412_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_413_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_414_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_415_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_416_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_417_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_418_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_419_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_420_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_421_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_422_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_423_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_424_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_425_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_426_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_427_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_428_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_429_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_430_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_431_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_432_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_433_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_434_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_435_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_436_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_437_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_438_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_439_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_440_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_441_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_442_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_443_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_444_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_445_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_446_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_447_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_448_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_449_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_450_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_451_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_452_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_453_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_454_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_455_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_456_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_457_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_458_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_459_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_460_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_461_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_462_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_463_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_464_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_465_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_466_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_467_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_468_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_469_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_470_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_471_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_472_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_473_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_474_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_475_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_476_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_477_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_478_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_479_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_480_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_481_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_482_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_483_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_484_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_485_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_486_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_487_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_488_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_489_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_490_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_491_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_492_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_493_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_494_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_495_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_496_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_497_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_498_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_499_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_500_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_501_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_502_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_503_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_504_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_505_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_506_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_507_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_508_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_509_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_510_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_511_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_512_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_513_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_514_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_515_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_516_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_517_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_518_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_519_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_520_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_521_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_522_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_523_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_524_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_525_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_526_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_527_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_528_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_529_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_530_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_531_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_532_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_533_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_534_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_535_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_536_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_537_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_538_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_539_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_540_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_541_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_542_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_543_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_544_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_545_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_546_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_547_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_548_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_549_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_550_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_551_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_552_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_553_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_554_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_555_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_556_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_557_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_558_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_559_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_560_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_561_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_562_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_563_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_564_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_565_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_566_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_567_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_568_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_569_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_570_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_571_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_572_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_573_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_574_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_575_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_576_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_577_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_578_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_579_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_580_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_581_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_582_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_583_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_584_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_585_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_586_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_587_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_588_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_589_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_590_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_591_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_592_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_593_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_594_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_595_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_596_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_597_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_598_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_599_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_600_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_601_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_602_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_603_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_604_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_605_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_606_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_607_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_608_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_609_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_610_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_611_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_612_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_613_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_614_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_615_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_616_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_617_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_618_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_619_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_620_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_621_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_622_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_623_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_624_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_625_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_626_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_627_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_628_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_629_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_630_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_631_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_632_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_633_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_634_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_635_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_636_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_637_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_638_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_639_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_640_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_641_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_642_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_643_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_644_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_645_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_646_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_647_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_648_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_649_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_650_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_651_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_652_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_653_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_654_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_655_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_656_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_657_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_658_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_659_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_660_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_661_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_662_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_663_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_664_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_665_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_666_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_667_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_668_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_669_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_670_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_671_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_672_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_673_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_674_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_675_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_676_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_677_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_678_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_679_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_680_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_681_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_682_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_683_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_684_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_685_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_686_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_687_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_688_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_689_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_690_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_691_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_692_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_693_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_694_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_695_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_696_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_697_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_698_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_699_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_700_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_701_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_702_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_703_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_704_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_705_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_706_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_707_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_708_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_709_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_710_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_711_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_712_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_713_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_714_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_715_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_716_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_717_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_718_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_719_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_720_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_721_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_722_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_723_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_724_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_725_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_726_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_727_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_728_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_729_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_730_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_731_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_732_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_733_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_734_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_735_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_736_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_737_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_738_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_739_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_740_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_741_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_742_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_743_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_744_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_745_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_746_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_747_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_748_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_749_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_750_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_751_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_752_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_753_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_754_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_755_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_756_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_757_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_758_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_759_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_760_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_761_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_762_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_763_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_764_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_765_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_766_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_767_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_768_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_769_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_770_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_771_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_772_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_773_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_774_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_775_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_776_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_777_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_778_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_779_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_780_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_781_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_782_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_783_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_784_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_785_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_786_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_787_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_788_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_789_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_790_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_791_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_792_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_793_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_794_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_795_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_796_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_797_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_798_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_799_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_800_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_801_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_802_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_803_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_804_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_805_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_806_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_807_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_808_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_809_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_810_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_811_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_812_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_813_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_814_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_815_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_816_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_817_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_818_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_819_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_820_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_821_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_822_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_823_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_824_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_825_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_826_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_827_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_828_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_829_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_830_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_831_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_832_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_833_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_834_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_835_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_836_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_837_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_838_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_839_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_840_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_841_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_842_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_843_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_844_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_845_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_846_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_847_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_848_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_849_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_850_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_851_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_852_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_853_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_854_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_855_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_856_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_857_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_858_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_859_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_860_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_861_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_862_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_863_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_864_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_865_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_866_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_867_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_868_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_869_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_870_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_871_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_872_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_873_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_874_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_875_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_876_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_877_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_878_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_879_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_880_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_881_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_882_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_883_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_884_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_885_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_886_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_887_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_888_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_889_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_890_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_891_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_892_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_893_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_894_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_895_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_896_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_897_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_898_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_899_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_900_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_901_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_902_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_903_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_904_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_905_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_906_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_907_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_908_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_909_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_910_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_911_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_912_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_913_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_914_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_915_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_916_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_917_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_918_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_919_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_920_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_921_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_922_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_923_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_924_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_925_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_926_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_927_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_928_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_929_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_930_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_931_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_932_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_933_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_934_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_935_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_936_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_937_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_938_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_939_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_940_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_941_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_942_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_943_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_944_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_945_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_946_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_947_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_948_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_949_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_950_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_951_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_952_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_953_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_954_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_955_END
### DropdownMenu.SubTriggerGroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_956_END
### DropdownMenu.SubTriggerPortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders the nested `DropdownMenu` content in a portal, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_957_END
### DropdownMenu.SubTriggerScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a scrollable area within the nested `DropdownMenu` content, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_958_END
### DropdownMenu.SubTriggerHeaderItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a header for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_959_END
### DropdownMenu.SubTriggerFooterItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a footer for a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_960_END
### DropdownMenu.SubTriggerSeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a separator between `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_961_END
### DropdownMenu.SubTriggerLabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a label for a group of `DropdownMenuItem`s in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_962_END
### DropdownMenu.SubTriggerCheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a checkbox in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_TRANSLATION_BLOCK_963_END
### DropdownMenu.SubTriggerRadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component renders a `DropdownMenuItem` with a radio button in a nested `DropdownMenu`, triggered by a `DropdownMenuItem`.
GRAVITY_

| Nom         | Description                                                                                                                              |                      Type                      | Défaut |
| :---------- | :--------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :----: |
| `text`      | Contenu de l'élément de menu.                                                                                                            |               `React.ReactNode`                |        |
| `action`    | Gestionnaire de clic de l'élément de menu. Il reçoit les paramètres du composant parent du menu déroulant (à la fois `event` et `data`). | `(event: React.MouseEvent, data: any) => void` |        |
| `iconStart` | Icône de l'élément de menu avant le contenu de l'élément.                                                                                |               `React.ReactNode`                |        |
| `iconEnd`   | Icône de l'élément de menu après le contenu de l'élément. Ignoré si l'élément a un sous-menu.                                            |               `React.ReactNode`                |        |
| `hidden`    | Détermine si l'élément est masqué.                                                                                                       |                   `boolean`                    |        |
| `disabled`  | Détermine si l'élément est désactivé.                                                                                                    |                   `boolean`                    |        |
| `href`      | L'élément de menu avec cette propriété devient un lien vers l'emplacement spécifié.                                                      |                    `string`                    |        |
| `target`    | Identique à l'attribut `target` de la balise `<a>`.                                                                                      |                    `string`                    |        |
| `rel`       | Identique à l'attribut `rel` de la balise `<a>`.                                                                                         |                    `string`                    |        |
| `extraProps`| Propriétés supplémentaires de l'élément de menu.                                                                                         |                    `object`                    |        |
| `title`     | Texte de l'infobulle.                                                                                                                    |                    `string`                    |        |
| `className` | Valeur de l'attribut HTML `class`.                                                                                                       |                    `string`                    |        |
| `items`     | Éléments du sous-menu.                                                                                                                   |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |        |
| `popupProps`| Propriétés de la fenêtre contextuelle du sous-menu.                                                                                      |                    `string`                    |        |
| `path`      | Chemin des index de la racine à l'élément actuel.                                                                                        |                   `number[]`                   |        |
| `closeMenu` | Rappel `closeMenu` personnalisé. Il peut être appelé au lieu de fermer le menu principal et utilisé pour fermer les sous-menus avant le menu principal. |                  `() => void`                  |        |

### SwitcherProps

| Nom        | Description                                                              |     Type     |
| :--------- | :----------------------------------------------------------------------- | :----------: |
| `onClick`  | Appelée lorsque le sélecteur est cliqué.                                 | `() => void` |
| `onKeyDown` | Appelée lorsque le sélecteur est focalisé et que la touche d'action est pressée. | `() => void` |