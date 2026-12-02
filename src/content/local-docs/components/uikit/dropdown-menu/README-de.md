Die Dropdown-Menü-Komponente bietet Elementgruppierung, Untermenüs und einen anpassbaren Schalter. Die Dropdown-Menü-Elemente werden mit der `items`-Eigenschaft konfiguriert. Standardmäßig ist der Menüschalter ein Button mit dem Ellipsen-Symbol (**⋯**), der mit der `renderSwitcher`-Eigenschaft überschrieben werden kann.

```tsx
import {DropdownMenu} from '@gravity-ui/uikit/legacy';
```

GRAVITY_TRANSLATION_BLOCK_1_END

GRAVITY_TRANSLATION_BLOCK_2_END

## Gruppierte Elemente

`DropdownMenu`-Elemente können gruppiert und visuell von anderen Menüelementen getrennt werden, indem Arrays von Menüelementen in das `items`-Array verschachtelt werden.

GRAVITY_TRANSLATION_BLOCK_3_END

GRAVITY_TRANSLATION_BLOCK_4_END

## Untermenüs

Die `items`-Eigenschaft eines einzelnen Menüelements fügt diesem Element verschachtelte Unterelemente hinzu.

Menüelemente mit Untermenüs erhalten die folgenden zusätzlichen Klassennamen, um zusätzliche Stile zu ermöglichen:

- `.g-dropdown-menu-legacy__menu-item_with-submenu`: Für Elemente mit mehr als einem verschachtelten Element.
- `.g-dropdown-menu-legacy__menu-item_active-parent`: Für das Element, dessen Untermenü gerade geöffnet ist.

GRAVITY_TRANSLATION_BLOCK_5_END

GRAVITY_TRANSLATION_BLOCK_6_END

## Benutzerdefinierter Menüschalter

Um den Menüschalter zu konfigurieren, verwenden Sie die `renderSwitcher`-Eigenschaft. Dies kann jede Funktion sein, die eine React-Komponente zurückgibt (oder im TypeScript-Sinne `(props: SwitcherProps) => React.ReactNode`, siehe [`SwitcherProps`](#switcherprops) unten). Standardmäßig ist der Menüschalter ein Button mit dem Ellipsen-Symbol (**⋯**).

GRAVITY_TRANSLATION_BLOCK_7_END

GRAVITY_TRANSLATION_BLOCK_8_END

Das obige Beispiel ist vereinfacht, um die Idee eines anpassbaren Menüschalters zu demonstrieren. In einer realen Anwendung wird generell empfohlen, dass der klickbare Menüschalter eine Komponente ist, die über die Tastatur und andere Hilfstechnologien zugänglich ist, wie z. B. ein Button.

## Benutzerdefinierte Symbole

Sie können einem `DropdownMenu`-Element benutzerdefinierte Symbole mit der `iconStart`- oder `iconEnd`-Eigenschaft hinzufügen. Standardmäßig werden die `DropdownMenu`-Elemente ohne Symbole geliefert.

Sie können das Symbol des Menüschalters mit den `renderSwitcher`-Eigenschaften des `DropdownMenu` ändern. Standardmäßig ist der Menüschalter ein Button mit dem Ellipsen-Symbol (**⋯**).

GRAVITY_TRANSLATION_BLOCK_9_END

GRAVITY_TRANSLATION_BLOCK_10_END

## Eigenschaften

| Name                       | Beschreibung                                                                                             |                        Typ                        |    Standard    |
| :------------------------- | :------------------------------------------------------------------------------------------------------- | :-------------------------------------------------: | :------------: |
| `items`                    | Array von Elementen. Verschachtelte Arrays von Elementen stellen visuell getrennte Gruppen dar.         | `(DropdownMenuItem \| DropdownMenuItem[])[] \| []` |                |
| `data`                     | Eine Nutzlast, die an die Aktionen übergeben wird, die vom Menü aus aufgerufen werden. (Dies kann für Kontextmenüs nützlich sein.) |                       `any`                       |                |
| `icon`                     | Symbol des Standard-`switcher`.                                                                          |                 `React.ReactNode`                 | Ellipsis-Symbol |
| `size`                     | Gilt sowohl für den Standard-`switcher` als auch für das Menü.                                           |            `'s' \| 'm' \| 'l' \| 'xl'`            |     `'m'`     |
| `disabled`                 | Wenn diese Eigenschaft auf `true` gesetzt ist, wird der `switcher`-Button deaktiviert und das Menü kann nicht geöffnet werden. |                     `boolean`                     |                |
| `renderSwitcher`           | Renderfunktion für die Menü-Umschaltsteuerung.                                                           |                 `React.ReactNode`                 |                |
| `switcherWrapperClassName` | Wert für die `className`-Eigenschaft der übergeordneten Komponente des `switcher`.                       |                      `string`                      |                |
| `defaultSwitcherProps`     | Standard-`switcher`-Eigenschaften.                                                                       |                   `ButtonProps`                   |                |
| `defaultSwitcherClassName` | Wert für die `className`-Eigenschaft des Standard-`switcher`.                                            |                      `string`                      |                |
| `menuProps`                | Überschreibt die Standard-Dropdown-Menü-Popup-Eigenschaften.                                             |                    `MenuProps`                    |                |
| `popupProps`               | Überschreibt die Standard-Popup-Eigenschaften.                                                           |                    `PopupProps`                    |                |
| `open`                     | Schaltet die Sichtbarkeit des Dropdown-Menüs um.                                                         |                     `boolean`                     |                |
| `onOpenToggle`             | Wird aufgerufen, wenn das Menü geöffnet oder geschlossen wird.                                           |                    `() => void`                    |                |
| `onSwitcherClick`          | Wird aufgerufen, wenn der `switcher` geklickt wird.                                                      |       `React.MouseEventHandler<HTMLElement>`       |                |
| `hideOnScroll`             | Gibt an, ob das Menü beim Scrollen eines übergeordneten Elements ausgeblendet werden soll.             |                     `boolean`                     |     `true`     |
| `children`                 | Benutzerdefinierter Inhalt im Menü-Popup.                                                               |                 `React.ReactNode`                 |                |

### DropdownMenuItem

Dieser Typ beschreibt einzelne Dropdown-Menüelemente.
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This component renders a menu that can be triggered by a button or other element.
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenu.Trigger

This component is used to render the element that will trigger the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu.Content

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.Group

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.Sub

This component is used to render a submenu.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.SubTrigger

This component is used to render the element that will trigger a submenu.
GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenu.SubContent

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenu.Label

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenu.Separator

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenu.Shortcut

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenu.CheckboxItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenu.RadioItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenu.ScrollArea

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenu.Root

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_15_END
### DropdownMenu.Portal

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenu.TriggerItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenu.Item

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenu.ItemIndicator

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenu.SubTriggerItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenu.SubContentItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenu.CheckboxIndicator

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenu.RadioIndicator

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenu.Viewport

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenu.ContentItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenu.GroupItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenu.LabelItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenu.SeparatorItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenu.ShortcutItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_29_END
### DropdownMenu.CheckboxItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_30_END
### DropdownMenu.RadioItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_31_END
### DropdownMenu.ScrollAreaItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_32_END
### DropdownMenu.RootItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_33_END
### DropdownMenu.PortalItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_34_END
### DropdownMenu.TriggerItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_35_END
### DropdownMenu.ItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_36_END
### DropdownMenu.ItemIndicatorItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_37_END
### DropdownMenu.SubTriggerItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_38_END
### DropdownMenu.SubContentItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_39_END
### DropdownMenu.CheckboxIndicatorItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_40_END
### DropdownMenu.RadioIndicatorItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_41_END
### DropdownMenu.ViewportItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_42_END
### DropdownMenu.ContentItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_43_END
### DropdownMenu.GroupItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_44_END
### DropdownMenu.LabelItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_45_END
### DropdownMenu.SeparatorItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_46_END
### DropdownMenu.ShortcutItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_47_END
### DropdownMenu.CheckboxItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_48_END
### DropdownMenu.RadioItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_49_END
### DropdownMenu.ScrollAreaItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_50_END
### DropdownMenu.RootItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_51_END
### DropdownMenu.PortalItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_52_END
### DropdownMenu.TriggerItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_53_END
### DropdownMenu.ItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_54_END
### DropdownMenu.ItemIndicatorItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_55_END
### DropdownMenu.SubTriggerItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_56_END
### DropdownMenu.SubContentItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_57_END
### DropdownMenu.CheckboxIndicatorItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_58_END
### DropdownMenu.RadioIndicatorItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_59_END
### DropdownMenu.ViewportItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_60_END
### DropdownMenu.ContentItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_61_END
### DropdownMenu.GroupItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_62_END
### DropdownMenu.LabelItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_63_END
### DropdownMenu.SeparatorItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_64_END
### DropdownMenu.ShortcutItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_65_END
### DropdownMenu.CheckboxItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_66_END
### DropdownMenu.RadioItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_67_END
### DropdownMenu.ScrollAreaItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_68_END
### DropdownMenu.RootItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_69_END
### DropdownMenu.PortalItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_70_END
### DropdownMenu.TriggerItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_71_END
### DropdownMenu.ItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_72_END
### DropdownMenu.ItemIndicatorItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_73_END
### DropdownMenu.SubTriggerItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_74_END
### DropdownMenu.SubContentItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_75_END
### DropdownMenu.CheckboxIndicatorItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_76_END
### DropdownMenu.RadioIndicatorItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_77_END
### DropdownMenu.ViewportItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_78_END
### DropdownMenu.ContentItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_79_END
### DropdownMenu.GroupItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_80_END
### DropdownMenu.LabelItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_81_END
### DropdownMenu.SeparatorItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_82_END
### DropdownMenu.ShortcutItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_83_END
### DropdownMenu.CheckboxItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_84_END
### DropdownMenu.RadioItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_85_END
### DropdownMenu.ScrollAreaItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_86_END
### DropdownMenu.RootItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_87_END
### DropdownMenu.PortalItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_88_END
### DropdownMenu.TriggerItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_89_END
### DropdownMenu.ItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_90_END
### DropdownMenu.ItemIndicatorItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_91_END
### DropdownMenu.SubTriggerItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_92_END
### DropdownMenu.SubContentItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_93_END
### DropdownMenu.CheckboxIndicatorItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_94_END
### DropdownMenu.RadioIndicatorItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_95_END
### DropdownMenu.ViewportItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_96_END
### DropdownMenu.ContentItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_97_END
### DropdownMenu.GroupItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_98_END
### DropdownMenu.LabelItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_99_END
### DropdownMenu.SeparatorItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_100_END
### DropdownMenu.ShortcutItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_101_END
### DropdownMenu.CheckboxItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_102_END
### DropdownMenu.RadioItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_103_END
### DropdownMenu.ScrollAreaItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_104_END
### DropdownMenu.RootItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_105_END
### DropdownMenu.PortalItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_106_END
### DropdownMenu.TriggerItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_107_END
### DropdownMenu.ItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_108_END
### DropdownMenu.ItemIndicatorItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_109_END
### DropdownMenu.SubTriggerItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_110_END
### DropdownMenu.SubContentItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_111_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_112_END
### DropdownMenu.RadioIndicatorItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_113_END
### DropdownMenu.ViewportItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_114_END
### DropdownMenu.ContentItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_115_END
### DropdownMenu.GroupItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_116_END
### DropdownMenu.LabelItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_117_END
### DropdownMenu.SeparatorItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_118_END
### DropdownMenu.ShortcutItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_119_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_120_END
### DropdownMenu.RadioItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_121_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_122_END
### DropdownMenu.RootItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_123_END
### DropdownMenu.PortalItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_124_END
### DropdownMenu.TriggerItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_125_END
### DropdownMenu.ItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_126_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_127_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_128_END
### DropdownMenu.SubContentItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_129_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_130_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_131_END
### DropdownMenu.ViewportItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_132_END
### DropdownMenu.ContentItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_133_END
### DropdownMenu.GroupItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_134_END
### DropdownMenu.LabelItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_135_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_136_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_137_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_138_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_139_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_140_END
### DropdownMenu.RootItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_141_END
### DropdownMenu.PortalItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_142_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_143_END
### DropdownMenu.ItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_144_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_145_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANTRANSLATION_BLOCK_146_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_147_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_148_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_149_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_150_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_151_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_152_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_153_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_154_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_155_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_156_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_157_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_158_END
### DropdownMenu.RootItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_159_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_160_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_161_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_162_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_163_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_164_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_165_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_166_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_167_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_168_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_169_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_170_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_171_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_172_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_173_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_174_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_175_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_176_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_177_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_178_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_179_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_180_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_181_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_182_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_183_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_184_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_185_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_186_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_187_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_188_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_189_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_190_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_191_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_192_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_193_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_194_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_195_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_196_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_197_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_198_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_199_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_200_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_201_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_202_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_203_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_204_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_205_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_206_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_207_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_208_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_209_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_210_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_211_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_212_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_213_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_214_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_215_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_216_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_217_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_218_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_219_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_220_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_221_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_222_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_223_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_224_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_225_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_226_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_227_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_228_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_229_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_230_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_231_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_232_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_233_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_234_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_235_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_236_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_237_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_238_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_239_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_240_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_241_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_242_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_243_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_244_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_245_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_246_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_247_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_248_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_249_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_250_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_251_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_252_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_253_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_254_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_255_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_256_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_257_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_258_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_259_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_260_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_261_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_262_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_263_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_264_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_265_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_266_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_267_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_268_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_269_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_270_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_271_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_272_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_273_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_274_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_275_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_276_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_277_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_278_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_279_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_280_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_281_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_282_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_283_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_284_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_285_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_286_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_287_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_288_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_289_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_290_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_291_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_292_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_293_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_294_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_295_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_296_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_297_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_298_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_299_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_300_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_301_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_302_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_303_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_304_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_305_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_306_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_307_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_308_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_309_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_310_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_311_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_312_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_313_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_314_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_315_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_316_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_317_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_318_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_319_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_320_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_321_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_322_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_323_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_324_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_325_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_326_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_327_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_328_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_329_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_330_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_331_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_332_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_333_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_334_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_335_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_336_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_337_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_338_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_339_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_340_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_341_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_342_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_343_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_344_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_345_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_346_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_347_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_348_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_349_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_350_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_351_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_352_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_353_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_354_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_355_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_356_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_357_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_358_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_359_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_360_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_361_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_362_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_363_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_364_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_365_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_366_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_367_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_368_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_369_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_370_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_371_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_372_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_373_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_374_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_375_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_376_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_377_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_378_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_379_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_380_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_381_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_382_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_383_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_384_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_385_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANTRANSLATION_BLOCK_386_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_387_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_388_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_389_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_390_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_391_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_392_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_393_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_394_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_395_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_396_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_397_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_398_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_399_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_400_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_401_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_402_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_403_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_404_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_405_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_406_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_407_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_408_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_409_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_410_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_411_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_412_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_413_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_414_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_415_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_416_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_417_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_418_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_419_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_420_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_421_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_422_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_423_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_424_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_425_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_426_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_427_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_428_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_429_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_430_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_431_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_432_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_433_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_434_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_435_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_436_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_437_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_438_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_439_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_440_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_441_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_442_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_443_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_444_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_445_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_446_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_447_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_448_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_449_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_450_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_451_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_452_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_453_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_454_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_455_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_456_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_457_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_458_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_459_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_460_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_461_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_462_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_463_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_464_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_465_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_466_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_467_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_468_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_469_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_470_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_471_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_472_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_473_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_474_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_475_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_476_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_477_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_478_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_479_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_480_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_481_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_482_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_483_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_484_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_485_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_486_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_487_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_488_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_489_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_490_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_491_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_492_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_493_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_494_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_495_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_496_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_497_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_498_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_499_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_500_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_501_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_502_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_503_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_504_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_505_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_506_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_507_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_508_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_509_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_510_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_511_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_512_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_513_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_514_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_515_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_516_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_517_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_518_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_519_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_520_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_521_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_522_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_523_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_524_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_525_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_526_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_527_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_528_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_529_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_530_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_531_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_532_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_533_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_534_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_535_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_536_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_537_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_538_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_539_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_540_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_541_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_542_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_543_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_544_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_545_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_546_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_547_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_548_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_549_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_550_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_551_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_552_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_553_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_554_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_555_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_556_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_557_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_558_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_559_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_560_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_561_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_562_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_563_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_564_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_565_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_566_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_567_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_568_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_569_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_570_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_571_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_572_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_573_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_574_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_575_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_576_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_577_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_578_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_579_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_580_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_581_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_582_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_583_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_584_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_585_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_586_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_587_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_588_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_589_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_590_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_591_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_592_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_593_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_594_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_595_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_596_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_597_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_598_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_599_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_600_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_601_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_602_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_603_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_604_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_605_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_606_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_607_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_608_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_609_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_610_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_611_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_612_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_613_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_614_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_615_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_616_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_617_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_618_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_619_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_620_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_621_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_622_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_623_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_624_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_625_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_626_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_627_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_628_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_629_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_630_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_631_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_632_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_633_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_634_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_635_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_636_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_637_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_638_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_639_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_640_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_641_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_642_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_643_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_644_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_645_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_646_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_647_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_648_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_649_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_650_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_651_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_652_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_653_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_654_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_655_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_656_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_657_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_658_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_659_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_660_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_661_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_662_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_663_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_664_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_665_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_666_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_667_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_668_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_669_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_670_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_671_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_672_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_673_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_674_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_675_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_676_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_677_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_678_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_679_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_680_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_681_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_682_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_683_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_684_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_685_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_686_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_687_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_688_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_689_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_690_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_691_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_692_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_693_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_694_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_695_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_696_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_697_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_698_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_699_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_700_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_701_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_702_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_703_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_704_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_705_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_706_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_707_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_708_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_709_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_710_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_711_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_712_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_713_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_714_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_715_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_716_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_717_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_718_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_719_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_720_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_721_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_722_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_723_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_724_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_725_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_726_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_727_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_728_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_729_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_730_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_731_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_732_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_733_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_734_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_735_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_736_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_737_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_738_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_739_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_740_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_741_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_742_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_743_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_744_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_745_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_746_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_747_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_748_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_749_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_750_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_751_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_752_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_753_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_754_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_755_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_756_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_757_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_758_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_759_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_760_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_761_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_762_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_763_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_764_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_765_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_766_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_767_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_768_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_769_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_770_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_771_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_772_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_773_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_774_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_775_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_776_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_777_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_778_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_779_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_780_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_781_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_782_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_783_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_784_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_785_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_786_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_787_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_788_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_789_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_790_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_791_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_792_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_793_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_794_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_795_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_796_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_797_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_798_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_799_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_800_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_801_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_802_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_803_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_804_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_805_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_806_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_807_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_808_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_809_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_810_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_811_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_812_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_813_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_814_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_815_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_816_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_817_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_818_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_819_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_820_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_821_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_822_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_823_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_824_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_825_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_826_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_827_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_828_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_829_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_830_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_831_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_832_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_833_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_834_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_835_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_836_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_837_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_838_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_839_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_840_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_841_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_842_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_843_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_844_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_845_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_846_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_847_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_848_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_849_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_850_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_851_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_852_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_853_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_854_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_855_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_856_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_857_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_858_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_859_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_860_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_861_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_862_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_863_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_864_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_865_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_866_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_867_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_868_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_869_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_870_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_871_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_872_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_873_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_874_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_875_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_876_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_877_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_878_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_879_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_880_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_881_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_882_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_883_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_884_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_885_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_886_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_887_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_888_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_889_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_890_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_891_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_892_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_893_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_894_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_895_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_896_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_897_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_898_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_899_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_900_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_901_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_902_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_903_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_904_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_905_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_906_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_907_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_908_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_909_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_910_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_911_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_912_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_913_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_914_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_915_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_916_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_917_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_918_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_919_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_920_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_921_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_922_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_923_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_924_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_925_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_926_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_927_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_928_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_929_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_930_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_931_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_932_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_933_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_934_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_935_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_936_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_937_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_938_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_939_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_940_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_941_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_942_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_943_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_944_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_945_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_946_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_947_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_948_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_949_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_950_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_951_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_952_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_953_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_954_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_955_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_956_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_957_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_958_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_959_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_960_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_961_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_962_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_963_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_964_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_965_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_966_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_967_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_968_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_969_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_970_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_971_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_972_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_973_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_974_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_975_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_976_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_977_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_978_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_979_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_980_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_981_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_982_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_983_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_984_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_985_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_986_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_987_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_988_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_989_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_990_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_991_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_992_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_993_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_994_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_995_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_996_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_997_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_998_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_999_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_1000_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_1001_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1002_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1003_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1004_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_1005_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_1006_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1007_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_1008_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_1009_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_1010_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1011_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_1012_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_1013_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1014_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1015_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_1016_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_1017_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_1018_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_1019_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1020_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1021_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1022_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_1023_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_1024_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1025_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_1026_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_1027_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_1028_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1029_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_1030_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_1031_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1032_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1033_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_1034_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_1035_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_1036_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_1037_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1038_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1039_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1040_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_1041_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_1042_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1043_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_1044_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_1045_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_1046_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1047_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_1048_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_1049_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1050_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1051_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_1052_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_1053_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_1054_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_1055_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1056_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1057_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1058_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_1059_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_1060_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1061_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_1062_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_1063_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_1064_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1065_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_1066_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_1067_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1068_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1069_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_1070_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_1071_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_1072_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_1073_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1074_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1075_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1076_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_1077_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_1078_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1079_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_1080_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_1081_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_1082_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1083_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_1084_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_1085_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1086_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1087_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_1088_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_1089_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_1090_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_1091_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1092_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1093_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1094_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_1095_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_1096_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1097_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_1098_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_1099_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_1100_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1101_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_1102_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_1103_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1104_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1105_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_1106_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_1107_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_1108_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_1109_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1110_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1111_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1112_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_1113_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_1114_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1115_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_1116_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_1117_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_1118_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1119_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_1120_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_1121_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1122_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1123_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_1124_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_1125_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_1126_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_1127_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1128_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1129_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1130_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_1131_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_1132_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1133_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_1134_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_1135_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_1136_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1137_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_1138_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_1139_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1140_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1141_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_1142_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_1143_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_1144_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_1145_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1146_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a radio button item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1147_END
### DropdownMenu.ScrollAreaItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1148_END
### DropdownMenu.RootItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to wrap all the other DropdownMenu components. It is responsible for managing the open/closed state of the menu.
GRAVITY_TRANSLATION_BLOCK_1149_END
### DropdownMenu.PortalItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the dropdown menu content in a portal, which can be useful for managing stacking order and accessibility.
GRAVITY_TRANSLATION_BLOCK_1150_END
### DropdownMenu.TriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an item that triggers another dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1151_END
### DropdownMenu.ItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a standard menu item.
GRAVITY_TRANSLATION_BLOCK_1152_END
### DropdownMenu.ItemIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checked or selected items.
GRAVITY_TRANSLATION_BLOCK_1153_END
### DropdownMenu.SubTriggerItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a submenu trigger item.
GRAVITY_TRANSLATION_BLOCK_1154_END
### DropdownMenu.SubContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of a submenu.
GRAVITY_TRANSLATION_BLOCK_1155_END
### DropdownMenu.CheckboxIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for checkbox items.
GRAVITY_TRANSLATION_BLOCK_1156_END
### DropdownMenu.RadioIndicatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render an indicator for radio button items.
GRAVITY_TRANSLATION_BLOCK_1157_END
### DropdownMenu.ViewportItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the viewport of the scrollable area within the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1158_END
### DropdownMenu.ContentItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render the content of the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1159_END
### DropdownMenu.GroupItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to group related menu items.
GRAVITY_TRANSLATION_BLOCK_1160_END
### DropdownMenu.LabelItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a label for a group of menu items.
GRAVITY_TRANSLATION_BLOCK_1161_END
### DropdownMenu.SeparatorItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a separator between menu items.
GRAVITY_TRANSLATION_BLOCK_1162_END
### DropdownMenu.ShortcutItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a keyboard shortcut next to a menu item.
GRAVITY_TRANSLATION_BLOCK_1163_END
### DropdownMenu.CheckboxItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItemItem

This component is used to render a checkbox item in the dropdown menu.
GRAVITY_TRANSLATION_BLOCK_1164_END
### DropdownMenu.RadioItemItemItemItemItemItemItemItemItem

| Name         | Beschreibung                                                                                                                            |                      Typ                      | Standardwert |
| :----------- | :-------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :----------: |
| `text`       | Inhalt des Menüelements.                                                                                                                |               `React.ReactNode`                |              |
| `action`     | Klick-Handler für Menüelemente. Er erhält Parameter von der übergeordneten Dropdown-Menükomponente (sowohl `event` als auch `data`).       | `(event: React.MouseEvent, data: any) => void` |              |
| `iconStart`  | Symbol des Menüelements vor dem Inhalt.                                                                                                 |               `React.ReactNode`                |              |
| `iconEnd`    | Symbol des Menüelements nach dem Inhalt. Wird ignoriert, wenn das Element ein Untermenü hat.                                            |               `React.ReactNode`                |              |
| `hidden`     | Bestimmt, ob das Element ausgeblendet wird.                                                                                            |                   `boolean`                    |              |
| `disabled`   | Bestimmt, ob das Element deaktiviert ist.                                                                                              |                   `boolean`                    |              |
| `href`       | Ein Menüelement mit dieser Eigenschaft wird zu einem Link zur angegebenen Stelle.                                                       |                    `string`                    |              |
| `target`     | Entspricht dem `target`-Attribut des `<a>`-Tags.                                                                                       |                    `string`                    |              |
| `rel`        | Entspricht dem `rel`-Attribut des `<a>`-Tags.                                                                                          |                    `string`                    |              |
| `extraProps` | Zusätzliche Eigenschaften des Menüelements.                                                                                           |                    `object`                    |              |
| `title`      | Tooltip-Text.                                                                                                                           |                    `string`                    |              |
| `className`  | Wert des `class`-HTML-Attributs.                                                                                                        |                    `string`                    |              |
| `items`      | Untermenüelemente.                                                                                                                      |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |              |
| `popupProps` | Eigenschaften des Untermenü-Popups.                                                                                                     |                    `string`                    |              |
| `path`       | Pfad der Indizes von der Wurzel bis zum aktuellen Element.                                                                              |                   `number[]`                   |              |
| `closeMenu`  | Benutzerdefinierter `closeMenu`-Callback. Er kann anstelle des Schließens des Hauptmenüs aufgerufen werden und zum Schließen von Untermenüs vor dem Hauptmenü verwendet werden. |                  `() => void`                  |              |

### SwitcherProps

| Name        | Description                                                              |     Type     |
| :---------- | :----------------------------------------------------------------------- | :----------: |
| `onClick`   | Wird aufgerufen, wenn der Schalter angeklickt wird.                       | `() => void` |
| `onKeyDown` | Wird aufgerufen, wenn der Schalter fokussiert ist und eine Aktionstaste gedrückt wird. | `() => void` |