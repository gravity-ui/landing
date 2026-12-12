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

Pour configurer le sélecteur du menu, utilisez la propriété `renderSwitcher`. Il peut s'agir de n'importe quelle fonction qui renvoie un composant React (ou n'importe quel `(props: SwitcherProps) => React.ReactNode` en termes TypeScript, voir [`SwitcherProps`](#switcherprops) ci-dessous). Par défaut, le sélecteur du menu est un bouton avec l'icône d'ellipse (**⋯**).

GRAVITY_TRANSLATION_BLOCK_7_END

GRAVITY_TRANSLATION_BLOCK_8_END

L'exemple ci-dessus est trop simplifié pour démontrer l'idée d'un sélecteur de menu personnalisable. Dans une application réelle, il est généralement recommandé que le sélecteur de menu cliquable soit un composant accessible avec un clavier et d'autres technologies d'assistance, comme un bouton.

## Icônes personnalisées

Vous pouvez ajouter des icônes personnalisées à un élément `DropdownMenu` en utilisant la propriété `iconStart` ou `iconEnd`. Par défaut, les éléments `DropdownMenu` n'ont pas d'icônes.

Vous pouvez changer l'icône du sélecteur de menu avec les propriétés `renderSwitcher` de `DropdownMenu`. Par défaut, le sélecteur de menu est un bouton avec l'icône d'ellipse (**⋯**).

GRAVITY_TRANSLATION_BLOCK_9_END

GRAVITY_TRANSLATION_BLOCK_10_END

## Propriétés

| Nom                       | Description                                                                                                    |                        Type                        |    Défaut    |
| :------------------------- | :------------------------------------------------------------------------------------------------------------- | :------------------------------------------------: | :----------: |
| `items`                    | Tableau d'éléments. Les tableaux imbriqués d'éléments représentent des groupes visuellement séparés.          | `(DropdownMenuItem \| DropdownMenuItem[])[] \| []` |              |
| `data`                     | Une charge utile fournie aux actions appelées depuis le menu. (Cela peut être utile pour les menus contextuels.) |                       `any`                        |              |
| `icon`                     | Icône du `switcher` par défaut.                                                                                |                 `React.ReactNode`                  | Icône Ellipsis |
| `size`                     | Appliqué au `switcher` par défaut et au menu.                                                                  |            `'s' \| 'm' \| 'l' \| 'xl'`             |     `'m'`     |
| `disabled`                 | Définir cette propriété sur `true` désactive le bouton `switcher` et empêche l'ouverture du menu.              |                     `boolean`                      |              |
| `renderSwitcher`           | Fonction de rendu pour le contrôle de bascule du menu.                                                         |                 `React.ReactNode`                  |              |
| `switcherWrapperClassName` | Valeur de la propriété `className` du composant parent du `switcher`.                                          |                      `string`                      |              |
| `defaultSwitcherProps`     | Propriétés `switcher` par défaut.                                                                              |                   `ButtonProps`                    |              |
| `defaultSwitcherClassName` | Valeur de la propriété `className` du `switcher` par défaut.                                                   |                      `string`                      |              |
| `menuProps`                | Remplace les propriétés de popup du menu déroulant par défaut.                                                  |                    `MenuProps`                     |              |
| `popupProps`               | Remplace les propriétés de popup par défaut.                                                                  |                    `PopupProps`                    |              |
| `open`                     | Bascule la visibilité du menu déroulant.                                                                       |                     `boolean`                      |              |
| `onOpenToggle`             | Appelée lorsque le menu est ouvert ou fermé.                                                                   |                    `() => void`                    |              |
| `onSwitcherClick`          | Appelée lorsque le `switcher` est cliqué.                                                                     |       `React.MouseEventHandler<HTMLElement>`       |              |
| `hideOnScroll`             | Spécifie s'il faut masquer le menu lorsqu'un élément parent défile.                                             |                     `boolean`                      |    `true`    |
| `children`                 | Contenu personnalisé à l'intérieur de la popup du menu.                                                        |                 `React.ReactNode`                  |              |

### DropdownMenuItem

Ce type décrit les éléments individuels d'un menu déroulant.
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This component renders a menu that can be triggered by a button or other element.
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenu.Trigger

This component is used to render the element that triggers the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu.Content

This component renders the dropdown menu itself.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.Group

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.Sub

This component is used to create nested submenus.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.SubTrigger

This component is used to render the trigger for a submenu.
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
### DropdownMenu.Shortcut

This component renders a keyboard shortcut associated with a menu item.
GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenu.CheckboxItem

This component renders a menu item with a checkbox.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenu.RadioItem

This component renders a menu item with a radio button.
GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenu.ScrollArea

This component renders a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenu.Root

This component is the main container for the dropdown menu. It manages the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_15_END
### DropdownMenu.Portal

This component renders the dropdown menu content in a React Portal. This is useful for managing z-index issues and ensuring the menu appears above other content.
GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenu.RadioGroup

This component is used to group radio items within a dropdown menu, ensuring only one radio item can be selected at a time.
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenu.Sub.Root

This component is the main container for a submenu. It manages the open/closed state of the submenu.
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenu.Sub.Trigger

This component is used to render the element that triggers a submenu.
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenu.Sub.Content

This component renders the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenu.Sub.Close

This component is used to close the parent submenu when clicked.
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenu.Close

This component is used to close the dropdown menu when clicked.
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenu.Item

This component renders a standard menu item.
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenu.Indicator

This component renders an indicator for checked checkbox items or selected radio items.
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenu.TriggerItem

This component renders a menu item that triggers another action or opens a submenu.
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenu.SubTriggerItem

This component renders a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenu.SubContentItem

This component renders a submenu content item.
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenu.LabelItem

This component renders a label item within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenu.SeparatorItem

This component renders a separator item within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_29_END
### DropdownMenu.ShortcutItem

This component renders a shortcut item within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_30_END
### DropdownMenu.CheckboxItemIndicator

This component renders the indicator for a checkbox item.
GRAVITY_TRANSLATION_BLOCK_31_END
### DropdownMenu.RadioItemIndicator

This component renders the indicator for a radio item.
GRAVITY_TRANSLATION_BLOCK_32_END
### DropdownMenu.ScrollAreaContent

This component renders the content within the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_33_END
### DropdownMenu.ScrollAreaViewport

This component renders the viewport of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_34_END
### DropdownMenu.ScrollAreaScrollbar

This component renders the scrollbar of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_35_END
### DropdownMenu.ScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_36_END
### DropdownMenu.ScrollAreaCorner

This component renders the corner of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_37_END
### DropdownMenu.ScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_38_END
### DropdownMenu.ScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_39_END
### DropdownMenu.ScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_40_END
### DropdownMenu.ScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_41_END
### DropdownMenu.ScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_42_END
### DropdownMenu.ScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_43_END
### DropdownMenu.ScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_44_END
### DropdownMenu.ScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_45_END
### DropdownMenu.ScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_46_END
### DropdownMenu.ScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_47_END
### DropdownMenu.ScrollAreaViewportCornerContent

This component renders the content within the corner of the viewport of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_48_END
### DropdownMenu.ScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the viewport of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_49_END
### DropdownMenu.ScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the viewport of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_50_END
### DropdownMenu.ScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_51_END
### DropdownMenu.ScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_52_END
### DropdownMenu.ScrollAreaContentCorner

This component renders the corner within the content of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_53_END
### DropdownMenu.ScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_54_END
### DropdownMenu.ScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_55_END
### DropdownMenu.ScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_56_END
### DropdownMenu.ScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_57_END
### DropdownMenu.ScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_58_END
### DropdownMenu.ScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_59_END
### DropdownMenu.ScrollAreaCornerContent

This component renders the content within the corner of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_60_END
### DropdownMenu.ScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_61_END
### DropdownMenu.ScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_62_END
### DropdownMenu.Sub.RootContent

This component renders the content of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_63_END
### DropdownMenu.Sub.RootTrigger

This component renders the trigger of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_64_END
### DropdownMenu.Sub.RootLabel

This component renders the label of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_65_END
### DropdownMenu.Sub.RootSeparator

This component renders the separator of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_66_END
### DropdownMenu.Sub.RootShortcut

This component renders the shortcut of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_67_END
### DropdownMenu.Sub.RootCheckboxItem

This component renders a checkbox item within the submenu's root.
GRAVITY_TRANSLATION_BLOCK_68_END
### DropdownMenu.Sub.RootRadioItem

This component renders a radio item within the submenu's root.
GRAVITY_TRANSLATION_BLOCK_69_END
### DropdownMenu.Sub.RootScrollArea

This component renders a scrollable area within the submenu's root.
GRAVITY_TRANSLATION_BLOCK_70_END
### DropdownMenu.Sub.RootPortal

This component renders the submenu's root content in a React Portal.
GRAVITY_TRANSLATION_BLOCK_71_END
### DropdownMenu.Sub.RootRadioGroup

This component groups radio items within the submenu's root.
GRAVITY_TRANSLATION_BLOCK_72_END
### DropdownMenu.Sub.RootItem

This component renders a standard item within the submenu's root.
GRAVITY_TRANSLATION_BLOCK_73_END
### DropdownMenu.Sub.RootIndicator

This component renders an indicator within the submenu's root.
GRAVITY_TRANSLATION_BLOCK_74_END
### DropdownMenu.Sub.RootTriggerItem

This component renders a trigger item within the submenu's root.
GRAVITY_TRANSLATION_BLOCK_75_END
### DropdownMenu.Sub.RootSubTriggerItem

This component renders a submenu trigger item within the submenu's root.
GRAVITY_TRANSLATION_BLOCK_76_END
### DropdownMenu.Sub.SubContentItem

This component renders a submenu content item within the submenu's root.
GRAVITY_TRANSLATION_BLOCK_77_END
### DropdownMenu.Sub.SubLabelItem

This component renders a label item within the submenu's root.
GRAVITY_TRANSLATION_BLOCK_78_END
### DropdownMenu.Sub.SubSeparatorItem

This component renders a separator item within the submenu's root.
GRAVITY_TRANSLATION_BLOCK_79_END
### DropdownMenu.Sub.SubShortcutItem

This component renders a shortcut item within the submenu's root.
GRAVITY_TRANSLATION_BLOCK_80_END
### DropdownMenu.Sub.SubCheckboxItemIndicator

This component renders the indicator for a checkbox item within the submenu's root.
GRAVITY_TRANSLATION_BLOCK_81_END
### DropdownMenu.Sub.SubRadioItemIndicator

This component renders the indicator for a radio item within the submenu's root.
GRAVITY_TRANSLATION_BLOCK_82_END
### DropdownMenu.Sub.SubScrollAreaContent

This component renders the content within the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_83_END
### DropdownMenu.Sub.SubScrollAreaViewport

This component renders the viewport of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_84_END
### DropdownMenu.Sub.SubScrollAreaScrollbar

This component renders the scrollbar of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_85_END
### DropdownMenu.Sub.SubScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_86_END
### DropdownMenu.Sub.SubScrollAreaCorner

This component renders the corner of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_87_END
### DropdownMenu.Sub.SubScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_88_END
### DropdownMenu.Sub.SubScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_89_END
### DropdownMenu.Sub.SubScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_90_END
### DropdownMenu.Sub.SubScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_91_END
### DropdownMenu.Sub.SubScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_92_END
### DropdownMenu.Sub.SubScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_93_END
### DropdownMenu.Sub.SubScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_94_END
### DropdownMenu.Sub.SubScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_95_END
### DropdownMenu.Sub.SubScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_96_END
### DropdownMenu.Sub.SubScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_97_END
### DropdownMenu.Sub.SubScrollAreaViewportCornerContent

This component renders the content within the corner of the viewport of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_98_END
### DropdownMenu.Sub.SubScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the viewport of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_99_END
### DropdownMenu.Sub.SubScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the viewport of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_100_END
### DropdownMenu.Sub.SubScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_101_END
### DropdownMenu.Sub.SubScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_102_END
### DropdownMenu.Sub.SubScrollAreaContentCorner

This component renders the corner within the content of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_103_END
### DropdownMenu.Sub.SubScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_104_END
### DropdownMenu.Sub.SubScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_105_END
### DropdownMenu.Sub.SubScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_106_END
### DropdownMenu.Sub.SubScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_107_END
### DropdownMenu.Sub.SubScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_108_END
### DropdownMenu.Sub.SubScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_109_END
### DropdownMenu.Sub.SubScrollAreaCornerContent

This component renders the content within the corner of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_110_END
### DropdownMenu.Sub.SubScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_111_END
### DropdownMenu.Sub.SubScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area of the submenu's root.
GRAVITY_TRANSLATION_BLOCK_112_END
### DropdownMenu.RootContent

This component renders the content of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_113_END
### DropdownMenu.RootTrigger

This component renders the trigger of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_114_END
### DropdownMenu.RootLabel

This component renders the label of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_115_END
### DropdownMenu.RootSeparator

This component renders the separator of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_116_END
### DropdownMenu.RootShortcut

This component renders the shortcut of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_117_END
### DropdownMenu.RootCheckboxItem

This component renders a checkbox item within the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_118_END
### DropdownMenu.RootRadioItem

This component renders a radio item within the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_119_END
### DropdownMenu.RootScrollArea

This component renders a scrollable area within the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_120_END
### DropdownMenu.RootPortal

This component renders the dropdown menu's root content in a React Portal.
GRAVITY_TRANSLATION_BLOCK_121_END
### DropdownMenu.RootRadioGroup

This component groups radio items within the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_122_END
### DropdownMenu.RootItem

This component renders a standard item within the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_123_END
### DropdownMenu.RootIndicator

This component renders an indicator within the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_124_END
### DropdownMenu.RootTriggerItem

This component renders a trigger item within the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_125_END
### DropdownMenu.RootSubTriggerItem

This component renders a submenu trigger item within the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_126_END
### DropdownMenu.RootSubContentItem

This component renders a submenu content item within the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_127_END
### DropdownMenu.RootSubLabelItem

This component renders a label item within the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_128_END
### DropdownMenu.RootSubSeparatorItem

This component renders a separator item within the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_129_END
### DropdownMenu.RootSubShortcutItem

This component renders a shortcut item within the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_130_END
### DropdownMenu.RootSubCheckboxItemIndicator

This component renders the indicator for a checkbox item within the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_131_END
### DropdownMenu.RootSubRadioItemIndicator

This component renders the indicator for a radio item within the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_132_END
### DropdownMenu.RootSubScrollAreaContent

This component renders the content within the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_133_END
### DropdownMenu.RootSubScrollAreaViewport

This component renders the viewport of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_134_END
### DropdownMenu.RootSubScrollAreaScrollbar

This component renders the scrollbar of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_135_END
### DropdownMenu.RootSubScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_136_END
### DropdownMenu.RootSubScrollAreaCorner

This component renders the corner of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_137_END
### DropdownMenu.RootSubScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_138_END
### DropdownMenu.RootSubScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_139_END
### DropdownMenu.RootSubScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_140_END
### DropdownMenu.RootSubScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_141_END
### DropdownMenu.RootSubScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_142_END
### DropdownMenu.RootSubScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_143_END
### DropdownMenu.RootSubScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_144_END
### DropdownMenu.RootSubScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_145_END
### DropdownMenu.RootSubScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_146_END
### DropdownMenu.RootSubScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_147_END
### DropdownMenu.RootSubScrollAreaViewportCornerContent

This component renders the content within the corner of the viewport of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_148_END
### DropdownMenu.RootSubScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the viewport of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_149_END
### DropdownMenu.RootSubScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the viewport of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_150_END
### DropdownMenu.RootSubScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_151_END
### DropdownMenu.RootSubScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_152_END
### DropdownMenu.RootSubScrollAreaContentCorner

This component renders the corner within the content of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_153_END
### DropdownMenu.RootSubScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_154_END
### DropdownMenu.RootSubScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_155_END
### DropdownMenu.RootSubScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_156_END
### DropdownMenu.RootSubScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_157_END
### DropdownMenu.RootSubScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_158_END
### DropdownMenu.RootSubScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_159_END
### DropdownMenu.RootSubScrollAreaCornerContent

This component renders the content within the corner of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_160_END
### DropdownMenu.RootSubScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_161_END
### DropdownMenu.RootSubScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area of the dropdown menu's root.
GRAVITY_TRANSLATION_BLOCK_162_END
### DropdownMenu.Sub.CloseItem

This component is used to close the parent submenu when clicked.
GRAVITY_TRANSLATION_BLOCK_163_END
### DropdownMenu.Sub.CloseIndicator

This component renders the indicator for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_164_END
### DropdownMenu.Sub.CloseTrigger

This component renders the trigger for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_165_END
### DropdownMenu.Sub.CloseLabel

This component renders the label for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_166_END
### DropdownMenu.Sub.CloseSeparator

This component renders the separator for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_167_END
### DropdownMenu.Sub.CloseShortcut

This component renders the shortcut for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_168_END
### DropdownMenu.Sub.CloseCheckboxItem

This component renders a checkbox item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_169_END
### DropdownMenu.Sub.CloseRadioItem

This component renders a radio item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_170_END
### DropdownMenu.Sub.CloseScrollArea

This component renders a scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_171_END
### DropdownMenu.Sub.ClosePortal

This component renders the closing submenu content in a React Portal.
GRAVITY_TRANSLATION_BLOCK_172_END
### DropdownMenu.Sub.CloseRadioGroup

This component groups radio items for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_173_END
### DropdownMenu.Sub.CloseItem

This component renders a standard item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_174_END
### DropdownMenu.Sub.CloseIndicator

This component renders an indicator for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_175_END
### DropdownMenu.Sub.CloseTriggerItem

This component renders a trigger item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_176_END
### DropdownMenu.Sub.CloseSubTriggerItem

This component renders a submenu trigger item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_177_END
### DropdownMenu.Sub.CloseSubContentItem

This component renders a submenu content item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_178_END
### DropdownMenu.Sub.CloseSubLabelItem

This component renders a label item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_179_END
### DropdownMenu.Sub.CloseSubSeparatorItem

This component renders a separator item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_180_END
### DropdownMenu.Sub.CloseSubShortcutItem

This component renders a shortcut item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_181_END
### DropdownMenu.Sub.CloseSubCheckboxItemIndicator

This component renders the indicator for a checkbox item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_182_END
### DropdownMenu.Sub.CloseSubRadioItemIndicator

This component renders the indicator for a radio item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_183_END
### DropdownMenu.Sub.CloseSubScrollAreaContent

This component renders the content within the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_184_END
### DropdownMenu.Sub.CloseSubScrollAreaViewport

This component renders the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_185_END
### DropdownMenu.Sub.CloseSubScrollAreaScrollbar

This component renders the scrollbar of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_186_END
### DropdownMenu.Sub.CloseSubScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_187_END
### DropdownMenu.Sub.CloseSubScrollAreaCorner

This component renders the corner of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_188_END
### DropdownMenu.Sub.CloseSubScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_189_END
### DropdownMenu.Sub.CloseSubScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_190_END
### DropdownMenu.Sub.CloseSubScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_191_END
### DropdownMenu.Sub.CloseSubScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_192_END
### DropdownMenu.Sub.CloseSubScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_193_END
### DropdownMenu.Sub.CloseSubScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_194_END
### DropdownMenu.Sub.CloseSubScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_195_END
### DropdownMenu.Sub.CloseSubScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_196_END
### DropdownMenu.Sub.CloseSubScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_197_END
### DropdownMenu.Sub.CloseSubScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_198_END
### DropdownMenu.Sub.CloseSubScrollAreaViewportCornerContent

This component renders the content within the corner of the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_199_END
### DropdownMenu.Sub.CloseSubScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_200_END
### DropdownMenu.Sub.CloseSubScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_201_END
### DropdownMenu.Sub.CloseSubScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_202_END
### DropdownMenu.Sub.CloseSubScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_203_END
### DropdownMenu.Sub.CloseSubScrollAreaContentCorner

This component renders the corner within the content of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_204_END
### DropdownMenu.Sub.CloseSubScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_205_END
### DropdownMenu.Sub.CloseSubScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_206_END
### DropdownMenu.Sub.CloseSubScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_207_END
### DropdownMenu.Sub.CloseSubScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_208_END
### DropdownMenu.Sub.CloseSubScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_209_END
### DropdownMenu.Sub.CloseSubScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_210_END
### DropdownMenu.Sub.CloseSubScrollAreaCornerContent

This component renders the content within the corner of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_211_END
### DropdownMenu.Sub.CloseSubScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_212_END
### DropdownMenu.Sub.CloseSubScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_213_END
### DropdownMenu.CloseItem

This component is used to close the dropdown menu when clicked.
GRAVITY_TRANSLATION_BLOCK_214_END
### DropdownMenu.CloseIndicator

This component renders the indicator for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_215_END
### DropdownMenu.CloseTrigger

This component renders the trigger for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_216_END
### DropdownMenu.CloseLabel

This component renders the label for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_217_END
### DropdownMenu.CloseSeparator

This component renders the separator for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_218_END
### DropdownMenu.CloseShortcut

This component renders the shortcut for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_219_END
### DropdownMenu.CloseCheckboxItem

This component renders a checkbox item for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_220_END
### DropdownMenu.CloseRadioItem

This component renders a radio item for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_221_END
### DropdownMenu.CloseScrollArea

This component renders a scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_222_END
### DropdownMenu.ClosePortal

This component renders the closing dropdown menu content in a React Portal.
GRAVITY_TRANSLATION_BLOCK_223_END
### DropdownMenu.CloseRadioGroup

This component groups radio items for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_224_END
### DropdownMenu.CloseItem

This component renders a standard item for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_225_END
### DropdownMenu.CloseIndicator

This component renders an indicator for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_226_END
### DropdownMenu.CloseTriggerItem

This component renders a trigger item for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_227_END
### DropdownMenu.CloseSubTriggerItem

This component renders a submenu trigger item for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_228_END
### DropdownMenu.CloseSubContentItem

This component renders a submenu content item for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_229_END
### DropdownMenu.CloseSubLabelItem

This component renders a label item for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_230_END
### DropdownMenu.CloseSubSeparatorItem

This component renders a separator item for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_231_END
### DropdownMenu.CloseSubShortcutItem

This component renders a shortcut item for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_232_END
### DropdownMenu.CloseSubCheckboxItemIndicator

This component renders the indicator for a checkbox item for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_233_END
### DropdownMenu.CloseSubRadioItemIndicator

This component renders the indicator for a radio item for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_234_END
### DropdownMenu.CloseSubScrollAreaContent

This component renders the content within the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_235_END
### DropdownMenu.CloseSubScrollAreaViewport

This component renders the viewport of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_236_END
### DropdownMenu.CloseSubScrollAreaScrollbar

This component renders the scrollbar of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_237_END
### DropdownMenu.CloseSubScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_238_END
### DropdownMenu.CloseSubScrollAreaCorner

This component renders the corner of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_239_END
### DropdownMenu.CloseSubScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_240_END
### DropdownMenu.CloseSubScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_241_END
### DropdownMenu.CloseSubScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_242_END
### DropdownMenu.CloseSubScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_243_END
### DropdownMenu.CloseSubScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_244_END
### DropdownMenu.CloseSubScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_245_END
### DropdownMenu.CloseSubScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_246_END
### DropdownMenu.CloseSubScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_247_END
### DropdownMenu.CloseSubScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_248_END
### DropdownMenu.CloseSubScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_249_END
### DropdownMenu.CloseSubScrollAreaViewportCornerContent

This component renders the content within the corner of the viewport of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_250_END
### DropdownMenu.CloseSubScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the viewport of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_251_END
### DropdownMenu.CloseSubScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the viewport of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_252_END
### DropdownMenu.CloseSubScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_253_END
### DropdownMenu.CloseSubScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_254_END
### DropdownMenu.CloseSubScrollAreaContentCorner

This component renders the corner within the content of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_255_END
### DropdownMenu.CloseSubScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_256_END
### DropdownMenu.CloseSubScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_257_END
### DropdownMenu.CloseSubScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_258_END
### DropdownMenu.CloseSubScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_259_END
### DropdownMenu.CloseSubScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_260_END
### DropdownMenu.CloseSubScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_261_END
### DropdownMenu.CloseSubScrollAreaCornerContent

This component renders the content within the corner of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_262_END
### DropdownMenu.CloseSubScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_263_END
### DropdownMenu.CloseSubScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area for closing the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_264_END
### DropdownMenu.ItemIndicator

This component renders an indicator for menu items.
GRAVITY_TRANSLATION_BLOCK_265_END
### DropdownMenu.ItemTrigger

This component renders a trigger for menu items.
GRAVITY_TRANSLATION_BLOCK_266_END
### DropdownMenu.ItemLabel

This component renders a label for menu items.
GRAVITY_TRANSLATION_BLOCK_267_END
### DropdownMenu.ItemSeparator

This component renders a separator for menu items.
GRAVITY_TRANSLATION_BLOCK_268_END
### DropdownMenu.ItemShortcut

This component renders a shortcut for menu items.
GRAVITY_TRANSLATION_BLOCK_269_END
### DropdownMenu.ItemCheckboxItem

This component renders a checkbox item within the menu.
GRAVITY_TRANSLATION_BLOCK_270_END
### DropdownMenu.ItemRadioItem

This component renders a radio item within the menu.
GRAVITY_TRANSLATION_BLOCK_271_END
### DropdownMenu.ItemScrollArea

This component renders a scrollable area within the menu.
GRAVITY_TRANSLATION_BLOCK_272_END
### DropdownMenu.ItemPortal

This component renders the menu item content in a React Portal.
GRAVITY_TRANSLATION_BLOCK_273_END
### DropdownMenu.ItemRadioGroup

This component groups radio items within the menu.
GRAVITY_TRANSLATION_BLOCK_274_END
### DropdownMenu.ItemItem

This component renders a standard item within the menu.
GRAVITY_TRANSLATION_BLOCK_275_END
### DropdownMenu.ItemIndicator

This component renders an indicator within the menu.
GRAVITY_TRANSLATION_BLOCK_276_END
### DropdownMenu.ItemTriggerItem

This component renders a trigger item within the menu.
GRAVITY_TRANSLATION_BLOCK_277_END
### DropdownMenu.ItemSubTriggerItem

This component renders a submenu trigger item within the menu.
GRAVITY_TRANSLATION_BLOCK_278_END
### DropdownMenu.ItemSubContentItem

This component renders a submenu content item within the menu.
GRAVITY_TRANSLATION_BLOCK_279_END
### DropdownMenu.ItemSubLabelItem

This component renders a label item within the menu.
GRAVITY_TRANSLATION_BLOCK_280_END
### DropdownMenu.ItemSubSeparatorItem

This component renders a separator item within the menu.
GRAVITY_TRANSLATION_BLOCK_281_END
### DropdownMenu.ItemSubShortcutItem

This component renders a shortcut item within the menu.
GRAVITY_TRANSLATION_BLOCK_282_END
### DropdownMenu.ItemSubCheckboxItemIndicator

This component renders the indicator for a checkbox item within the menu.
GRAVITY_TRANSLATION_BLOCK_283_END
### DropdownMenu.ItemSubRadioItemIndicator

This component renders the indicator for a radio item within the menu.
GRAVITY_TRANSLATION_BLOCK_284_END
### DropdownMenu.ItemSubScrollAreaContent

This component renders the content within the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_285_END
### DropdownMenu.ItemSubScrollAreaViewport

This component renders the viewport of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_286_END
### DropdownMenu.ItemSubScrollAreaScrollbar

This component renders the scrollbar of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_287_END
### DropdownMenu.ItemSubScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_288_END
### DropdownMenu.ItemSubScrollAreaCorner

This component renders the corner of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_289_END
### DropdownMenu.ItemSubScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_290_END
### DropdownMenu.ItemSubScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_291_END
### DropdownMenu.ItemSubScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_292_END
### DropdownMenu.ItemSubScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_293_END
### DropdownMenu.ItemSubScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_294_END
### DropdownMenu.ItemSubScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_295_END
### DropdownMenu.ItemSubScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_296_END
### DropdownMenu.ItemSubScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_297_END
### DropdownMenu.ItemSubScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_298_END
### DropdownMenu.ItemSubScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_299_END
### DropdownMenu.ItemSubScrollAreaViewportCornerContent

This component renders the content within the corner of the viewport of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_300_END
### DropdownMenu.ItemSubScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the viewport of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_301_END
### DropdownMenu.ItemSubScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the viewport of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_302_END
### DropdownMenu.ItemSubScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_303_END
### DropdownMenu.ItemSubScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_304_END
### DropdownMenu.ItemSubScrollAreaContentCorner

This component renders the corner within the content of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_305_END
### DropdownMenu.ItemSubScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_306_END
### DropdownMenu.ItemSubScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_307_END
### DropdownMenu.ItemSubScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_308_END
### DropdownMenu.ItemSubScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_309_END
### DropdownMenu.ItemSubScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_310_END
### DropdownMenu.ItemSubScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_311_END
### DropdownMenu.ItemSubScrollAreaCornerContent

This component renders the content within the corner of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_312_END
### DropdownMenu.ItemSubScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_313_END
### DropdownMenu.ItemSubScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area of the menu.
GRAVITY_TRANSLATION_BLOCK_314_END
### DropdownMenu.TriggerItemIndicator

This component renders an indicator for trigger items.
GRAVITY_TRANSLATION_BLOCK_315_END
### DropdownMenu.TriggerItemTrigger

This component renders a trigger for trigger items.
GRAVITY_TRANSLATION_BLOCK_316_END
### DropdownMenu.TriggerItemLabel

This component renders a label for trigger items.
GRAVITY_TRANSLATION_BLOCK_317_END
### DropdownMenu.TriggerItemSeparator

This component renders a separator for trigger items.
GRAVITY_TRANSLATION_BLOCK_318_END
### DropdownMenu.TriggerItemShortcut

This component renders a shortcut for trigger items.
GRAVITY_TRANSLATION_BLOCK_319_END
### DropdownMenu.TriggerItemCheckboxItem

This component renders a checkbox item within the trigger items.
GRAVITY_TRANSLATION_BLOCK_320_END
### DropdownMenu.TriggerItemRadioItem

This component renders a radio item within the trigger items.
GRAVITY_TRANSLATION_BLOCK_321_END
### DropdownMenu.TriggerItemScrollArea

This component renders a scrollable area within the trigger items.
GRAVITY_TRANSLATION_BLOCK_322_END
### DropdownMenu.TriggerItemPortal

This component renders the trigger item content in a React Portal.
GRAVITY_TRANSLATION_BLOCK_323_END
### DropdownMenu.TriggerItemRadioGroup

This component groups radio items within the trigger items.
GRAVITY_TRANSLATION_BLOCK_324_END
### DropdownMenu.TriggerItemItem

This component renders a standard item within the trigger items.
GRAVITY_TRANSLATION_BLOCK_325_END
### DropdownMenu.TriggerItemIndicator

This component renders an indicator within the trigger items.
GRAVITY_TRANSLATION_BLOCK_326_END
### DropdownMenu.TriggerItemTriggerItem

This component renders a trigger item within the trigger items.
GRAVITY_TRANSLATION_BLOCK_327_END
### DropdownMenu.TriggerItemSubTriggerItem

This component renders a submenu trigger item within the trigger items.
GRAVITY_TRANSLATION_BLOCK_328_END
### DropdownMenu.TriggerItemSubContentItem

This component renders a submenu content item within the trigger items.
GRAVITY_TRANSLATION_BLOCK_329_END
### DropdownMenu.TriggerItemSubLabelItem

This component renders a label item within the trigger items.
GRAVITY_TRANSLATION_BLOCK_330_END
### DropdownMenu.TriggerItemSubSeparatorItem

This component renders a separator item within the trigger items.
GRAVITY_TRANSLATION_BLOCK_331_END
### DropdownMenu.TriggerItemSubShortcutItem

This component renders a shortcut item within the trigger items.
GRAVITY_TRANSLATION_BLOCK_332_END
### DropdownMenu.TriggerItemSubCheckboxItemIndicator

This component renders the indicator for a checkbox item within the trigger items.
GRAVITY_TRANSLATION_BLOCK_333_END
### DropdownMenu.TriggerItemSubRadioItemIndicator

This component renders the indicator for a radio item within the trigger items.
GRAVITY_TRANSLATION_BLOCK_334_END
### DropdownMenu.TriggerItemSubScrollAreaContent

This component renders the content within the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_335_END
### DropdownMenu.TriggerItemSubScrollAreaViewport

This component renders the viewport of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_336_END
### DropdownMenu.TriggerItemSubScrollAreaScrollbar

This component renders the scrollbar of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_337_END
### DropdownMenu.TriggerItemSubScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_338_END
### DropdownMenu.TriggerItemSubScrollAreaCorner

This component renders the corner of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_339_END
### DropdownMenu.TriggerItemSubScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_340_END
### DropdownMenu.TriggerItemSubScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_341_END
### DropdownMenu.TriggerItemSubScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_342_END
### DropdownMenu.TriggerItemSubScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_343_END
### DropdownMenu.TriggerItemSubScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_344_END
### DropdownMenu.TriggerItemSubScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_345_END
### DropdownMenu.TriggerItemSubScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_346_END
### DropdownMenu.TriggerItemSubScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_347_END
### DropdownMenu.TriggerItemSubScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_348_END
### DropdownMenu.TriggerItemSubScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_349_END
### DropdownMenu.TriggerItemSubScrollAreaViewportCornerContent

This component renders the content within the corner of the viewport of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_350_END
### DropdownMenu.TriggerItemSubScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the viewport of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_351_END
### DropdownMenu.TriggerItemSubScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the viewport of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_352_END
### DropdownMenu.TriggerItemSubScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_353_END
### DropdownMenu.TriggerItemSubScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_354_END
### DropdownMenu.TriggerItemSubScrollAreaContentCorner

This component renders the corner within the content of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_355_END
### DropdownMenu.TriggerItemSubScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_356_END
### DropdownMenu.TriggerItemSubScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_357_END
### DropdownMenu.TriggerItemSubScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_358_END
### DropdownMenu.TriggerItemSubScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_359_END
### DropdownMenu.TriggerItemSubScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_360_END
### DropdownMenu.TriggerItemSubScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_361_END
### DropdownMenu.TriggerItemSubScrollAreaCornerContent

This component renders the content within the corner of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_362_END
### DropdownMenu.TriggerItemSubScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_363_END
### DropdownMenu.TriggerItemSubScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area of the trigger items.
GRAVITY_TRANSLATION_BLOCK_364_END
### DropdownMenu.SubTriggerItemIndicator

This component renders an indicator for submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_365_END
### DropdownMenu.SubTriggerItemTrigger

This component renders a trigger for submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_366_END
### DropdownMenu.SubTriggerItemLabel

This component renders a label for submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_367_END
### DropdownMenu.SubTriggerItemSeparator

This component renders a separator for submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_368_END
### DropdownMenu.SubTriggerItemShortcut

This component renders a shortcut for submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_369_END
### DropdownMenu.SubTriggerItemCheckboxItem

This component renders a checkbox item within the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_370_END
### DropdownMenu.SubTriggerItemRadioItem

This component renders a radio item within the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_371_END
### DropdownMenu.SubTriggerItemScrollArea

This component renders a scrollable area within the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_372_END
### DropdownMenu.SubTriggerItemPortal

This component renders the submenu trigger item content in a React Portal.
GRAVITY_TRANSLATION_BLOCK_373_END
### DropdownMenu.SubTriggerItemRadioGroup

This component groups radio items within the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_374_END
### DropdownMenu.SubTriggerItemItem

This component renders a standard item within the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_375_END
### DropdownMenu.SubTriggerItemIndicator

This component renders an indicator within the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_376_END
### DropdownMenu.SubTriggerItemTriggerItem

This component renders a trigger item within the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_377_END
### DropdownMenu.SubTriggerItemSubTriggerItem

This component renders a submenu trigger item within the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_378_END
### DropdownMenu.SubTriggerItemSubContentItem

This component renders a submenu content item within the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_379_END
### DropdownMenu.SubTriggerItemSubLabelItem

This component renders a label item within the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_380_END
### DropdownMenu.SubTriggerItemSubSeparatorItem

This component renders a separator item within the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_381_END
### DropdownMenu.SubTriggerItemSubShortcutItem

This component renders a shortcut item within the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_382_END
### DropdownMenu.SubTriggerItemSubCheckboxItemIndicator

This component renders the indicator for a checkbox item within the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_383_END
### DropdownMenu.SubTriggerItemSubRadioItemIndicator

This component renders the indicator for a radio item within the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_384_END
### DropdownMenu.SubTriggerItemSubScrollAreaContent

This component renders the content within the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_385_END
### DropdownMenu.SubTriggerItemSubScrollAreaViewport

This component renders the viewport of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_386_END
### DropdownMenu.SubTriggerItemSubScrollAreaScrollbar

This component renders the scrollbar of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_387_END
### DropdownMenu.SubTriggerItemSubScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_388_END
### DropdownMenu.SubTriggerItemSubScrollAreaCorner

This component renders the corner of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_389_END
### DropdownMenu.SubTriggerItemSubScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_390_END
### DropdownMenu.SubTriggerItemSubScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_391_END
### DropdownMenu.SubTriggerItemSubScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_392_END
### DropdownMenu.SubTriggerItemSubScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_393_END
### DropdownMenu.SubTriggerItemSubScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_394_END
### DropdownMenu.SubTriggerItemSubScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_395_END
### DropdownMenu.SubTriggerItemSubScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_396_END
### DropdownMenu.SubTriggerItemSubScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_397_END
### DropdownMenu.SubTriggerItemSubScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_398_END
### DropdownMenu.SubTriggerItemSubScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_399_END
### DropdownMenu.SubTriggerItemSubScrollAreaViewportCornerContent

This component renders the content within the corner of the viewport of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_400_END
### DropdownMenu.SubTriggerItemSubScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the viewport of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_401_END
### DropdownMenu.SubTriggerItemSubScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the viewport of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_402_END
### DropdownMenu.SubTriggerItemSubScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_403_END
### DropdownMenu.SubTriggerItemSubScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_404_END
### DropdownMenu.SubTriggerItemSubScrollAreaContentCorner

This component renders the corner within the content of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_405_END
### DropdownMenu.SubTriggerItemSubScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_406_END
### DropdownMenu.SubTriggerItemSubScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_407_END
### DropdownMenu.SubTriggerItemSubScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_408_END
### DropdownMenu.SubTriggerItemSubScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_409_END
### DropdownMenu.SubTriggerItemSubScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_410_END
### DropdownMenu.SubTriggerItemSubScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_411_END
### DropdownMenu.SubTriggerItemSubScrollAreaCornerContent

This component renders the content within the corner of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_412_END
### DropdownMenu.SubTriggerItemSubScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_413_END
### DropdownMenu.SubTriggerItemSubScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area of the submenu trigger items.
GRAVITY_TRANSLATION_BLOCK_414_END
### DropdownMenu.SubContentItemIndicator

This component renders an indicator for submenu content items.
GRAVITY_TRANSLATION_BLOCK_415_END
### DropdownMenu.SubContentItemTrigger

This component renders a trigger for submenu content items.
GRAVITY_TRANSLATION_BLOCK_416_END
### DropdownMenu.SubContentItemLabel

This component renders a label for submenu content items.
GRAVITY_TRANSLATION_BLOCK_417_END
### DropdownMenu.SubContentItemSeparator

This component renders a separator for submenu content items.
GRAVITY_TRANSLATION_BLOCK_418_END
### DropdownMenu.SubContentItemShortcut

This component renders a shortcut for submenu content items.
GRAVITY_TRANSLATION_BLOCK_419_END
### DropdownMenu.SubContentItemCheckboxItem

This component renders a checkbox item within the submenu content items.
GRAVITY_TRANSLATION_BLOCK_420_END
### DropdownMenu.SubContentItemRadioItem

This component renders a radio item within the submenu content items.
GRAVITY_TRANSLATION_BLOCK_421_END
### DropdownMenu.SubContentItemScrollArea

This component renders a scrollable area within the submenu content items.
GRAVITY_TRANSLATION_BLOCK_422_END
### DropdownMenu.SubContentItemPortal

This component renders the submenu content item content in a React Portal.
GRAVITY_TRANSLATION_BLOCK_423_END
### DropdownMenu.SubContentItemRadioGroup

This component groups radio items within the submenu content items.
GRAVITY_TRANSLATION_BLOCK_424_END
### DropdownMenu.SubContentItemItem

This component renders a standard item within the submenu content items.
GRAVITY_TRANSLATION_BLOCK_425_END
### DropdownMenu.SubContentItemIndicator

This component renders an indicator within the submenu content items.
GRAVITY_TRANSLATION_BLOCK_426_END
### DropdownMenu.SubContentItemTriggerItem

This component renders a trigger item within the submenu content items.
GRAVITY_TRANSLATION_BLOCK_427_END
### DropdownMenu.SubContentItemSubTriggerItem

This component renders a submenu trigger item within the submenu content items.
GRAVITY_TRANSLATION_BLOCK_428_END
### DropdownMenu.SubContentItemSubContentItem

This component renders a submenu content item within the submenu content items.
GRAVITY_TRANSLATION_BLOCK_429_END
### DropdownMenu.SubContentItemSubLabelItem

This component renders a label item within the submenu content items.
GRAVITY_TRANSLATION_BLOCK_430_END
### DropdownMenu.SubContentItemSubSeparatorItem

This component renders a separator item within the submenu content items.
GRAVITY_TRANSLATION_BLOCK_431_END
### DropdownMenu.SubContentItemSubShortcutItem

This component renders a shortcut item within the submenu content items.
GRAVITY_TRANSLATION_BLOCK_432_END
### DropdownMenu.SubContentItemSubCheckboxItemIndicator

This component renders the indicator for a checkbox item within the submenu content items.
GRAVITY_TRANSLATION_BLOCK_433_END
### DropdownMenu.SubContentItemSubRadioItemIndicator

This component renders the indicator for a radio item within the submenu content items.
GRAVITY_TRANSLATION_BLOCK_434_END
### DropdownMenu.SubContentItemSubScrollAreaContent

This component renders the content within the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_435_END
### DropdownMenu.SubContentItemSubScrollAreaViewport

This component renders the viewport of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_436_END
### DropdownMenu.SubContentItemSubScrollAreaScrollbar

This component renders the scrollbar of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_437_END
### DropdownMenu.SubContentItemSubScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_438_END
### DropdownMenu.SubContentItemSubScrollAreaCorner

This component renders the corner of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_439_END
### DropdownMenu.SubContentItemSubScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_440_END
### DropdownMenu.SubContentItemSubScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_441_END
### DropdownMenu.SubContentItemSubScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_442_END
### DropdownMenu.SubContentItemSubScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_443_END
### DropdownMenu.SubContentItemSubScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_444_END
### DropdownMenu.SubContentItemSubScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_445_END
### DropdownMenu.SubContentItemSubScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_446_END
### DropdownMenu.SubContentItemSubScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_447_END
### DropdownMenu.SubContentItemSubScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_448_END
### DropdownMenu.SubContentItemSubScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_449_END
### DropdownMenu.SubContentItemSubScrollAreaViewportCornerContent

This component renders the content within the corner of the viewport of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_450_END
### DropdownMenu.SubContentItemSubScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the viewport of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_451_END
### DropdownMenu.SubContentItemSubScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the viewport of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_452_END
### DropdownMenu.SubContentItemSubScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_453_END
### DropdownMenu.SubContentItemSubScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_454_END
### DropdownMenu.SubContentItemSubScrollAreaContentCorner

This component renders the corner within the content of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_455_END
### DropdownMenu.SubContentItemSubScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_456_END
### DropdownMenu.SubContentItemSubScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_457_END
### DropdownMenu.SubContentItemSubScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_458_END
### DropdownMenu.SubContentItemSubScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_459_END
### DropdownMenu.SubContentItemSubScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_460_END
### DropdownMenu.SubContentItemSubScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_461_END
### DropdownMenu.SubContentItemSubScrollAreaCornerContent

This component renders the content within the corner of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_462_END
### DropdownMenu.SubContentItemSubScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_463_END
### DropdownMenu.SubContentItemSubScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area of the submenu content items.
GRAVITY_TRANSLATION_BLOCK_464_END
### DropdownMenu.SubLabelItemIndicator

This component renders an indicator for submenu label items.
GRAVITY_TRANSLATION_BLOCK_465_END
### DropdownMenu.SubLabelItemTrigger

This component renders a trigger for submenu label items.
GRAVITY_TRANSLATION_BLOCK_466_END
### DropdownMenu.SubLabelItemLabel

This component renders a label for submenu label items.
GRAVITY_TRANSLATION_BLOCK_467_END
### DropdownMenu.SubLabelItemSeparator

This component renders a separator for submenu label items.
GRAVITY_TRANSLATION_BLOCK_468_END
### DropdownMenu.SubLabelItemShortcut

This component renders a shortcut for submenu label items.
GRAVITY_TRANSLATION_BLOCK_469_END
### DropdownMenu.SubLabelItemCheckboxItem

This component renders a checkbox item within the submenu label items.
GRAVITY_TRANSLATION_BLOCK_470_END
### DropdownMenu.SubLabelItemRadioItem

This component renders a radio item within the submenu label items.
GRAVITY_TRANSLATION_BLOCK_471_END
### DropdownMenu.SubLabelItemScrollArea

This component renders a scrollable area within the submenu label items.
GRAVITY_TRANSLATION_BLOCK_472_END
### DropdownMenu.SubLabelItemPortal

This component renders the submenu label item content in a React Portal.
GRAVITY_TRANSLATION_BLOCK_473_END
### DropdownMenu.SubLabelItemRadioGroup

This component groups radio items within the submenu label items.
GRAVITY_TRANSLATION_BLOCK_474_END
### DropdownMenu.SubLabelItemItem

This component renders a standard item within the submenu label items.
GRAVITY_TRANSLATION_BLOCK_475_END
### DropdownMenu.SubLabelItemIndicator

This component renders an indicator within the submenu label items.
GRAVITY_TRANSLATION_BLOCK_476_END
### DropdownMenu.SubLabelItemTriggerItem

This component renders a trigger item within the submenu label items.
GRAVITY_TRANSLATION_BLOCK_477_END
### DropdownMenu.SubLabelItemSubTriggerItem

This component renders a submenu trigger item within the submenu label items.
GRAVITY_TRANSLATION_BLOCK_478_END
### DropdownMenu.SubLabelItemSubContentItem

This component renders a submenu content item within the submenu label items.
GRAVITY_TRANSLATION_BLOCK_479_END
### DropdownMenu.SubLabelItemSubLabelItem

This component renders a label item within the submenu label items.
GRAVITY_TRANSLATION_BLOCK_480_END
### DropdownMenu.SubLabelItemSubSeparatorItem

This component renders a separator item within the submenu label items.
GRAVITY_TRANSLATION_BLOCK_481_END
### DropdownMenu.SubLabelItemSubShortcutItem

This component renders a shortcut item within the submenu label items.
GRAVITY_TRANSLATION_BLOCK_482_END
### DropdownMenu.SubLabelItemSubCheckboxItemIndicator

This component renders the indicator for a checkbox item within the submenu label items.
GRAVITY_TRANSLATION_BLOCK_483_END
### DropdownMenu.SubLabelItemSubRadioItemIndicator

This component renders the indicator for a radio item within the submenu label items.
GRAVITY_TRANSLATION_BLOCK_484_END
### DropdownMenu.SubLabelItemSubScrollAreaContent

This component renders the content within the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_485_END
### DropdownMenu.SubLabelItemSubScrollAreaViewport

This component renders the viewport of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_486_END
### DropdownMenu.SubLabelItemSubScrollAreaScrollbar

This component renders the scrollbar of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_487_END
### DropdownMenu.SubLabelItemSubScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_488_END
### DropdownMenu.SubLabelItemSubScrollAreaCorner

This component renders the corner of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_489_END
### DropdownMenu.SubLabelItemSubScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_490_END
### DropdownMenu.SubLabelItemSubScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_491_END
### DropdownMenu.SubLabelItemSubScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_492_END
### DropdownMenu.SubLabelItemSubScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_493_END
### DropdownMenu.SubLabelItemSubScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_494_END
### DropdownMenu.SubLabelItemSubScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_495_END
### DropdownMenu.SubLabelItemSubScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_496_END
### DropdownMenu.SubLabelItemSubScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_497_END
### DropdownMenu.SubLabelItemSubScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_498_END
### DropdownMenu.SubLabelItemSubScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_499_END
### DropdownMenu.SubLabelItemSubScrollAreaViewportCornerContent

This component renders the content within the corner of the viewport of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_500_END
### DropdownMenu.SubLabelItemSubScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the viewport of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_501_END
### DropdownMenu.SubLabelItemSubScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the viewport of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_502_END
### DropdownMenu.SubLabelItemSubScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_503_END
### DropdownMenu.SubLabelItemSubScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_504_END
### DropdownMenu.SubLabelItemSubScrollAreaContentCorner

This component renders the corner within the content of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_505_END
### DropdownMenu.SubLabelItemSubScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_506_END
### DropdownMenu.SubLabelItemSubScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_507_END
### DropdownMenu.SubLabelItemSubScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_508_END
### DropdownMenu.SubLabelItemSubScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_509_END
### DropdownMenu.SubLabelItemSubScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_510_END
### DropdownMenu.SubLabelItemSubScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_511_END
### DropdownMenu.SubLabelItemSubScrollAreaCornerContent

This component renders the content within the corner of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_512_END
### DropdownMenu.SubLabelItemSubScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_513_END
### DropdownMenu.SubLabelItemSubScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area of the submenu label items.
GRAVITY_TRANSLATION_BLOCK_514_END
### DropdownMenu.SubSeparatorItemIndicator

This component renders an indicator for submenu separator items.
GRAVITY_TRANSLATION_BLOCK_515_END
### DropdownMenu.SubSeparatorItemTrigger

This component renders a trigger for submenu separator items.
GRAVITY_TRANSLATION_BLOCK_516_END
### DropdownMenu.SubSeparatorItemLabel

This component renders a label for submenu separator items.
GRAVITY_TRANSLATION_BLOCK_517_END
### DropdownMenu.SubSeparatorItemSeparator

This component renders a separator for submenu separator items.
GRAVITY_TRANSLATION_BLOCK_518_END
### DropdownMenu.SubSeparatorItemShortcut

This component renders a shortcut for submenu separator items.
GRAVITY_TRANSLATION_BLOCK_519_END
### DropdownMenu.SubSeparatorItemCheckboxItem

This component renders a checkbox item within the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_520_END
### DropdownMenu.SubSeparatorItemRadioItem

This component renders a radio item within the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_521_END
### DropdownMenu.SubSeparatorItemScrollArea

This component renders a scrollable area within the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_522_END
### DropdownMenu.SubSeparatorItemPortal

This component renders the submenu separator item content in a React Portal.
GRAVITY_TRANSLATION_BLOCK_523_END
### DropdownMenu.SubSeparatorItemRadioGroup

This component groups radio items within the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_524_END
### DropdownMenu.SubSeparatorItemItem

This component renders a standard item within the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_525_END
### DropdownMenu.SubSeparatorItemIndicator

This component renders an indicator within the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_526_END
### DropdownMenu.SubSeparatorItemTriggerItem

This component renders a trigger item within the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_527_END
### DropdownMenu.SubSeparatorItemSubTriggerItem

This component renders a submenu trigger item within the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_528_END
### DropdownMenu.SubSeparatorItemSubContentItem

This component renders a submenu content item within the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_529_END
### DropdownMenu.SubSeparatorItemSubLabelItem

This component renders a label item within the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_530_END
### DropdownMenu.SubSeparatorItemSubSeparatorItem

This component renders a separator item within the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_531_END
### DropdownMenu.SubSeparatorItemSubShortcutItem

This component renders a shortcut item within the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_532_END
### DropdownMenu.SubSeparatorItemSubCheckboxItemIndicator

This component renders the indicator for a checkbox item within the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_533_END
### DropdownMenu.SubSeparatorItemSubRadioItemIndicator

This component renders the indicator for a radio item within the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_534_END
### DropdownMenu.SubSeparatorItemSubScrollAreaContent

This component renders the content within the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_535_END
### DropdownMenu.SubSeparatorItemSubScrollAreaViewport

This component renders the viewport of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_536_END
### DropdownMenu.SubSeparatorItemSubScrollAreaScrollbar

This component renders the scrollbar of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_537_END
### DropdownMenu.SubSeparatorItemSubScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_538_END
### DropdownMenu.SubSeparatorItemSubScrollAreaCorner

This component renders the corner of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_539_END
### DropdownMenu.SubSeparatorItemSubScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_540_END
### DropdownMenu.SubSeparatorItemSubScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_541_END
### DropdownMenu.SubSeparatorItemSubScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_542_END
### DropdownMenu.SubSeparatorItemSubScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_543_END
### DropdownMenu.SubSeparatorItemSubScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_544_END
### DropdownMenu.SubSeparatorItemSubScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_545_END
### DropdownMenu.SubSeparatorItemSubScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_546_END
### DropdownMenu.SubSeparatorItemSubScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_547_END
### DropdownMenu.SubSeparatorItemSubScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_548_END
### DropdownMenu.SubSeparatorItemSubScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_549_END
### DropdownMenu.SubSeparatorItemSubScrollAreaViewportCornerContent

This component renders the content within the corner of the viewport of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_550_END
### DropdownMenu.SubSeparatorItemSubScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the viewport of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_551_END
### DropdownMenu.SubSeparatorItemSubScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the viewport of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_552_END
### DropdownMenu.SubSeparatorItemSubScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_553_END
### DropdownMenu.SubSeparatorItemSubScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_554_END
### DropdownMenu.SubSeparatorItemSubScrollAreaContentCorner

This component renders the corner within the content of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_555_END
### DropdownMenu.SubSeparatorItemSubScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_556_END
### DropdownMenu.SubSeparatorItemSubScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_557_END
### DropdownMenu.SubSeparatorItemSubScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_558_END
### DropdownMenu.SubSeparatorItemSubScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_559_END
### DropdownMenu.SubSeparatorItemSubScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_560_END
### DropdownMenu.SubSeparatorItemSubScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_561_END
### DropdownMenu.SubSeparatorItemSubScrollAreaCornerContent

This component renders the content within the corner of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_562_END
### DropdownMenu.SubSeparatorItemSubScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_563_END
### DropdownMenu.SubSeparatorItemSubScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area of the submenu separator items.
GRAVITY_TRANSLATION_BLOCK_564_END
### DropdownMenu.SubShortcutItemIndicator

This component renders an indicator for submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_565_END
### DropdownMenu.SubShortcutItemTrigger

This component renders a trigger for submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_566_END
### DropdownMenu.SubShortcutItemLabel

This component renders a label for submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_567_END
### DropdownMenu.SubShortcutItemSeparator

This component renders a separator for submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_568_END
### DropdownMenu.SubShortcutItemShortcut

This component renders a shortcut for submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_569_END
### DropdownMenu.SubShortcutItemCheckboxItem

This component renders a checkbox item within the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_570_END
### DropdownMenu.SubShortcutItemRadioItem

This component renders a radio item within the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_571_END
### DropdownMenu.SubShortcutItemScrollArea

This component renders a scrollable area within the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_572_END
### DropdownMenu.SubShortcutItemPortal

This component renders the submenu shortcut item content in a React Portal.
GRAVITY_TRANSLATION_BLOCK_573_END
### DropdownMenu.SubShortcutItemRadioGroup

This component groups radio items within the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_574_END
### DropdownMenu.SubShortcutItemItem

This component renders a standard item within the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_575_END
### DropdownMenu.SubShortcutItemIndicator

This component renders an indicator within the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_576_END
### DropdownMenu.SubShortcutItemTriggerItem

This component renders a trigger item within the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_577_END
### DropdownMenu.SubShortcutItemSubTriggerItem

This component renders a submenu trigger item within the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_578_END
### DropdownMenu.SubShortcutItemSubContentItem

This component renders a submenu content item within the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_579_END
### DropdownMenu.SubShortcutItemSubLabelItem

This component renders a label item within the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_580_END
### DropdownMenu.SubShortcutItemSubSeparatorItem

This component renders a separator item within the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_581_END
### DropdownMenu.SubShortcutItemSubShortcutItem

This component renders a shortcut item within the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_582_END
### DropdownMenu.SubShortcutItemSubCheckboxItemIndicator

This component renders the indicator for a checkbox item within the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_583_END
### DropdownMenu.SubShortcutItemSubRadioItemIndicator

This component renders the indicator for a radio item within the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_584_END
### DropdownMenu.SubShortcutItemSubScrollAreaContent

This component renders the content within the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_585_END
### DropdownMenu.SubShortcutItemSubScrollAreaViewport

This component renders the viewport of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_586_END
### DropdownMenu.SubShortcutItemSubScrollAreaScrollbar

This component renders the scrollbar of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_587_END
### DropdownMenu.SubShortcutItemSubScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_588_END
### DropdownMenu.SubShortcutItemSubScrollAreaCorner

This component renders the corner of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_589_END
### DropdownMenu.SubShortcutItemSubScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_590_END
### DropdownMenu.SubShortcutItemSubScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_591_END
### DropdownMenu.SubShortcutItemSubScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_592_END
### DropdownMenu.SubShortcutItemSubScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_593_END
### DropdownMenu.SubShortcutItemSubScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_594_END
### DropdownMenu.SubShortcutItemSubScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_595_END
### DropdownMenu.SubShortcutItemSubScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_596_END
### DropdownMenu.SubShortcutItemSubScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_597_END
### DropdownMenu.SubShortcutItemSubScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_598_END
### DropdownMenu.SubShortcutItemSubScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_599_END
### DropdownMenu.SubShortcutItemSubScrollAreaViewportCornerContent

This component renders the content within the corner of the viewport of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_600_END
### DropdownMenu.SubShortcutItemSubScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the viewport of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_601_END
### DropdownMenu.SubShortcutItemSubScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the viewport of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_602_END
### DropdownMenu.SubShortcutItemSubScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_603_END
### DropdownMenu.SubShortcutItemSubScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_604_END
### DropdownMenu.SubShortcutItemSubScrollAreaContentCorner

This component renders the corner within the content of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_605_END
### DropdownMenu.SubShortcutItemSubScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_606_END
### DropdownMenu.SubShortcutItemSubScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_607_END
### DropdownMenu.SubShortcutItemSubScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_608_END
### DropdownMenu.SubShortcutItemSubScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_609_END
### DropdownMenu.SubShortcutItemSubScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_610_END
### DropdownMenu.SubShortcutItemSubScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_611_END
### DropdownMenu.SubShortcutItemSubScrollAreaCornerContent

This component renders the content within the corner of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_612_END
### DropdownMenu.SubShortcutItemSubScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_613_END
### DropdownMenu.SubShortcutItemSubScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area of the submenu shortcut items.
GRAVITY_TRANSLATION_BLOCK_614_END
### DropdownMenu.SubCheckboxItemIndicatorIndicator

This component renders an indicator for the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_615_END
### DropdownMenu.SubCheckboxItemIndicatorTrigger

This component renders a trigger for the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_616_END
### DropdownMenu.SubCheckboxItemIndicatorLabel

This component renders a label for the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_617_END
### DropdownMenu.SubCheckboxItemIndicatorSeparator

This component renders a separator for the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_618_END
### DropdownMenu.SubCheckboxItemIndicatorShortcut

This component renders a shortcut for the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_619_END
### DropdownMenu.SubCheckboxItemIndicatorCheckboxItem

This component renders a checkbox item within the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_620_END
### DropdownMenu.SubCheckboxItemIndicatorRadioItem

This component renders a radio item within the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_621_END
### DropdownMenu.SubCheckboxItemIndicatorScrollArea

This component renders a scrollable area within the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_622_END
### DropdownMenu.SubCheckboxItemIndicatorPortal

This component renders the indicator of a submenu checkbox item content in a React Portal.
GRAVITY_TRANSLATION_BLOCK_623_END
### DropdownMenu.SubCheckboxItemIndicatorRadioGroup

This component groups radio items within the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_624_END
### DropdownMenu.SubCheckboxItemIndicatorItem

This component renders a standard item within the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_625_END
### DropdownMenu.SubCheckboxItemIndicatorIndicator

This component renders an indicator within the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_626_END
### DropdownMenu.SubCheckboxItemIndicatorTriggerItem

This component renders a trigger item within the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_627_END
### DropdownMenu.SubCheckboxItemIndicatorSubTriggerItem

This component renders a submenu trigger item within the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_628_END
### DropdownMenu.SubCheckboxItemIndicatorSubContentItem

This component renders a submenu content item within the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_629_END
### DropdownMenu.SubCheckboxItemIndicatorSubLabelItem

This component renders a label item within the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_630_END
### DropdownMenu.SubCheckboxItemIndicatorSubSeparatorItem

This component renders a separator item within the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_631_END
### DropdownMenu.SubCheckboxItemIndicatorSubShortcutItem

This component renders a shortcut item within the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_632_END
### DropdownMenu.SubCheckboxItemIndicatorSubCheckboxItemIndicator

This component renders the indicator for a checkbox item within the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_633_END
### DropdownMenu.SubCheckboxItemIndicatorSubRadioItemIndicator

This component renders the indicator for a radio item within the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_634_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaContent

This component renders the content within the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_635_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaViewport

This component renders the viewport of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_636_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaScrollbar

This component renders the scrollbar of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_637_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_638_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaCorner

This component renders the corner of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_639_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_640_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_641_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_642_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_643_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_644_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_645_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_646_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_647_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_648_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_649_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaViewportCornerContent

This component renders the content within the corner of the viewport of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_650_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the viewport of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_651_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the viewport of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_652_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_653_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_654_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaContentCorner

This component renders the corner within the content of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_655_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_656_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_657_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_658_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_659_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_660_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_661_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaCornerContent

This component renders the content within the corner of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_662_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_663_END
### DropdownMenu.SubCheckboxItemIndicatorSubScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area of the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_664_END
### DropdownMenu.SubRadioItemIndicatorIndicator

This component renders an indicator for the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_665_END
### DropdownMenu.SubRadioItemIndicatorTrigger

This component renders a trigger for the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_666_END
### DropdownMenu.SubRadioItemIndicatorLabel

This component renders a label for the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_667_END
### DropdownMenu.SubRadioItemIndicatorSeparator

This component renders a separator for the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_668_END
### DropdownMenu.SubRadioItemIndicatorShortcut

This component renders a shortcut for the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_669_END
### DropdownMenu.SubRadioItemIndicatorCheckboxItem

This component renders a checkbox item within the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_670_END
### DropdownMenu.SubRadioItemIndicatorRadioItem

This component renders a radio item within the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_671_END
### DropdownMenu.SubRadioItemIndicatorScrollArea

This component renders a scrollable area within the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_672_END
### DropdownMenu.SubRadioItemIndicatorPortal

This component renders the indicator of a submenu radio item content in a React Portal.
GRAVITY_TRANSLATION_BLOCK_673_END
### DropdownMenu.SubRadioItemIndicatorRadioGroup

This component groups radio items within the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_674_END
### DropdownMenu.SubRadioItemIndicatorItem

This component renders a standard item within the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_675_END
### DropdownMenu.SubRadioItemIndicatorIndicator

This component renders an indicator within the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_676_END
### DropdownMenu.SubRadioItemIndicatorTriggerItem

This component renders a trigger item within the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_677_END
### DropdownMenu.SubRadioItemIndicatorSubTriggerItem

This component renders a submenu trigger item within the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_678_END
### DropdownMenu.SubRadioItemIndicatorSubContentItem

This component renders a submenu content item within the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_679_END
### DropdownMenu.SubRadioItemIndicatorSubLabelItem

This component renders a label item within the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_680_END
### DropdownMenu.SubRadioItemIndicatorSubSeparatorItem

This component renders a separator item within the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_681_END
### DropdownMenu.SubRadioItemIndicatorSubShortcutItem

This component renders a shortcut item within the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_682_END
### DropdownMenu.SubRadioItemIndicatorSubCheckboxItemIndicator

This component renders the indicator for a checkbox item within the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_683_END
### DropdownMenu.SubRadioItemIndicatorSubRadioItemIndicator

This component renders the indicator for a radio item within the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_684_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaContent

This component renders the content within the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_685_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaViewport

This component renders the viewport of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_686_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaScrollbar

This component renders the scrollbar of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_687_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_688_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaCorner

This component renders the corner of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_689_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_690_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_691_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_692_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_693_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_694_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_695_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_696_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_697_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_698_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_699_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaViewportCornerContent

This component renders the content within the corner of the viewport of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_700_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the viewport of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_701_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the viewport of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_702_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_703_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_704_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaContentCorner

This component renders the corner within the content of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_705_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_706_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_707_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_708_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_709_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_710_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_711_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaCornerContent

This component renders the content within the corner of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_712_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_713_END
### DropdownMenu.SubRadioItemIndicatorSubScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area of the indicator of a submenu radio item.
GRAVITY_TRANSLATION_BLOCK_714_END
### DropdownMenu.SubScrollAreaContentIndicator

This component renders an indicator for the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_715_END
### DropdownMenu.SubScrollAreaContentTrigger

This component renders a trigger for the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_716_END
### DropdownMenu.SubScrollAreaContentLabel

This component renders a label for the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_717_END
### DropdownMenu.SubScrollAreaContentSeparator

This component renders a separator for the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_718_END
### DropdownMenu.SubScrollAreaContentShortcut

This component renders a shortcut for the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_719_END
### DropdownMenu.SubScrollAreaContentCheckboxItem

This component renders a checkbox item within the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_720_END
### DropdownMenu.SubScrollAreaContentRadioItem

This component renders a radio item within the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_721_END
### DropdownMenu.SubScrollAreaContentScrollArea

This component renders a scrollable area within the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_722_END
### DropdownMenu.SubScrollAreaContentPortal

This component renders the content of a submenu scrollable area in a React Portal.
GRAVITY_TRANSLATION_BLOCK_723_END
### DropdownMenu.SubScrollAreaContentRadioGroup

This component groups radio items within the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_724_END
### DropdownMenu.SubScrollAreaContentItem

This component renders a standard item within the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_725_END
### DropdownMenu.SubScrollAreaContentIndicator

This component renders an indicator within the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_726_END
### DropdownMenu.SubScrollAreaContentTriggerItem

This component renders a trigger item within the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_727_END
### DropdownMenu.SubScrollAreaContentSubTriggerItem

This component renders a submenu trigger item within the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_728_END
### DropdownMenu.SubScrollAreaContentSubContentItem

This component renders a submenu content item within the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_729_END
### DropdownMenu.SubScrollAreaContentSubLabelItem

This component renders a label item within the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_730_END
### DropdownMenu.SubScrollAreaContentSubSeparatorItem

This component renders a separator item within the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_731_END
### DropdownMenu.SubScrollAreaContentSubShortcutItem

This component renders a shortcut item within the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_732_END
### DropdownMenu.SubScrollAreaContentSubCheckboxItemIndicator

This component renders the indicator for a checkbox item within the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_733_END
### DropdownMenu.SubScrollAreaContentSubRadioItemIndicator

This component renders the indicator for a radio item within the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_734_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaContent

This component renders the content within the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_735_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaViewport

This component renders the viewport of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_736_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaScrollbar

This component renders the scrollbar of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_737_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_738_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaCorner

This component renders the corner of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_739_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_740_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_741_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_742_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_743_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_744_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_745_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_746_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_747_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_748_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_749_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaViewportCornerContent

This component renders the content within the corner of the viewport of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_750_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the viewport of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_751_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the viewport of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_752_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_753_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_754_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaContentCorner

This component renders the corner within the content of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_755_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_756_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_757_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_758_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_759_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_760_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_761_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaCornerContent

This component renders the content within the corner of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_762_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_763_END
### DropdownMenu.SubScrollAreaContentSubScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area of the content of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_764_END
### DropdownMenu.SubScrollAreaViewportIndicator

This component renders an indicator for the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_765_END
### DropdownMenu.SubScrollAreaViewportTrigger

This component renders a trigger for the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_766_END
### DropdownMenu.SubScrollAreaViewportLabel

This component renders a label for the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_767_END
### DropdownMenu.SubScrollAreaViewportSeparator

This component renders a separator for the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_768_END
### DropdownMenu.SubScrollAreaViewportShortcut

This component renders a shortcut for the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_769_END
### DropdownMenu.SubScrollAreaViewportCheckboxItem

This component renders a checkbox item within the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_770_END
### DropdownMenu.SubScrollAreaViewportRadioItem

This component renders a radio item within the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_771_END
### DropdownMenu.SubScrollAreaViewportScrollArea

This component renders a scrollable area within the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_772_END
### DropdownMenu.SubScrollAreaViewportPortal

This component renders the viewport of a submenu scrollable area in a React Portal.
GRAVITY_TRANSLATION_BLOCK_773_END
### DropdownMenu.SubScrollAreaViewportRadioGroup

This component groups radio items within the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_774_END
### DropdownMenu.SubScrollAreaViewportItem

This component renders a standard item within the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_775_END
### DropdownMenu.SubScrollAreaViewportIndicator

This component renders an indicator within the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_776_END
### DropdownMenu.SubScrollAreaViewportTriggerItem

This component renders a trigger item within the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_777_END
### DropdownMenu.SubScrollAreaViewportSubTriggerItem

This component renders a submenu trigger item within the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_778_END
### DropdownMenu.SubScrollAreaViewportSubContentItem

This component renders a submenu content item within the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_779_END
### DropdownMenu.SubScrollAreaViewportSubLabelItem

This component renders a label item within the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_780_END
### DropdownMenu.SubScrollAreaViewportSubSeparatorItem

This component renders a separator item within the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_781_END
### DropdownMenu.SubScrollAreaViewportSubShortcutItem

This component renders a shortcut item within the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_782_END
### DropdownMenu.SubScrollAreaViewportSubCheckboxItemIndicator

This component renders the indicator for a checkbox item within the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_783_END
### DropdownMenu.SubScrollAreaViewportSubRadioItemIndicator

This component renders the indicator for a radio item within the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_784_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaContent

This component renders the content within the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_785_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaViewport

This component renders the viewport of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_786_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaScrollbar

This component renders the scrollbar of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_787_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_788_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaCorner

This component renders the corner of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_789_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_790_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_791_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_792_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_793_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_794_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_795_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_796_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_797_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_798_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_799_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaViewportCornerContent

This component renders the content within the corner of the viewport of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_800_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the viewport of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_801_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the viewport of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_802_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_803_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_804_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaContentCorner

This component renders the corner within the content of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_805_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_806_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_807_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_808_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_809_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_810_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_811_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaCornerContent

This component renders the content within the corner of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_812_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_813_END
### DropdownMenu.SubScrollAreaViewportSubScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area of the viewport of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_814_END
### DropdownMenu.SubScrollAreaScrollbarIndicator

This component renders an indicator for the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_815_END
### DropdownMenu.SubScrollAreaScrollbarTrigger

This component renders a trigger for the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_816_END
### DropdownMenu.SubScrollAreaScrollbarLabel

This component renders a label for the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_817_END
### DropdownMenu.SubScrollAreaScrollbarSeparator

This component renders a separator for the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_818_END
### DropdownMenu.SubScrollAreaScrollbarShortcut

This component renders a shortcut for the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_819_END
### DropdownMenu.SubScrollAreaScrollbarCheckboxItem

This component renders a checkbox item within the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_820_END
### DropdownMenu.SubScrollAreaScrollbarRadioItem

This component renders a radio item within the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_821_END
### DropdownMenu.SubScrollAreaScrollbarScrollArea

This component renders a scrollable area within the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_822_END
### DropdownMenu.SubScrollAreaScrollbarPortal

This component renders the scrollbar of a submenu scrollable area in a React Portal.
GRAVITY_TRANSLATION_BLOCK_823_END
### DropdownMenu.SubScrollAreaScrollbarRadioGroup

This component groups radio items within the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_824_END
### DropdownMenu.SubScrollAreaScrollbarItem

This component renders a standard item within the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_825_END
### DropdownMenu.SubScrollAreaScrollbarIndicator

This component renders an indicator within the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_826_END
### DropdownMenu.SubScrollAreaScrollbarTriggerItem

This component renders a trigger item within the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_827_END
### DropdownMenu.SubScrollAreaScrollbarSubTriggerItem

This component renders a submenu trigger item within the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_828_END
### DropdownMenu.SubScrollAreaScrollbarSubContentItem

This component renders a submenu content item within the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_829_END
### DropdownMenu.SubScrollAreaScrollbarSubLabelItem

This component renders a label item within the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_830_END
### DropdownMenu.SubScrollAreaScrollbarSubSeparatorItem

This component renders a separator item within the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_831_END
### DropdownMenu.SubScrollAreaScrollbarSubShortcutItem

This component renders a shortcut item within the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_832_END
### DropdownMenu.SubScrollAreaScrollbarSubCheckboxItemIndicator

This component renders the indicator for a checkbox item within the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_833_END
### DropdownMenu.SubScrollAreaScrollbarSubRadioItemIndicator

This component renders the indicator for a radio item within the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_834_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaContent

This component renders the content within the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_835_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaViewport

This component renders the viewport of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_836_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaScrollbar

This component renders the scrollbar of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_837_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_838_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaCorner

This component renders the corner of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_839_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_840_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_841_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_842_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_843_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_844_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_845_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_846_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_847_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_848_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_849_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaViewportCornerContent

This component renders the content within the corner of the viewport of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_850_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the viewport of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_851_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the viewport of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_852_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_853_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_854_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaContentCorner

This component renders the corner within the content of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_855_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_856_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_857_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_858_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_859_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_860_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_861_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaCornerContent

This component renders the content within the corner of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_862_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_863_END
### DropdownMenu.SubScrollAreaScrollbarSubScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area of the scrollbar of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_864_END
### DropdownMenu.SubScrollAreaCornerIndicator

This component renders an indicator for the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_865_END
### DropdownMenu.SubScrollAreaCornerTrigger

This component renders a trigger for the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_866_END
### DropdownMenu.SubScrollAreaCornerLabel

This component renders a label for the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_867_END
### DropdownMenu.SubScrollAreaCornerSeparator

This component renders a separator for the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_868_END
### DropdownMenu.SubScrollAreaCornerShortcut

This component renders a shortcut for the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_869_END
### DropdownMenu.SubScrollAreaCornerCheckboxItem

This component renders a checkbox item within the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_870_END
### DropdownMenu.SubScrollAreaCornerRadioItem

This component renders a radio item within the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_871_END
### DropdownMenu.SubScrollAreaCornerScrollArea

This component renders a scrollable area within the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_872_END
### DropdownMenu.SubScrollAreaCornerPortal

This component renders the corner of a submenu scrollable area in a React Portal.
GRAVITY_TRANSLATION_BLOCK_873_END
### DropdownMenu.SubScrollAreaCornerRadioGroup

This component groups radio items within the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_874_END
### DropdownMenu.SubScrollAreaCornerItem

This component renders a standard item within the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_875_END
### DropdownMenu.SubScrollAreaCornerIndicator

This component renders an indicator within the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_876_END
### DropdownMenu.SubScrollAreaCornerTriggerItem

This component renders a trigger item within the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_877_END
### DropdownMenu.SubScrollAreaCornerSubTriggerItem

This component renders a submenu trigger item within the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_878_END
### DropdownMenu.SubScrollAreaCornerSubContentItem

This component renders a submenu content item within the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_879_END
### DropdownMenu.SubScrollAreaCornerSubLabelItem

This component renders a label item within the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_880_END
### DropdownMenu.SubScrollAreaCornerSubSeparatorItem

This component renders a separator item within the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_881_END
### DropdownMenu.SubScrollAreaCornerSubShortcutItem

This component renders a shortcut item within the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_882_END
### DropdownMenu.SubScrollAreaCornerSubCheckboxItemIndicator

This component renders the indicator for a checkbox item within the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_883_END
### DropdownMenu.SubScrollAreaCornerSubRadioItemIndicator

This component renders the indicator for a radio item within the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_884_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaContent

This component renders the content within the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_885_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaViewport

This component renders the viewport of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_886_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaScrollbar

This component renders the scrollbar of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_887_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_888_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaCorner

This component renders the corner of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_889_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_890_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_891_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_892_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_893_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_894_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_895_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_896_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_897_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_898_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_899_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaViewportCornerContent

This component renders the content within the corner of the viewport of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_900_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the viewport of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_901_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the viewport of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_902_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_903_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_904_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaContentCorner

This component renders the corner within the content of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_905_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_906_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_907_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_908_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_909_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_910_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_911_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaCornerContent

This component renders the content within the corner of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_912_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_913_END
### DropdownMenu.SubScrollAreaCornerSubScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area of the corner of a submenu scrollable area.
GRAVITY_TRANSLATION_BLOCK_914_END
### DropdownMenu.PortalContent

This component renders the portal content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_915_END
### DropdownMenu.PortalTrigger

This component renders the portal trigger of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_916_END
### DropdownMenu.PortalLabel

This component renders the portal label of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_917_END
### DropdownMenu.PortalSeparator

This component renders the portal separator of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_918_END
### DropdownMenu.PortalShortcut

This component renders the portal shortcut of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_919_END
### DropdownMenu.PortalCheckboxItem

This component renders a checkbox item within the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_920_END
### DropdownMenu.PortalRadioItem

This component renders a radio item within the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_921_END
### DropdownMenu.PortalScrollArea

This component renders a scrollable area within the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_922_END
### DropdownMenu.PortalPortal

This component renders the portal content in a React Portal.
GRAVITY_TRANSLATION_BLOCK_923_END
### DropdownMenu.PortalRadioGroup

This component groups radio items within the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_924_END
### DropdownMenu.PortalItem

This component renders a standard item within the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_925_END
### DropdownMenu.PortalIndicator

This component renders an indicator within the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_926_END
### DropdownMenu.PortalTriggerItem

This component renders a trigger item within the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_927_END
### DropdownMenu.PortalSubTriggerItem

This component renders a submenu trigger item within the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_928_END
### DropdownMenu.PortalSubContentItem

This component renders a submenu content item within the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_929_END
### DropdownMenu.PortalSubLabelItem

This component renders a label item within the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_930_END
### DropdownMenu.PortalSubSeparatorItem

This component renders a separator item within the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_931_END
### DropdownMenu.PortalSubShortcutItem

This component renders a shortcut item within the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_932_END
### DropdownMenu.PortalSubCheckboxItemIndicator

This component renders the indicator for a checkbox item within the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_933_END
### DropdownMenu.PortalSubRadioItemIndicator

This component renders the indicator for a radio item within the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_934_END
### DropdownMenu.PortalSubScrollAreaContent

This component renders the content within the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_935_END
### DropdownMenu.PortalSubScrollAreaViewport

This component renders the viewport of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_936_END
### DropdownMenu.PortalSubScrollAreaScrollbar

This component renders the scrollbar of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_937_END
### DropdownMenu.PortalSubScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_938_END
### DropdownMenu.PortalSubScrollAreaCorner

This component renders the corner of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_939_END
### DropdownMenu.PortalSubScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_940_END
### DropdownMenu.PortalSubScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_941_END
### DropdownMenu.PortalSubScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_942_END
### DropdownMenu.PortalSubScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_943_END
### DropdownMenu.PortalSubScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_944_END
### DropdownMenu.PortalSubScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_945_END
### DropdownMenu.PortalSubScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_946_END
### DropdownMenu.PortalSubScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_947_END
### DropdownMenu.PortalSubScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_948_END
### DropdownMenu.PortalSubScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_949_END
### DropdownMenu.PortalSubScrollAreaViewportCornerContent

This component renders the content within the corner of the viewport of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_950_END
### DropdownMenu.PortalSubScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the viewport of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_951_END
### DropdownMenu.PortalSubScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the viewport of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_952_END
### DropdownMenu.PortalSubScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_953_END
### DropdownMenu.PortalSubScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_954_END
### DropdownMenu.PortalSubScrollAreaContentCorner

This component renders the corner within the content of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_955_END
### DropdownMenu.PortalSubScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_956_END
### DropdownMenu.PortalSubScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_957_END
### DropdownMenu.PortalSubScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_958_END
### DropdownMenu.PortalSubScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_959_END
### DropdownMenu.PortalSubScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_960_END
### DropdownMenu.PortalSubScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_961_END
### DropdownMenu.PortalSubScrollAreaCornerContent

This component renders the content within the corner of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_962_END
### DropdownMenu.PortalSubScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_963_END
### DropdownMenu.PortalSubScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area of the portal of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_964_END
### DropdownMenu.RadioGroupIndicator

This component renders an indicator for radio groups.
GRAVITY_TRANSLATION_BLOCK_965_END
### DropdownMenu.RadioGroupTrigger

This component renders a trigger for radio groups.
GRAVITY_TRANSLATION_BLOCK_966_END
### DropdownMenu.RadioGroupLabel

This component renders a label for radio groups.
GRAVITY_TRANSLATION_BLOCK_967_END
### DropdownMenu.RadioGroupSeparator

This component renders a separator for radio groups.
GRAVITY_TRANSLATION_BLOCK_968_END
### DropdownMenu.RadioGroupShortcut

This component renders a shortcut for radio groups.
GRAVITY_TRANSLATION_BLOCK_969_END
### DropdownMenu.RadioGroupCheckboxItem

This component renders a checkbox item within the radio group.
GRAVITY_TRANSLATION_BLOCK_970_END
### DropdownMenu.RadioGroupRadioItem

This component renders a radio item within the radio group.
GRAVITY_TRANSLATION_BLOCK_971_END
### DropdownMenu.RadioGroupScrollArea

This component renders a scrollable area within the radio group.
GRAVITY_TRANSLATION_BLOCK_972_END
### DropdownMenu.RadioGroupPortal

This component renders the radio group content in a React Portal.
GRAVITY_TRANSLATION_BLOCK_973_END
### DropdownMenu.RadioGroupRadioGroup

This component groups radio items within the radio group.
GRAVITY_TRANSLATION_BLOCK_974_END
### DropdownMenu.RadioGroupItem

This component renders a standard item within the radio group.
GRAVITY_TRANSLATION_BLOCK_975_END
### DropdownMenu.RadioGroupIndicator

This component renders an indicator within the radio group.
GRAVITY_TRANSLATION_BLOCK_976_END
### DropdownMenu.RadioGroupTriggerItem

This component renders a trigger item within the radio group.
GRAVITY_TRANSLATION_BLOCK_977_END
### DropdownMenu.RadioGroupSubTriggerItem

This component renders a submenu trigger item within the radio group.
GRAVITY_TRANSLATION_BLOCK_978_END
### DropdownMenu.RadioGroupSubContentItem

This component renders a submenu content item within the radio group.
GRAVITY_TRANSLATION_BLOCK_979_END
### DropdownMenu.RadioGroupSubLabelItem

This component renders a label item within the radio group.
GRAVITY_TRANSLATION_BLOCK_980_END
### DropdownMenu.RadioGroupSubSeparatorItem

This component renders a separator item within the radio group.
GRAVITY_TRANSLATION_BLOCK_981_END
### DropdownMenu.RadioGroupSubShortcutItem

This component renders a shortcut item within the radio group.
GRAVITY_TRANSLATION_BLOCK_982_END
### DropdownMenu.RadioGroupSubCheckboxItemIndicator

This component renders the indicator for a checkbox item within the radio group.
GRAVITY_TRANSLATION_BLOCK_983_END
### DropdownMenu.RadioGroupSubRadioItemIndicator

This component renders the indicator for a radio item within the radio group.
GRAVITY_TRANSLATION_BLOCK_984_END
### DropdownMenu.RadioGroupSubScrollAreaContent

This component renders the content within the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_985_END
### DropdownMenu.RadioGroupSubScrollAreaViewport

This component renders the viewport of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_986_END
### DropdownMenu.RadioGroupSubScrollAreaScrollbar

This component renders the scrollbar of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_987_END
### DropdownMenu.RadioGroupSubScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_988_END
### DropdownMenu.RadioGroupSubScrollAreaCorner

This component renders the corner of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_989_END
### DropdownMenu.RadioGroupSubScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_990_END
### DropdownMenu.RadioGroupSubScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_991_END
### DropdownMenu.RadioGroupSubScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_992_END
### DropdownMenu.RadioGroupSubScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_993_END
### DropdownMenu.RadioGroupSubScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_994_END
### DropdownMenu.RadioGroupSubScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_995_END
### DropdownMenu.RadioGroupSubScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_996_END
### DropdownMenu.RadioGroupSubScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_997_END
### DropdownMenu.RadioGroupSubScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_998_END
### DropdownMenu.RadioGroupSubScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_999_END
### DropdownMenu.RadioGroupSubScrollAreaViewportCornerContent

This component renders the content within the corner of the viewport of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_1000_END
### DropdownMenu.RadioGroupSubScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the viewport of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_1001_END
### DropdownMenu.RadioGroupSubScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the viewport of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_1002_END
### DropdownMenu.RadioGroupSubScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_1003_END
### DropdownMenu.RadioGroupSubScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_1004_END
### DropdownMenu.RadioGroupSubScrollAreaContentCorner

This component renders the corner within the content of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_1005_END
### DropdownMenu.RadioGroupSubScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_1006_END
### DropdownMenu.RadioGroupSubScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_1007_END
### DropdownMenu.RadioGroupSubScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_1008_END
### DropdownMenu.RadioGroupSubScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_1009_END
### DropdownMenu.RadioGroupSubScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_1010_END
### DropdownMenu.RadioGroupSubScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_1011_END
### DropdownMenu.RadioGroupSubScrollAreaCornerContent

This component renders the content within the corner of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_1012_END
### DropdownMenu.RadioGroupSubScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_1013_END
### DropdownMenu.RadioGroupSubScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area of the radio group.
GRAVITY_TRANSLATION_BLOCK_1014_END
### DropdownMenu.Sub.RootCloseItem

This component is used to close the parent submenu when clicked.
GRAVITY_TRANSLATION_BLOCK_1015_END
### DropdownMenu.Sub.RootCloseIndicator

This component renders the indicator for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1016_END
### DropdownMenu.Sub.RootCloseTrigger

This component renders the trigger for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1017_END
### DropdownMenu.Sub.RootCloseLabel

This component renders the label for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1018_END
### DropdownMenu.Sub.RootCloseSeparator

This component renders the separator for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1019_END
### DropdownMenu.Sub.RootCloseShortcut

This component renders the shortcut for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1020_END
### DropdownMenu.Sub.RootCloseCheckboxItem

This component renders a checkbox item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1021_END
### DropdownMenu.Sub.RootCloseRadioItem

This component renders a radio item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1022_END
### DropdownMenu.Sub.RootCloseScrollArea

This component renders a scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1023_END
### DropdownMenu.Sub.RootClosePortal

This component renders the closing submenu content in a React Portal.
GRAVITY_TRANSLATION_BLOCK_1024_END
### DropdownMenu.Sub.RootCloseRadioGroup

This component groups radio items for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1025_END
### DropdownMenu.Sub.RootCloseItem

This component renders a standard item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1026_END
### DropdownMenu.Sub.RootCloseIndicator

This component renders an indicator for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1027_END
### DropdownMenu.Sub.RootCloseTriggerItem

This component renders a trigger item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1028_END
### DropdownMenu.Sub.RootCloseSubTriggerItem

This component renders a submenu trigger item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1029_END
### DropdownMenu.Sub.RootCloseSubContentItem

This component renders a submenu content item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1030_END
### DropdownMenu.Sub.RootCloseSubLabelItem

This component renders a label item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1031_END
### DropdownMenu.Sub.RootCloseSubSeparatorItem

This component renders a separator item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1032_END
### DropdownMenu.Sub.RootCloseSubShortcutItem

This component renders a shortcut item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1033_END
### DropdownMenu.Sub.RootCloseSubCheckboxItemIndicator

This component renders the indicator for a checkbox item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1034_END
### DropdownMenu.Sub.RootCloseSubRadioItemIndicator

This component renders the indicator for a radio item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1035_END
### DropdownMenu.Sub.RootCloseSubScrollAreaContent

This component renders the content within the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1036_END
### DropdownMenu.Sub.RootCloseSubScrollAreaViewport

This component renders the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1037_END
### DropdownMenu.Sub.RootCloseSubScrollAreaScrollbar

This component renders the scrollbar of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1038_END
### DropdownMenu.Sub.RootCloseSubScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1039_END
### DropdownMenu.Sub.RootCloseSubScrollAreaCorner

This component renders the corner of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1040_END
### DropdownMenu.Sub.RootCloseSubScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1041_END
### DropdownMenu.Sub.RootCloseSubScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1042_END
### DropdownMenu.Sub.RootCloseSubScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1043_END
### DropdownMenu.Sub.RootCloseSubScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1044_END
### DropdownMenu.Sub.RootCloseSubScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1045_END
### DropdownMenu.Sub.RootCloseSubScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1046_END
### DropdownMenu.Sub.RootCloseSubScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1047_END
### DropdownMenu.Sub.RootCloseSubScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1048_END
### DropdownMenu.Sub.RootCloseSubScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1049_END
### DropdownMenu.Sub.RootCloseSubScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1050_END
### DropdownMenu.Sub.RootCloseSubScrollAreaViewportCornerContent

This component renders the content within the corner of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1051_END
### DropdownMenu.Sub.RootCloseSubScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1052_END
### DropdownMenu.Sub.RootCloseSubScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1053_END
### DropdownMenu.Sub.RootCloseSubScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1054_END
### DropdownMenu.Sub.RootCloseSubScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1055_END
### DropdownMenu.Sub.RootCloseSubScrollAreaContentCorner

This component renders the corner within the content of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1056_END
### DropdownMenu.Sub.RootCloseSubScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1057_END
### DropdownMenu.Sub.RootCloseSubScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1058_END
### DropdownMenu.Sub.RootCloseSubScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1059_END
### DropdownMenu.Sub.RootCloseSubScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1060_END
### DropdownMenu.Sub.RootCloseSubScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1061_END
### DropdownMenu.Sub.RootCloseSubScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1062_END
### DropdownMenu.Sub.RootCloseSubScrollAreaCornerContent

This component renders the content within the corner of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1063_END
### DropdownMenu.Sub.RootCloseSubScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1064_END
### DropdownMenu.Sub.RootCloseSubScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1065_END
### DropdownMenu.Sub.RootCloseItemIndicator

This component renders the indicator for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1066_END
### DropdownMenu.Sub.RootCloseItemTrigger

This component renders the trigger for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1067_END
### DropdownMenu.Sub.RootCloseItemLabel

This component renders the label for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1068_END
### DropdownMenu.Sub.RootCloseItemSeparator

This component renders the separator for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1069_END
### DropdownMenu.Sub.RootCloseItemShortcut

This component renders the shortcut for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1070_END
### DropdownMenu.Sub.RootCloseItemCheckboxItem

This component renders a checkbox item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1071_END
### DropdownMenu.Sub.RootCloseItemRadioItem

This component renders a radio item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1072_END
### DropdownMenu.Sub.RootCloseItemScrollArea

This component renders a scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1073_END
### DropdownMenu.Sub.RootCloseItemPortal

This component renders the closing submenu content in a React Portal.
GRAVITY_TRANSLATION_BLOCK_1074_END
### DropdownMenu.Sub.RootCloseItemRadioGroup

This component groups radio items for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1075_END
### DropdownMenu.Sub.RootCloseItemItem

This component renders a standard item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1076_END
### DropdownMenu.Sub.RootCloseItemIndicator

This component renders an indicator for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1077_END
### DropdownMenu.Sub.RootCloseItemTriggerItem

This component renders a trigger item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1078_END
### DropdownMenu.Sub.RootCloseItemSubTriggerItem

This component renders a submenu trigger item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1079_END
### DropdownMenu.Sub.RootCloseItemSubContentItem

This component renders a submenu content item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1080_END
### DropdownMenu.Sub.RootCloseItemSubLabelItem

This component renders a label item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1081_END
### DropdownMenu.Sub.RootCloseItemSubSeparatorItem

This component renders a separator item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1082_END
### DropdownMenu.Sub.RootCloseItemSubShortcutItem

This component renders a shortcut item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1083_END
### DropdownMenu.Sub.RootCloseItemSubCheckboxItemIndicator

This component renders the indicator for a checkbox item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1084_END
### DropdownMenu.Sub.RootCloseItemSubRadioItemIndicator

This component renders the indicator for a radio item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1085_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaContent

This component renders the content within the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1086_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaViewport

This component renders the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1087_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaScrollbar

This component renders the scrollbar of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1088_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1089_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaCorner

This component renders the corner of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1090_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1091_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1092_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1093_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1094_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1095_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1096_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1097_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1098_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1099_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1100_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaViewportCornerContent

This component renders the content within the corner of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1101_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1102_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1103_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1104_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1105_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaContentCorner

This component renders the corner within the content of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1106_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1107_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1108_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1109_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1110_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1111_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1112_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaCornerContent

This component renders the content within the corner of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1113_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1114_END
### DropdownMenu.Sub.RootCloseItemSubScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1115_END
### DropdownMenu.Sub.RootCloseIndicatorIndicator

This component renders the indicator for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1116_END
### DropdownMenu.Sub.RootCloseIndicatorTrigger

This component renders the trigger for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1117_END
### DropdownMenu.Sub.RootCloseIndicatorLabel

This component renders the label for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1118_END
### DropdownMenu.Sub.RootCloseIndicatorSeparator

This component renders the separator for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1119_END
### DropdownMenu.Sub.RootCloseIndicatorShortcut

This component renders the shortcut for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1120_END
### DropdownMenu.Sub.RootCloseIndicatorCheckboxItem

This component renders a checkbox item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1121_END
### DropdownMenu.Sub.RootCloseIndicatorRadioItem

This component renders a radio item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1122_END
### DropdownMenu.Sub.RootCloseIndicatorScrollArea

This component renders a scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1123_END
### DropdownMenu.Sub.RootCloseIndicatorPortal

This component renders the closing submenu content in a React Portal.
GRAVITY_TRANSLATION_BLOCK_1124_END
### DropdownMenu.Sub.RootCloseIndicatorRadioGroup

This component groups radio items for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1125_END
### DropdownMenu.Sub.RootCloseIndicatorItem

This component renders a standard item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1126_END
### DropdownMenu.Sub.RootCloseIndicatorIndicator

This component renders an indicator for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1127_END
### DropdownMenu.Sub.RootCloseIndicatorTriggerItem

This component renders a trigger item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1128_END
### DropdownMenu.Sub.RootCloseIndicatorSubTriggerItem

This component renders a submenu trigger item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1129_END
### DropdownMenu.Sub.RootCloseIndicatorSubContentItem

This component renders a submenu content item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1130_END
### DropdownMenu.Sub.RootCloseIndicatorSubLabelItem

This component renders a label item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1131_END
### DropdownMenu.Sub.RootCloseIndicatorSubSeparatorItem

This component renders a separator item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1132_END
### DropdownMenu.Sub.RootCloseIndicatorSubShortcutItem

This component renders a shortcut item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1133_END
### DropdownMenu.Sub.RootCloseIndicatorSubCheckboxItemIndicator

This component renders the indicator for a checkbox item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1134_END
### DropdownMenu.Sub.RootCloseIndicatorSubRadioItemIndicator

This component renders the indicator for a radio item for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1135_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaContent

This component renders the content within the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1136_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaViewport

This component renders the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1137_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaScrollbar

This component renders the scrollbar of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1138_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1139_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaCorner

This component renders the corner of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1140_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1141_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1142_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1143_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1144_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1145_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1146_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1147_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1148_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1149_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1150_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaViewportCornerContent

This component renders the content within the corner of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1151_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1152_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1153_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1154_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1155_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaContentCorner

This component renders the corner within the content of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1156_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1157_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1158_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1159_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1160_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1161_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1162_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaCornerContent

This component renders the content within the corner of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1163_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1164_END
### DropdownMenu.Sub.RootCloseIndicatorSubScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area for closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1165_END
### DropdownMenu.Sub.RootCloseTriggerIndicator

This component renders the indicator for the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1166_END
### DropdownMenu.Sub.RootCloseTriggerTrigger

This component renders the trigger for the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1167_END
### DropdownMenu.Sub.RootCloseTriggerLabel

This component renders the label for the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1168_END
### DropdownMenu.Sub.RootCloseTriggerSeparator

This component renders the separator for the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1169_END
### DropdownMenu.Sub.RootCloseTriggerShortcut

This component renders the shortcut for the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1170_END
### DropdownMenu.Sub.RootCloseTriggerCheckboxItem

This component renders a checkbox item within the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1171_END
### DropdownMenu.Sub.RootCloseTriggerRadioItem

This component renders a radio item within the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1172_END
### DropdownMenu.Sub.RootCloseTriggerScrollArea

This component renders a scrollable area within the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1173_END
### DropdownMenu.Sub.RootCloseTriggerPortal

This component renders the trigger of closing the submenu content in a React Portal.
GRAVITY_TRANSLATION_BLOCK_1174_END
### DropdownMenu.Sub.RootCloseTriggerRadioGroup

This component groups radio items within the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1175_END
### DropdownMenu.Sub.RootCloseTriggerItem

This component renders a standard item within the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1176_END
### DropdownMenu.Sub.RootCloseTriggerIndicator

This component renders an indicator within the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1177_END
### DropdownMenu.Sub.RootCloseTriggerTriggerItem

This component renders a trigger item within the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1178_END
### DropdownMenu.Sub.RootCloseTriggerSubTriggerItem

This component renders a submenu trigger item within the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1179_END
### DropdownMenu.Sub.RootCloseTriggerSubContentItem

This component renders a submenu content item within the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1180_END
### DropdownMenu.Sub.RootCloseTriggerSubLabelItem

This component renders a label item within the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1181_END
### DropdownMenu.Sub.RootCloseTriggerSubSeparatorItem

This component renders a separator item within the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1182_END
### DropdownMenu.Sub.RootCloseTriggerSubShortcutItem

This component renders a shortcut item within the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1183_END
### DropdownMenu.Sub.RootCloseTriggerSubCheckboxItemIndicator

This component renders the indicator for a checkbox item within the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1184_END
### DropdownMenu.Sub.RootCloseTriggerSubRadioItemIndicator

This component renders the indicator for a radio item within the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1185_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaContent

This component renders the content within the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1186_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaViewport

This component renders the viewport of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1187_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaScrollbar

This component renders the scrollbar of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1188_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1189_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaCorner

This component renders the corner of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1190_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1191_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1192_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1193_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1194_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1195_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1196_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1197_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1198_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1199_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1200_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaViewportCornerContent

This component renders the content within the corner of the viewport of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1201_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the viewport of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1202_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the viewport of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1203_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1204_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1205_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaContentCorner

This component renders the corner within the content of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1206_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1207_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1208_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1209_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1210_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1211_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1212_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaCornerContent

This component renders the content within the corner of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1213_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1214_END
### DropdownMenu.Sub.RootCloseTriggerSubScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area of the trigger of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1215_END
### DropdownMenu.Sub.RootCloseLabelIndicator

This component renders the indicator for the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1216_END
### DropdownMenu.Sub.RootCloseLabelTrigger

This component renders the trigger for the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1217_END
### DropdownMenu.Sub.RootCloseLabelLabel

This component renders the label for the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1218_END
### DropdownMenu.Sub.RootCloseLabelSeparator

This component renders the separator for the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1219_END
### DropdownMenu.Sub.RootCloseLabelShortcut

This component renders the shortcut for the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1220_END
### DropdownMenu.Sub.RootCloseLabelCheckboxItem

This component renders a checkbox item within the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1221_END
### DropdownMenu.Sub.RootCloseLabelRadioItem

This component renders a radio item within the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1222_END
### DropdownMenu.Sub.RootCloseLabelScrollArea

This component renders a scrollable area within the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1223_END
### DropdownMenu.Sub.RootCloseLabelPortal

This component renders the label of closing the submenu content in a React Portal.
GRAVITY_TRANSLATION_BLOCK_1224_END
### DropdownMenu.Sub.RootCloseLabelRadioGroup

This component groups radio items within the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1225_END
### DropdownMenu.Sub.RootCloseLabelItem

This component renders a standard item within the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1226_END
### DropdownMenu.Sub.RootCloseLabelIndicator

This component renders an indicator within the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1227_END
### DropdownMenu.Sub.RootCloseLabelTriggerItem

This component renders a trigger item within the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1228_END
### DropdownMenu.Sub.RootCloseLabelSubTriggerItem

This component renders a submenu trigger item within the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1229_END
### DropdownMenu.Sub.RootCloseLabelSubContentItem

This component renders a submenu content item within the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1230_END
### DropdownMenu.Sub.RootCloseLabelSubLabelItem

This component renders a label item within the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1231_END
### DropdownMenu.Sub.RootCloseLabelSubSeparatorItem

This component renders a separator item within the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1232_END
### DropdownMenu.Sub.RootCloseLabelSubShortcutItem

This component renders a shortcut item within the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1233_END
### DropdownMenu.Sub.RootCloseLabelSubCheckboxItemIndicator

This component renders the indicator for a checkbox item within the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1234_END
### DropdownMenu.Sub.RootCloseLabelSubRadioItemIndicator

This component renders the indicator for a radio item within the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1235_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaContent

This component renders the content within the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1236_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaViewport

This component renders the viewport of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1237_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaScrollbar

This component renders the scrollbar of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1238_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1239_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaCorner

This component renders the corner of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1240_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1241_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1242_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1243_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1244_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1245_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1246_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1247_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1248_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1249_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1250_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaViewportCornerContent

This component renders the content within the corner of the viewport of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1251_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the viewport of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1252_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the viewport of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1253_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1254_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1255_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaContentCorner

This component renders the corner within the content of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1256_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1257_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1258_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1259_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1260_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1261_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1262_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaCornerContent

This component renders the content within the corner of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1263_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1264_END
### DropdownMenu.Sub.RootCloseLabelSubScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area of the label of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1265_END
### DropdownMenu.Sub.RootCloseSeparatorIndicator

This component renders the indicator for the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1266_END
### DropdownMenu.Sub.RootCloseSeparatorTrigger

This component renders the trigger for the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1267_END
### DropdownMenu.Sub.RootCloseSeparatorLabel

This component renders the label for the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1268_END
### DropdownMenu.Sub.RootCloseSeparatorSeparator

This component renders the separator for the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1269_END
### DropdownMenu.Sub.RootCloseSeparatorShortcut

This component renders the shortcut for the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1270_END
### DropdownMenu.Sub.RootCloseSeparatorCheckboxItem

This component renders a checkbox item within the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1271_END
### DropdownMenu.Sub.RootCloseSeparatorRadioItem

This component renders a radio item within the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1272_END
### DropdownMenu.Sub.RootCloseSeparatorScrollArea

This component renders a scrollable area within the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1273_END
### DropdownMenu.Sub.RootCloseSeparatorPortal

This component renders the separator of closing the submenu content in a React Portal.
GRAVITY_TRANSLATION_BLOCK_1274_END
### DropdownMenu.Sub.RootCloseSeparatorRadioGroup

This component groups radio items within the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1275_END
### DropdownMenu.Sub.RootCloseSeparatorItem

This component renders a standard item within the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1276_END
### DropdownMenu.Sub.RootCloseSeparatorIndicator

This component renders an indicator within the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1277_END
### DropdownMenu.Sub.RootCloseSeparatorTriggerItem

This component renders a trigger item within the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1278_END
### DropdownMenu.Sub.RootCloseSeparatorSubTriggerItem

This component renders a submenu trigger item within the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1279_END
### DropdownMenu.Sub.RootCloseSeparatorSubContentItem

This component renders a submenu content item within the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1280_END
### DropdownMenu.Sub.RootCloseSeparatorSubLabelItem

This component renders a label item within the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1281_END
### DropdownMenu.Sub.RootCloseSeparatorSubSeparatorItem

This component renders a separator item within the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1282_END
### DropdownMenu.Sub.RootCloseSeparatorSubShortcutItem

This component renders a shortcut item within the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1283_END
### DropdownMenu.Sub.RootCloseSeparatorSubCheckboxItemIndicator

This component renders the indicator for a checkbox item within the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1284_END
### DropdownMenu.Sub.RootCloseSeparatorSubRadioItemIndicator

This component renders the indicator for a radio item within the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1285_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaContent

This component renders the content within the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1286_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaViewport

This component renders the viewport of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1287_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaScrollbar

This component renders the scrollbar of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1288_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1289_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaCorner

This component renders the corner of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1290_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1291_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1292_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1293_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1294_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1295_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1296_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1297_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1298_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1299_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1300_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaViewportCornerContent

This component renders the content within the corner of the viewport of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1301_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the viewport of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1302_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the viewport of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1303_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1304_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1305_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaContentCorner

This component renders the corner within the content of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1306_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1307_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1308_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1309_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1310_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1311_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1312_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaCornerContent

This component renders the content within the corner of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1313_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1314_END
### DropdownMenu.Sub.RootCloseSeparatorSubScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area of the separator of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1315_END
### DropdownMenu.Sub.RootCloseShortcutIndicator

This component renders the indicator for the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1316_END
### DropdownMenu.Sub.RootCloseShortcutTrigger

This component renders the trigger for the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1317_END
### DropdownMenu.Sub.RootCloseShortcutLabel

This component renders the label for the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1318_END
### DropdownMenu.Sub.RootCloseShortcutSeparator

This component renders the separator for the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1319_END
### DropdownMenu.Sub.RootCloseShortcutShortcut

This component renders the shortcut for the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1320_END
### DropdownMenu.Sub.RootCloseShortcutCheckboxItem

This component renders a checkbox item within the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1321_END
### DropdownMenu.Sub.RootCloseShortcutRadioItem

This component renders a radio item within the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1322_END
### DropdownMenu.Sub.RootCloseShortcutScrollArea

This component renders a scrollable area within the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1323_END
### DropdownMenu.Sub.RootCloseShortcutPortal

This component renders the shortcut of closing the submenu content in a React Portal.
GRAVITY_TRANSLATION_BLOCK_1324_END
### DropdownMenu.Sub.RootCloseShortcutRadioGroup

This component groups radio items within the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1325_END
### DropdownMenu.Sub.RootCloseShortcutItem

This component renders a standard item within the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1326_END
### DropdownMenu.Sub.RootCloseShortcutIndicator

This component renders an indicator within the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1327_END
### DropdownMenu.Sub.RootCloseShortcutTriggerItem

This component renders a trigger item within the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1328_END
### DropdownMenu.Sub.RootCloseShortcutSubTriggerItem

This component renders a submenu trigger item within the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1329_END
### DropdownMenu.Sub.RootCloseShortcutSubContentItem

This component renders a submenu content item within the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1330_END
### DropdownMenu.Sub.RootCloseShortcutSubLabelItem

This component renders a label item within the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1331_END
### DropdownMenu.Sub.RootCloseShortcutSubSeparatorItem

This component renders a separator item within the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1332_END
### DropdownMenu.Sub.RootCloseShortcutSubShortcutItem

This component renders a shortcut item within the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1333_END
### DropdownMenu.Sub.RootCloseShortcutSubCheckboxItemIndicator

This component renders the indicator for a checkbox item within the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1334_END
### DropdownMenu.Sub.RootCloseShortcutSubRadioItemIndicator

This component renders the indicator for a radio item within the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1335_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaContent

This component renders the content within the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1336_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaViewport

This component renders the viewport of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1337_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaScrollbar

This component renders the scrollbar of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1338_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaThumb

This component renders the thumb of the scrollbar in the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1339_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaCorner

This component renders the corner of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1340_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaViewportContent

This component renders the content within the viewport of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1341_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaViewportThumb

This component renders the thumb within the viewport of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1342_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaViewportScrollbar

This component renders the scrollbar within the viewport of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1343_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaViewportCorner

This component renders the corner within the viewport of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1344_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaViewportThumbContent

This component renders the content within the thumb of the scrollbar in the viewport of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1345_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaViewportThumbScrollbar

This component renders the scrollbar within the thumb of the scrollbar in the viewport of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1346_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaViewportThumbCorner

This component renders the corner within the thumb of the scrollbar in the viewport of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1347_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaViewportScrollbarContent

This component renders the content within the scrollbar of the viewport of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1348_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaViewportScrollbarThumb

This component renders the thumb within the scrollbar of the viewport of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1349_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaViewportScrollbarCorner

This component renders the corner within the scrollbar of the viewport of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1350_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaViewportCornerContent

This component renders the content within the corner of the viewport of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1351_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaViewportCornerThumb

This component renders the thumb within the corner of the viewport of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1352_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaViewportCornerScrollbar

This component renders the scrollbar within the corner of the viewport of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1353_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaContentThumb

This component renders the thumb within the content of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1354_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaContentScrollbar

This component renders the scrollbar within the content of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1355_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaContentCorner

This component renders the corner within the content of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1356_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaThumbContent

This component renders the content within the thumb of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1357_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaThumbScrollbar

This component renders the scrollbar within the thumb of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1358_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaThumbCorner

This component renders the corner within the thumb of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1359_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaScrollbarContent

This component renders the content within the scrollbar of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1360_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaScrollbarThumb

This component renders the thumb within the scrollbar of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1361_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaScrollbarCorner

This component renders the corner within the scrollbar of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1362_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaCornerContent

This component renders the content within the corner of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1363_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaCornerThumb

This component renders the thumb within the corner of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1364_END
### DropdownMenu.Sub.RootCloseShortcutSubScrollAreaCornerScrollbar

This component renders the scrollbar within the corner of the scrollable area of the shortcut of closing the submenu.
GRAVITY_TRANSLATION_BLOCK_1365_END
### DropdownMenu.Sub.RootCloseCheckboxItemIndicatorIndicator

This component renders an indicator for the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1366_END
### DropdownMenu.Sub.RootCloseCheckboxItemIndicatorTrigger

This component renders a trigger for the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1367_END
### DropdownMenu.Sub.RootCloseCheckboxItemIndicatorLabel

This component renders a label for the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1368_END
### DropdownMenu.Sub.RootCloseCheckboxItemIndicatorSeparator

This component renders a separator for the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1369_END
### DropdownMenu.Sub.RootCloseCheckboxItemIndicatorShortcut

This component renders a shortcut for the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1370_END
### DropdownMenu.Sub.RootCloseCheckboxItemIndicatorCheckboxItem

This component renders a checkbox item within the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1371_END
### DropdownMenu.Sub.RootCloseCheckboxItemIndicatorRadioItem

This component renders a radio item within the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1372_END
### DropdownMenu.Sub.RootCloseCheckboxItemIndicatorScrollArea

This component renders a scrollable area within the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1373_END
### DropdownMenu.Sub.RootCloseCheckboxItemIndicatorPortal

This component renders the indicator of a submenu checkbox item content in a React Portal.
GRAVITY_TRANSLATION_BLOCK_1374_END
### DropdownMenu.Sub.RootCloseCheckboxItemIndicatorRadioGroup

This component groups radio items within the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1375_END
### DropdownMenu.Sub.RootCloseCheckboxItemIndicatorItem

This component renders a standard item within the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1376_END
### DropdownMenu.Sub.RootCloseCheckboxItemIndicatorIndicator

This component renders an indicator within the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1377_END
### DropdownMenu.Sub.RootCloseCheckboxItemIndicatorTriggerItem

This component renders a trigger item within the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1378_END
### DropdownMenu.Sub.RootCloseCheckboxItemIndicatorSubTriggerItem

This component renders a submenu trigger item within the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1379_END
### DropdownMenu.Sub.RootCloseCheckboxItemIndicatorSubContentItem

This component renders a submenu content item within the indicator of a submenu checkbox item.
GRAVITY_TRANSLATION_BLOCK_1380_END
### DropdownMenu.Sub.RootCloseCheckboxItemIndicatorSubLabelItem

This component renders a label item within the indicator of

| Nom         | Description                                                                                                                            |                      Type                      | Défaut |
| :---------- | :------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :-----: |
| `text`      | Contenu de l'élément de menu.                                                                                                          |               `React.ReactNode`                |         |
| `action`    | Gestionnaire de clic de l'élément de menu. Il reçoit les paramètres du composant de menu déroulant parent (à la fois `event` et `data`). | `(event: React.MouseEvent, data: any) => void` |         |
| `iconStart` | Icône de l'élément de menu avant le contenu de l'élément.                                                                              |               `React.ReactNode`                |         |
| `iconEnd`   | Icône de l'élément de menu après le contenu de l'élément. Ignoré si l'élément a un sous-menu.                                          |               `React.ReactNode`                |         |
| `hidden`    | Détermine si l'élément est masqué.                                                                                                     |                   `boolean`                    |         |
| `disabled`  | Détermine si l'élément est désactivé.                                                                                                  |                   `boolean`                    |         |
| `href`      | L'élément de menu avec cette propriété devient un lien vers l'emplacement spécifié.                                                    |                    `string`                    |         |
| `target`    | Identique à l'attribut `target` de la balise `<a>`.                                                                                    |                    `string`                    |         |
| `rel`       | Identique à l'attribut `rel` de la balise `<a>`.                                                                                       |                    `string`                    |         |
| `extraProps`| Propriétés supplémentaires de l'élément de menu.                                                                                       |                    `object`                    |         |
| `title`     | Texte de l'infobulle.                                                                                                                  |                    `string`                    |         |
| `className` | Valeur de l'attribut HTML `class`.                                                                                                     |                    `string`                    |         |
| `items`     | Éléments du sous-menu.                                                                                                                 |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |         |
| `popupProps`| Propriétés de la fenêtre contextuelle du sous-menu.                                                                                    |                    `string`                    |         |
| `path`      | Chemin des index de la racine à l'élément actuel.                                                                                      |                   `number[]`                   |         |
| `closeMenu` | Rappel `closeMenu` personnalisé. Il peut être appelé au lieu de fermer le menu principal et utilisé pour fermer les sous-menus avant le menu principal. |                  `() => void`                  |         |

### SwitcherProps

| Nom        | Description                                                              |     Type     |
| :--------- | :----------------------------------------------------------------------- | :----------: |
| `onClick`  | Appelée lorsque le sélecteur est cliqué.                                 | `() => void` |
| `onKeyDown` | Appelée lorsque le sélecteur est focalisé et que la touche d'action est pressée. | `() => void` |