Die Dropdown-Menü-Komponente bietet Gruppierung von Elementen, Untermenüs und einen anpassbaren Schalter. Die Dropdown-Menü-Elemente werden mit der `items`-Eigenschaft konfiguriert. Standardmäßig ist der Menüschalter ein Button mit dem Ellipsen-Symbol (**⋯**), der mit der `renderSwitcher`-Eigenschaft überschrieben werden kann.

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

Die `items`-Eigenschaft eines einzelnen Menüelements fügt verschachtelte Unterelemente zu diesem Element hinzu.

Menüelemente mit Untermenüs erhalten die folgenden zusätzlichen Klassennamen, um zusätzliche Stile zu ermöglichen:

- `.g-dropdown-menu-legacy__menu-item_with-submenu`: Für Elemente mit mehr als einem verschachtelten Element.
- `.g-dropdown-menu-legacy__menu-item_active-parent`: Für das Element, dessen Untermenü gerade geöffnet ist.

GRAVITY_TRANSLATION_BLOCK_5_END

GRAVITY_TRANSLATION_BLOCK_6_END

## Benutzerdefinierter Menüschalter

Um den Menüschalter zu konfigurieren, verwenden Sie die `renderSwitcher`-Eigenschaft. Dies kann jede Funktion sein, die eine React-Komponente zurückgibt (oder `(props: SwitcherProps) => React.ReactNode` in TypeScript-Begriffen, siehe [`SwitcherProps`](#switcherprops) unten). Standardmäßig ist der Menüschalter ein Button mit dem Ellipsen-Symbol (**⋯**).

GRAVITY_TRANSLATION_BLOCK_7_END

GRAVITY_TRANSLATION_BLOCK_8_END

Das obige Beispiel ist vereinfacht, um die Idee eines anpassbaren Menüschalters zu demonstrieren. In einer realen Anwendung wird generell empfohlen, dass der klickbare Menüschalter eine Komponente ist, die mit der Tastatur und anderen assistiven Technologien zugänglich ist, wie z. B. ein Button.

## Benutzerdefinierte Symbole

Sie können benutzerdefinierte Symbole zu einem `DropdownMenu`-Element hinzufügen, indem Sie die Eigenschaften `iconStart` oder `iconEnd` verwenden. Standardmäßig werden die `DropdownMenu`-Elemente ohne Symbole geliefert.

Sie können das Symbol des Menüschalters mit den `renderSwitcher`-Eigenschaften des `DropdownMenu` ändern. Standardmäßig ist der Menüschalter ein Button mit dem Ellipsen-Symbol (**⋯**).

GRAVITY_TRANSLATION_BLOCK_9_END

GRAVITY_TRANSLATION_BLOCK_10_END

## Eigenschaften

| Name                       | Beschreibung                                                                                               |                        Typ                        |    Standard    |
| :------------------------- | :--------------------------------------------------------------------------------------------------------- | :------------------------------------------------: | :------------: |
| `items`                    | Array von Elementen. Verschachtelte Arrays von Elementen stellen visuell getrennte Gruppen dar.           | `(DropdownMenuItem \| DropdownMenuItem[])[] \| []` |                |
| `data`                     | Eine Nutzlast, die an die Aktionen übergeben wird, die vom Menü aus aufgerufen werden. (Dies kann für Kontextmenüs nützlich sein.) |                       `any`                        |                |
| `icon`                     | Symbol des Standard-`switcher`.                                                                            |                 `React.ReactNode`                  | Ellipsis-Symbol |
| `size`                     | Gilt sowohl für den Standard-`switcher` als auch für das Menü.                                             |            `'s' \| 'm' \| 'l' \| 'xl'`             |     `'m'`     |
| `disabled`                 | Wenn diese Eigenschaft auf `true` gesetzt ist, wird die `switcher`-Schaltfläche deaktiviert und das Menü kann nicht geöffnet werden. |                     `boolean`                      |                |
| `renderSwitcher`           | Renderfunktion für die Menü-Umschaltsteuerung.                                                             |                 `React.ReactNode`                  |                |
| `switcherWrapperClassName` | Wert für die `className`-Eigenschaft der übergeordneten Komponente des `switcher`.                         |                      `string`                      |                |
| `defaultSwitcherProps`     | Standard-`switcher`-Eigenschaften.                                                                         |                   `ButtonProps`                    |                |
| `defaultSwitcherClassName` | Wert für die `className`-Eigenschaft des Standard-`switcher`.                                              |                      `string`                      |                |
| `menuProps`                | Überschreibt die Standardeigenschaften des Dropdown-Menü-Popups.                                           |                    `MenuProps`                     |                |
| `popupProps`               | Überschreibt die Standard-Popup-Eigenschaften.                                                             |                    `PopupProps`                    |                |
| `open`                     | Steuert die Sichtbarkeit des Dropdown-Menüs.                                                               |                     `boolean`                      |                |
| `onOpenToggle`             | Wird aufgerufen, wenn das Menü geöffnet oder geschlossen wird.                                             |                    `() => void`                    |                |
| `onSwitcherClick`          | Wird aufgerufen, wenn der `switcher` angeklickt wird.                                                      |       `React.MouseEventHandler<HTMLElement>`       |                |
| `hideOnScroll`             | Gibt an, ob das Menü beim Scrollen eines übergeordneten Elements ausgeblendet werden soll.               |                     `boolean`                      |    `true`     |
| `children`                 | Benutzerdefinierter Inhalt im Menü-Popup.                                                                 |                 `React.ReactNode`                  |                |

### DropdownMenuItem

Dieser Typ beschreibt einzelne Dropdown-Menüelemente.
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This component renders a menu that can be triggered by a button or other element.

It is a wrapper around the [React Aria Dropdown](https://react-aria.com/docs/dropdown) component.
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenu.Trigger

This component is used to render the element that will trigger the dropdown menu.

It is a wrapper around the [React Aria Dropdown.Trigger](https://react-aria.com/docs/dropdown#trigger) component.
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu.Content

This component is used to render the dropdown menu itself.

It is a wrapper around the [React Aria Dropdown.Content](https://react-aria.com/docs/dropdown#content) component.
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.Item

This component is used to render individual items within the dropdown menu.

It is a wrapper around the [React Aria Dropdown.Item](https://react-aria.com/docs/dropdown#item) component.
GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.CheckboxItem

This component is used to render a checkbox item within the dropdown menu.

It is a wrapper around the [React Aria Dropdown.CheckboxItem](https://react-aria.com/docs/dropdown#checkboxitem) component.
GRAVITY_TRANSLATION_BLOCK_6_END
### DropdownMenu.RadioItem

This component is used to render a radio button item within the dropdown menu.

It is a wrapper around the [React Aria Dropdown.RadioItem](https://react-aria.com/docs/dropdown#radioitem) component.
GRAVITY_TRANSLATION_BLOCK_7_END
### DropdownMenu.Separator

This component is used to render a separator line within the dropdown menu.

It is a wrapper around the [React Aria Dropdown.Separator](https://react-aria.com/docs/dropdown#separator) component.
GRAVITY_TRANSLATION_BLOCK_8_END
### DropdownMenu.Label

This component is used to render a label within the dropdown menu.

It is a wrapper around the [React Aria Dropdown.Label](https://react-aria.com/docs/dropdown#label) component.
GRAVITY_TRANSLATION_BLOCK_9_END
### DropdownMenu.Group

This component is used to group items within the dropdown menu.

It is a wrapper around the [React Aria Dropdown.Group](https://react-aria.com/docs/dropdown#group) component.
GRAVITY_TRANSLATION_BLOCK_10_END
### DropdownMenu.SubTrigger

This component is used to render a trigger for a submenu within the dropdown menu.

It is a wrapper around the [React Aria Dropdown.SubTrigger](https://react-aria.com/docs/dropdown#subtrigger) component.
GRAVITY_TRANSLATION_BLOCK_11_END
### DropdownMenu.SubContent

This component is used to render the content of a submenu within the dropdown menu.

It is a wrapper around the [React Aria Dropdown.SubContent](https://react-aria.com/docs/dropdown#subcontent) component.
GRAVITY_TRANSLATION_BLOCK_12_END
### DropdownMenu.Sub

This component is used to group a submenu trigger and its content.

It is a wrapper around the [React Aria Dropdown.Sub](https://react-aria.com/docs/dropdown#sub) component.
GRAVITY_TRANSLATION_BLOCK_13_END
### DropdownMenu.Section

This component is used to group items within the dropdown menu.

It is a wrapper around the [React Aria Dropdown.Section](https://react-aria.com/docs/dropdown#section) component.
GRAVITY_TRANSLATION_BLOCK_14_END
### DropdownMenu.Root

This component is used to wrap all the other DropdownMenu components.

It is a wrapper around the [React Aria Dropdown](https://react-aria.com/docs/dropdown#root) component.
GRAVITY_TRANSLATION_BLOCK_15_END
### DropdownMenu.Portal

This component is used to render the dropdown menu in a portal.

It is a wrapper around the [React Aria Dropdown.Portal](https://react-aria.com/docs/dropdown#portal) component.
GRAVITY_TRANSLATION_BLOCK_16_END
### DropdownMenu.TriggerItem

This component is used to render an item that triggers a submenu within the dropdown menu.

It is a wrapper around the [React Aria Dropdown.TriggerItem](https://react-aria.com/docs/dropdown#triggeritem) component.
GRAVITY_TRANSLATION_BLOCK_17_END
### DropdownMenu.NestedTrigger

This component is used to render a trigger for a nested submenu within the dropdown menu.

It is a wrapper around the [React Aria Dropdown.NestedTrigger](https://react-aria.com/docs/dropdown#nestedtrigger) component.
GRAVITY_TRANSLATION_BLOCK_18_END
### DropdownMenu.NestedContent

This component is used to render the content of a nested submenu within the dropdown menu.

It is a wrapper around the [React Aria Dropdown.NestedContent](https://react-aria.com/docs/dropdown#nestedcontent) component.
GRAVITY_TRANSLATION_BLOCK_19_END
### DropdownMenu.Nested

This component is used to group a nested submenu trigger and its content.

It is a wrapper around the [React Aria Dropdown.Nested](https://react-aria.com/docs/dropdown#nested) component.
GRAVITY_TRANSLATION_BLOCK_20_END
### DropdownMenu.Arrow

This component is used to render an arrow pointing to the trigger element.

It is a wrapper around the [React Aria Dropdown.Arrow](https://react-aria.com/docs/dropdown#arrow) component.
GRAVITY_TRANSLATION_BLOCK_21_END
### DropdownMenu.Indicator

This component is used to render an indicator for submenu items.

It is a wrapper around the [React Aria Dropdown.Indicator](https://react-aria.com/docs/dropdown#indicator) component.
GRAVITY_TRANSLATION_BLOCK_22_END
### DropdownMenu.Checkbox

This component is used to render a checkbox within a `CheckboxItem`.

It is a wrapper around the [React Aria Dropdown.Checkbox](https://react-aria.com/docs/dropdown#checkbox) component.
GRAVITY_TRANSLATION_BLOCK_23_END
### DropdownMenu.Radio

This component is used to render a radio button within a `RadioItem`.

It is a wrapper around the [React Aria Dropdown.Radio](https://react-aria.com/docs/dropdown#radio) component.
GRAVITY_TRANSLATION_BLOCK_24_END
### DropdownMenu.RadioGroup

This component is used to group radio button items within the dropdown menu.

It is a wrapper around the [React Aria Dropdown.RadioGroup](https://react-aria.com/docs/dropdown#radiogroup) component.
GRAVITY_TRANSLATION_BLOCK_25_END
### DropdownMenu.Collection

This component is used to render a collection of items within the dropdown menu.

It is a wrapper around the [React Aria Dropdown.Collection](https://react-aria.com/docs/dropdown#collection) component.
GRAVITY_TRANSLATION_BLOCK_26_END
### DropdownMenu.Breadcrumbs

This component is used to render breadcrumbs within the dropdown menu.

It is a wrapper around the [React Aria Dropdown.Breadcrumbs](https://react-aria.com/docs/dropdown#breadcrumbs) component.
GRAVITY_TRANSLATION_BLOCK_27_END
### DropdownMenu.BreadcrumbItem

This component is used to render an individual breadcrumb item within the dropdown menu.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItem](https://react-aria.com/docs/dropdown#breadcrumbitem) component.
GRAVITY_TRANSLATION_BLOCK_28_END
### DropdownMenu.BreadcrumbSeparator

This component is used to render a separator between breadcrumb items.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparator](https://react-aria.com/docs/dropdown#breadcrumbseparator) component.
GRAVITY_TRANSLATION_BLOCK_29_END
### DropdownMenu.BreadcrumbCurrent

This component is used to render the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrent](https://react-aria.com/docs/dropdown#breadcrumbcurrent) component.
GRAVITY_TRANSLATION_BLOCK_30_END
### DropdownMenu.BreadcrumbHome

This component is used to render the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHome](https://react-aria.com/docs/dropdown#breadcrumbhome) component.
GRAVITY_TRANSLATION_BLOCK_31_END
### DropdownMenu.BreadcrumbEllipsis

This component is used to render an ellipsis for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsis](https://react-aria.com/docs/dropdown#breadcrumbellipsis) component.
GRAVITY_TRANSLATION_BLOCK_32_END
### DropdownMenu.BreadcrumbSeparatorIcon

This component is used to render an icon for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorIcon](https://react-aria.com/docs/dropdown#breadcrumbseparatoricon) component.
GRAVITY_TRANSLATION_BLOCK_33_END
### DropdownMenu.BreadcrumbHomeIcon

This component is used to render an icon for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeIcon](https://react-aria.com/docs/dropdown#breadcrumbhomeicon) component.
GRAVITY_TRANSLATION_BLOCK_34_END
### DropdownMenu.BreadcrumbEllipsisIcon

This component is used to render an icon for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisIcon](https://react-aria.com/docs/dropdown#breadcrumbellipsisicon) component.
GRAVITY_TRANSLATION_BLOCK_35_END
### DropdownMenu.BreadcrumbCurrentIcon

This component is used to render an icon for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentIcon](https://react-aria.com/docs/dropdown#breadcrumbcurrenticon) component.
GRAVITY_TRANSLATION_BLOCK_36_END
### DropdownMenu.BreadcrumbItemIcon

This component is used to render an icon for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemIcon](https://react-aria.com/docs/dropdown#breadcrumbitemicon) component.
GRAVITY_TRANSLATION_BLOCK_37_END
### DropdownMenu.BreadcrumbSeparatorText

This component is used to render text for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorText](https://react-aria.com/docs/dropdown#breadcrumbseparatortext) component.
GRAVITY_TRANSLATION_BLOCK_38_END
### DropdownMenu.BreadcrumbHomeText

This component is used to render text for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeText](https://react-aria.com/docs/dropdown#breadcrumbhometext) component.
GRAVITY_TRANSLATION_BLOCK_39_END
### DropdownMenu.BreadcrumbEllipsisText

This component is used to render text for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisText](https://react-aria.com/docs/dropdown#breadcrumbellipsistext) component.
GRAVITY_TRANSLATION_BLOCK_40_END
### DropdownMenu.BreadcrumbCurrentText

This component is used to render text for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentText](https://react-aria.com/docs/dropdown#breadcrumbcurrenttext) component.
GRAVITY_TRANSLATION_BLOCK_41_END
### DropdownMenu.BreadcrumbItemText

This component is used to render text for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemText](https://react-aria.com/docs/dropdown#breadcrumbitemtext) component.
GRAVITY_TRANSLATION_BLOCK_42_END
### DropdownMenu.BreadcrumbSeparatorLabel

This component is used to render a label for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorLabel](https://react-aria.com/docs/dropdown#breadcrumbseparatorlabel) component.
GRAVITY_TRANSLATION_BLOCK_43_END
### DropdownMenu.BreadcrumbHomeLabel

This component is used to render a label for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeLabel](https://react-aria.com/docs/dropdown#breadcrumbhomelabel) component.
GRAVITY_TRANSLATION_BLOCK_44_END
### DropdownMenu.BreadcrumbEllipsisLabel

This component is used to render a label for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisLabel](https://react-aria.com/docs/dropdown#breadcrumbellipsislabel) component.
GRAVITY_TRANSLATION_BLOCK_45_END
### DropdownMenu.BreadcrumbCurrentLabel

This component is used to render a label for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentLabel](https://react-aria.com/docs/dropdown#breadcrumbcurrentlabel) component.
GRAVITY_TRANSLATION_BLOCK_46_END
### DropdownMenu.BreadcrumbItemLabel

This component is used to render a label for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemLabel](https://react-aria.com/docs/dropdown#breadcrumbitemlabel) component.
GRAVITY_TRANSLATION_BLOCK_47_END
### DropdownMenu.BreadcrumbSeparatorDescription

This component is used to render a description for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorDescription](https://react-aria.com/docs/dropdown#breadcrumbseparatordescription) component.
GRAVITY_TRANSLATION_BLOCK_48_END
### DropdownMenu.BreadcrumbHomeDescription

This component is used to render a description for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeDescription](https://react-aria.com/docs/dropdown#breadcrumbhomedescription) component.
GRAVITY_TRANSLATION_BLOCK_49_END
### DropdownMenu.BreadcrumbEllipsisDescription

This component is used to render a description for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisDescription](https://react-aria.com/docs/dropdown#breadcrumbellipsisdescription) component.
GRAVITY_TRANSLATION_BLOCK_50_END
### DropdownMenu.BreadcrumbCurrentDescription

This component is used to render a description for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentDescription](https://react-aria.com/docs/dropdown#breadcrumbcurrentdescription) component.
GRAVITY_TRANSLATION_BLOCK_51_END
### DropdownMenu.BreadcrumbItemDescription

This component is used to render a description for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemDescription](https://react-aria.com/docs/dropdown#breadcrumbitemdescription) component.
GRAVITY_TRANSLATION_BLOCK_52_END
### DropdownMenu.BreadcrumbSeparatorAriaLabel

This component is used to render an ARIA label for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorAriaLabel](https://react-aria.com/docs/dropdown#breadcrumbseparatorarialabel) component.
GRAVITY_TRANSLATION_BLOCK_53_END
### DropdownMenu.BreadcrumbHomeAriaLabel

This component is used to render an ARIA label for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeAriaLabel](https://react-aria.com/docs/dropdown#breadcrumbhomearialabel) component.
GRAVITY_TRANSLATION_BLOCK_54_END
### DropdownMenu.BreadcrumbEllipsisAriaLabel

This component is used to render an ARIA label for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisAriaLabel](https://react-aria.com/docs/dropdown#breadcrumbellipsisarialabel) component.
GRAVITY_TRANSLATION_BLOCK_55_END
### DropdownMenu.BreadcrumbCurrentAriaLabel

This component is used to render an ARIA label for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentAriaLabel](https://react-aria.com/docs/dropdown#breadcrumbcurrentarialabel) component.
GRAVITY_TRANSLATION_BLOCK_56_END
### DropdownMenu.BreadcrumbItemAriaLabel

This component is used to render an ARIA label for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemAriaLabel](https://react-aria.com/docs/dropdown#breadcrumbitemarialabel) component.
GRAVITY_TRANSLATION_BLOCK_57_END
### DropdownMenu.BreadcrumbSeparatorRole

This component is used to render a role for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorRole](https://react-aria.com/docs/dropdown#breadcrumbseparatorrole) component.
GRAVITY_TRANSLATION_BLOCK_58_END
### DropdownMenu.BreadcrumbHomeRole

This component is used to render a role for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeRole](https://react-aria.com/docs/dropdown#breadcrumbhomerole) component.
GRAVITY_TRANSLATION_BLOCK_59_END
### DropdownMenu.BreadcrumbEllipsisRole

This component is used to render a role for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisRole](https://react-aria.com/docs/dropdown#breadcrumbellipsisrole) component.
GRAVITY_TRANSLATION_BLOCK_60_END
### DropdownMenu.BreadcrumbCurrentRole

This component is used to render a role for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentRole](https://react-aria.com/docs/dropdown#breadcrumbcurrentrole) component.
GRAVITY_TRANSLATION_BLOCK_61_END
### DropdownMenu.BreadcrumbItemRole

This component is used to render a role for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemRole](https://react-aria.com/docs/dropdown#breadcrumbitemrole) component.
GRAVITY_TRANSLATION_BLOCK_62_END
### DropdownMenu.BreadcrumbSeparatorTabindex

This component is used to render a tabindex for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorTabindex](https://react-aria.com/docs/dropdown#breadcrumbseparatort tabindex) component.
GRAVITY_TRANSLATION_BLOCK_63_END
### DropdownMenu.BreadcrumbHomeTabindex

This component is used to render a tabindex for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeTabindex](https://react-aria.com/docs/dropdown#breadcrumbhomet tabindex) component.
GRAVITY_TRANSLATION_BLOCK_64_END
### DropdownMenu.BreadcrumbEllipsisTabindex

This component is used to render a tabindex for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisTabindex](https://react-aria.com/docs/dropdown#breadcrumbellipsist tabindex) component.
GRAVITY_TRANSLATION_BLOCK_65_END
### DropdownMenu.BreadcrumbCurrentTabindex

This component is used to render a tabindex for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentTabindex](https://react-aria.com/docs/dropdown#breadcrumbcurrentt tabindex) component.
GRAVITY_TRANSLATION_BLOCK_66_END
### DropdownMenu.BreadcrumbItemTabindex

This component is used to render a tabindex for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemTabindex](https://react-aria.com/docs/dropdown#breadcrumbitemt tabindex) component.
GRAVITY_TRANSLATION_BLOCK_67_END
### DropdownMenu.BreadcrumbSeparatorHref

This component is used to render an href for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorHref](https://react-aria.com/docs/dropdown#breadcrumbseparatorhref) component.
GRAVITY_TRANSLATION_BLOCK_68_END
### DropdownMenu.BreadcrumbHomeHref

This component is used to render an href for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeHref](https://react-aria.com/docs/dropdown#breadcrumbhomehref) component.
GRAVITY_TRANSLATION_BLOCK_69_END
### DropdownMenu.BreadcrumbEllipsisHref

This component is used to render an href for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisHref](https://react-aria.com/docs/dropdown#breadcrumbellipsishref) component.
GRAVITY_TRANSLATION_BLOCK_70_END
### DropdownMenu.BreadcrumbCurrentHref

This component is used to render an href for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentHref](https://react-aria.com/docs/dropdown#breadcrumbcurrenthref) component.
GRAVITY_TRANSLATION_BLOCK_71_END
### DropdownMenu.BreadcrumbItemHref

This component is used to render an href for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemHref](https://react-aria.com/docs/dropdown#breadcrumbitemhref) component.
GRAVITY_TRANSLATION_BLOCK_72_END
### DropdownMenu.BreadcrumbSeparatorTarget

This component is used to render a target for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorTarget](https://react-aria.com/docs/dropdown#breadcrumbseparatortarget) component.
GRAVITY_TRANSLATION_BLOCK_73_END
### DropdownMenu.BreadcrumbHomeTarget

This component is used to render a target for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeTarget](https://react-aria.com/docs/dropdown#breadcrumbhometarget) component.
GRAVITY_TRANSLATION_BLOCK_74_END
### DropdownMenu.BreadcrumbEllipsisTarget

This component is used to render a target for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisTarget](https://react-aria.com/docs/dropdown#breadcrumbellipsistarget) component.
GRAVITY_TRANSLATION_BLOCK_75_END
### DropdownMenu.BreadcrumbCurrentTarget

This component is used to render a target for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentTarget](https://react-aria.com/docs/dropdown#breadcrumbcurrenttarget) component.
GRAVITY_TRANSLATION_BLOCK_76_END
### DropdownMenu.BreadcrumbItemTarget

This component is used to render a target for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemTarget](https://react-aria.com/docs/dropdown#breadcrumbitemtarget) component.
GRAVITY_TRANSLATION_BLOCK_77_END
### DropdownMenu.BreadcrumbSeparatorRel

This component is used to render a rel for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorRel](https://react-aria.com/docs/dropdown#breadcrumbseparatorrel) component.
GRAVITY_TRANSLATION_BLOCK_78_END
### DropdownMenu.BreadcrumbHomeRel

This component is used to render a rel for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeRel](https://react-aria.com/docs/dropdown#breadcrumbhomerel) component.
GRAVITY_TRANSLATION_BLOCK_79_END
### DropdownMenu.BreadcrumbEllipsisRel

This component is used to render a rel for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisRel](https://react-aria.com/docs/dropdown#breadcrumbellipsisrel) component.
GRAVITY_TRANSLATION_BLOCK_80_END
### DropdownMenu.BreadcrumbCurrentRel

This component is used to render a rel for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentRel](https://react-aria.com/docs/dropdown#breadcrumbcurrentrel) component.
GRAVITY_TRANSLATION_BLOCK_81_END
### DropdownMenu.BreadcrumbItemRel

This component is used to render a rel for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemRel](https://react-aria.com/docs/dropdown#breadcrumbitemrel) component.
GRAVITY_TRANSLATION_BLOCK_82_END
### DropdownMenu.BreadcrumbSeparatorDownload

This component is used to render a download attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorDownload](https://react-aria.com/docs/dropdown#breadcrumbseparatordownload) component.
GRAVITY_TRANSLATION_BLOCK_83_END
### DropdownMenu.BreadcrumbHomeDownload

This component is used to render a download attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeDownload](https://react-aria.com/docs/dropdown#breadcrumbhomedownload) component.
GRAVITY_TRANSLATION_BLOCK_84_END
### DropdownMenu.BreadcrumbEllipsisDownload

This component is used to render a download attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisDownload](https://react-aria.com/docs/dropdown#breadcrumbellipsisdownload) component.
GRAVITY_TRANSLATION_BLOCK_85_END
### DropdownMenu.BreadcrumbCurrentDownload

This component is used to render a download attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentDownload](https://react-aria.com/docs/dropdown#breadcrumbcurrentdownload) component.
GRAVITY_TRANSLATION_BLOCK_86_END
### DropdownMenu.BreadcrumbItemDownload

This component is used to render a download attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemDownload](https://react-aria.com/docs/dropdown#breadcrumbitemdownload) component.
GRAVITY_TRANSLATION_BLOCK_87_END
### DropdownMenu.BreadcrumbSeparatorPing

This component is used to render a ping attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorPing](https://react-aria.com/docs/dropdown#breadcrumbseparatorping) component.
GRAVITY_TRANSLATION_BLOCK_88_END
### DropdownMenu.BreadcrumbHomePing

This component is used to render a ping attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomePing](https://react-aria.com/docs/dropdown#breadcrumbhomeping) component.
GRAVITY_TRANSLATION_BLOCK_89_END
### DropdownMenu.BreadcrumbEllipsisPing

This component is used to render a ping attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisPing](https://react-aria.com/docs/dropdown#breadcrumbellipsisping) component.
GRAVITY_TRANSLATION_BLOCK_90_END
### DropdownMenu.BreadcrumbCurrentPing

This component is used to render a ping attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentPing](https://react-aria.com/docs/dropdown#breadcrumbcurrentping) component.
GRAVITY_TRANSLATION_BLOCK_91_END
### DropdownMenu.BreadcrumbItemPing

This component is used to render a ping attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemPing](https://react-aria.com/docs/dropdown#breadcrumbitemping) component.
GRAVITY_TRANSLATION_BLOCK_92_END
### DropdownMenu.BreadcrumbSeparatorReferrerPolicy

This component is used to render a referrerpolicy attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorReferrerPolicy](https://react-aria.com/docs/dropdown#breadcrumbseparator referrerpolicy) component.
GRAVITY_TRANSLATION_BLOCK_93_END
### DropdownMenu.BreadcrumbHomeReferrerPolicy

This component is used to render a referrerpolicy attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeReferrerPolicy](https://react-aria.com/docs/dropdown#breadcrumbhomereferrerpolicy) component.
GRAVITY_TRANSLATION_BLOCK_94_END
### DropdownMenu.BreadcrumbEllipsisReferrerPolicy

This component is used to render a referrerpolicy attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisReferrerPolicy](https://react-aria.com/docs/dropdown#breadcrumbellipsis referrerpolicy) component.
GRAVITY_TRANSLATION_BLOCK_95_END
### DropdownMenu.BreadcrumbCurrentReferrerPolicy

This component is used to render a referrerpolicy attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentReferrerPolicy](https://react-aria.com/docs/dropdown#breadcrumbcurrent referrerpolicy) component.
GRAVITY_TRANSLATION_BLOCK_96_END
### DropdownMenu.BreadcrumbItemReferrerPolicy

This component is used to render a referrerpolicy attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemReferrerPolicy](https://react-aria.com/docs/dropdown#breadcrumbitem referrerpolicy) component.
GRAVITY_TRANSLATION_BLOCK_97_END
### DropdownMenu.BreadcrumbSeparatorCrossOrigin

This component is used to render a crossorigin attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorCrossOrigin](https://react-aria.com/docs/dropdown#breadcrumbseparatorcrossorigin) component.
GRAVITY_TRANSLATION_BLOCK_98_END
### DropdownMenu.BreadcrumbHomeCrossOrigin

This component is used to render a crossorigin attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeCrossOrigin](https://react-aria.com/docs/dropdown#breadcrumbhomecrossorigin) component.
GRAVITY_TRANSLATION_BLOCK_99_END
### DropdownMenu.BreadcrumbEllipsisCrossOrigin

This component is used to render a crossorigin attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisCrossOrigin](https://react-aria.com/docs/dropdown#breadcrumbellipsiscrossorigin) component.
GRAVITY_TRANSLATION_BLOCK_100_END
### DropdownMenu.BreadcrumbCurrentCrossOrigin

This component is used to render a crossorigin attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentCrossOrigin](https://react-aria.com/docs/dropdown#breadcrumbcurrentcrossorigin) component.
GRAVITY_TRANSLATION_BLOCK_101_END
### DropdownMenu.BreadcrumbItemCrossOrigin

This component is used to render a crossorigin attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemCrossOrigin](https://react-aria.com/docs/dropdown#breadcrumbitemcrossorigin) component.
GRAVITY_TRANSLATION_BLOCK_102_END
### DropdownMenu.BreadcrumbSeparatorIntegrity

This component is used to render an integrity attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorIntegrity](https://react-aria.com/docs/dropdown#breadcrumbseparatorintegrity) component.
GRAVITY_TRANSLATION_BLOCK_103_END
### DropdownMenu.BreadcrumbHomeIntegrity

This component is used to render an integrity attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeIntegrity](https://react-aria.com/docs/dropdown#breadcrumbhomeintegrity) component.
GRAVITY_TRANSLATION_BLOCK_104_END
### DropdownMenu.BreadcrumbEllipsisIntegrity

This component is used to render an integrity attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisIntegrity](https://react-aria.com/docs/dropdown#breadcrumbellipsisintegrity) component.
GRAVITY_TRANSLATION_BLOCK_105_END
### DropdownMenu.BreadcrumbCurrentIntegrity

This component is used to render an integrity attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentIntegrity](https://react-aria.com/docs/dropdown#breadcrumbcurrentintegrity) component.
GRAVITY_TRANSLATION_BLOCK_106_END
### DropdownMenu.BreadcrumbItemIntegrity

This component is used to render an integrity attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemIntegrity](https://react-aria.com/docs/dropdown#breadcrumbitemintegrity) component.
GRAVITY_TRANSLATION_BLOCK_107_END
### DropdownMenu.BreadcrumbSeparatorNonce

This component is used to render a nonce attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorNonce](https://react-aria.com/docs/dropdown#breadcrumbseparatornonce) component.
GRAVITY_TRANSLATION_BLOCK_108_END
### DropdownMenu.BreadcrumbHomeNonce

This component is used to render a nonce attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeNonce](https://react-aria.com/docs/dropdown#breadcrumbhomenonce) component.
GRAVITY_TRANSLATION_BLOCK_109_END
### DropdownMenu.BreadcrumbEllipsisNonce

This component is used to render a nonce attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisNonce](https://react-aria.com/docs/dropdown#breadcrumbellipsisnonce) component.
GRAVITY_TRANSLATION_BLOCK_110_END
### DropdownMenu.BreadcrumbCurrentNonce

This component is used to render a nonce attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentNonce](https://react-aria.com/docs/dropdown#breadcrumbcurrentnonce) component.
GRAVITY_TRANSLATION_BLOCK_111_END
### DropdownMenu.BreadcrumbItemNonce

This component is used to render a nonce attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemNonce](https://react-aria.com/docs/dropdown#breadcrumbitemnonce) component.
GRAVITY_TRANSLATION_BLOCK_112_END
### DropdownMenu.BreadcrumbSeparatorSizes

This component is used to render a sizes attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorSizes](https://react-aria.com/docs/dropdown#breadcrumbseparatorsizes) component.
GRAVITY_TRANSLATION_BLOCK_113_END
### DropdownMenu.BreadcrumbHomeSizes

This component is used to render a sizes attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeSizes](https://react-aria.com/docs/dropdown#breadcrumbhomesizes) component.
GRAVITY_TRANSLATION_BLOCK_114_END
### DropdownMenu.BreadcrumbEllipsisSizes

This component is used to render a sizes attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisSizes](https://react-aria.com/docs/dropdown#breadcrumbellipsissizes) component.
GRAVITY_TRANSLATION_BLOCK_115_END
### DropdownMenu.BreadcrumbCurrentSizes

This component is used to render a sizes attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentSizes](https://react-aria.com/docs/dropdown#breadcrumbcurrentsizes) component.
GRAVITY_TRANSLATION_BLOCK_116_END
### DropdownMenu.BreadcrumbItemSizes

This component is used to render a sizes attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemSizes](https://react-aria.com/docs/dropdown#breadcrumbitemsizes) component.
GRAVITY_TRANSLATION_BLOCK_117_END
### DropdownMenu.BreadcrumbSeparatorShape

This component is used to render a shape attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorShape](https://react-aria.com/docs/dropdown#breadcrumbseparatorshape) component.
GRAVITY_TRANSLATION_BLOCK_118_END
### DropdownMenu.BreadcrumbHomeShape

This component is used to render a shape attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeShape](https://react-aria.com/docs/dropdown#breadcrumbhomeshape) component.
GRAVITY_TRANSLATION_BLOCK_119_END
### DropdownMenu.BreadcrumbEllipsisShape

This component is used to render a shape attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisShape](https://react-aria.com/docs/dropdown#breadcrumbellipsisshape) component.
GRAVITY_TRANSLATION_BLOCK_120_END
### DropdownMenu.BreadcrumbCurrentShape

This component is used to render a shape attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentShape](https://react-aria.com/docs/dropdown#breadcrumbcurrentshape) component.
GRAVITY_TRANSLATION_BLOCK_121_END
### DropdownMenu.BreadcrumbItemShape

This component is used to render a shape attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemShape](https://react-aria.com/docs/dropdown#breadcrumbitemshape) component.
GRAVITY_TRANSLATION_BLOCK_122_END
### DropdownMenu.BreadcrumbSeparatorWidth

This component is used to render a width attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorWidth](https://react-aria.com/docs/dropdown#breadcrumbseparatorwidth) component.
GRAVITY_TRANSLATION_BLOCK_123_END
### DropdownMenu.BreadcrumbHomeWidth

This component is used to render a width attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeWidth](https://react-aria.com/docs/dropdown#breadcrumbhomewidth) component.
GRAVITY_TRANSLATION_BLOCK_124_END
### DropdownMenu.BreadcrumbEllipsisWidth

This component is used to render a width attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisWidth](https://react-aria.com/docs/dropdown#breadcrumbellipsiswidth) component.
GRAVITY_TRANSLATION_BLOCK_125_END
### DropdownMenu.BreadcrumbCurrentWidth

This component is used to render a width attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentWidth](https://react-aria.com/docs/dropdown#breadcrumbcurrentwidth) component.
GRAVITY_TRANSLATION_BLOCK_126_END
### DropdownMenu.BreadcrumbItemWidth

This component is used to render a width attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemWidth](https://react-aria.com/docs/dropdown#breadcrumbitemwidth) component.
GRAVITY_TRANSLATION_BLOCK_127_END
### DropdownMenu.BreadcrumbSeparatorHeight

This component is used to render a height attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorHeight](https://react-aria.com/docs/dropdown#breadcrumbseparatorheight) component.
GRAVITY_TRANSLATION_BLOCK_128_END
### DropdownMenu.BreadcrumbHomeHeight

This component is used to render a height attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeHeight](https://react-aria.com/docs/dropdown#breadcrumbhomeheight) component.
GRAVITY_TRANSLATION_BLOCK_129_END
### DropdownMenu.BreadcrumbEllipsisHeight

This component is used to render a height attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisHeight](https://react-aria.com/docs/dropdown#breadcrumbellipsisheight) component.
GRAVITY_TRANSLATION_BLOCK_130_END
### DropdownMenu.BreadcrumbCurrentHeight

This component is used to render a height attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentHeight](https://react-aria.com/docs/dropdown#breadcrumbcurrenthight) component.
GRAVITY_TRANSLATION_BLOCK_131_END
### DropdownMenu.BreadcrumbItemHeight

This component is used to render a height attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemHeight](https://react-aria.com/docs/dropdown#breadcrumbitemheight) component.
GRAVITY_TRANSLATION_BLOCK_132_END
### DropdownMenu.BreadcrumbSeparatorViewBox

This component is used to render a viewBox attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorViewBox](https://react-aria.com/docs/dropdown#breadcrumbseparatorviewbox) component.
GRAVITY_TRANSLATION_BLOCK_133_END
### DropdownMenu.BreadcrumbHomeViewBox

This component is used to render a viewBox attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeViewBox](https://react-aria.com/docs/dropdown#breadcrumbhomeviewbox) component.
GRAVITY_TRANSLATION_BLOCK_134_END
### DropdownMenu.BreadcrumbEllipsisViewBox

This component is used to render a viewBox attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisViewBox](https://react-aria.com/docs/dropdown#breadcrumbellipsisviewbox) component.
GRAVITY_TRANSLATION_BLOCK_135_END
### DropdownMenu.BreadcrumbCurrentViewBox

This component is used to render a viewBox attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentViewBox](https://react-aria.com/docs/dropdown#breadcrumbcurrentviewbox) component.
GRAVITY_TRANSLATION_BLOCK_136_END
### DropdownMenu.BreadcrumbItemViewBox

This component is used to render a viewBox attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemViewBox](https://react-aria.com/docs/dropdown#breadcrumbitemviewbox) component.
GRAVITY_TRANSLATION_BLOCK_137_END
### DropdownMenu.BreadcrumbSeparatorPreserveAspectRatio

This component is used to render a preserveAspectRatio attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorPreserveAspectRatio](https://react-aria.com/docs/dropdown#breadcrumbseparatorpreserveaspectratio) component.
GRAVITY_TRANSLATION_BLOCK_138_END
### DropdownMenu.BreadcrumbHomePreserveAspectRatio

This component is used to render a preserveAspectRatio attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomePreserveAspectRatio](https://react-aria.com/docs/dropdown#breadcrumbhomepreserveaspectratio) component.
GRAVITY_TRANSLATION_BLOCK_139_END
### DropdownMenu.BreadcrumbEllipsisPreserveAspectRatio

This component is used to render a preserveAspectRatio attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisPreserveAspectRatio](https://react-aria.com/docs/dropdown#breadcrumbellipsispreserveaspectratio) component.
GRAVITY_TRANSLATION_BLOCK_140_END
### DropdownMenu.BreadcrumbCurrentPreserveAspectRatio

This component is used to render a preserveAspectRatio attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentPreserveAspectRatio](https://react-aria.com/docs/dropdown#breadcrumbcurrentpreserveaspectratio) component.
GRAVITY_TRANSLATION_BLOCK_141_END
### DropdownMenu.BreadcrumbItemPreserveAspectRatio

This component is used to render a preserveAspectRatio attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemPreserveAspectRatio](https://react-aria.com/docs/dropdown#breadcrumbitempreserveaspectratio) component.
GRAVITY_TRANSLATION_BLOCK_142_END
### DropdownMenu.BreadcrumbSeparatorColor

This component is used to render a color attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorColor](https://react-aria.com/docs/dropdown#breadcrumbseparatorcolor) component.
GRAVITY_TRANSLATION_BLOCK_143_END
### DropdownMenu.BreadcrumbHomeColor

This component is used to render a color attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeColor](https://react-aria.com/docs/dropdown#breadcrumbhomecolor) component.
GRAVITY_TRANSLATION_BLOCK_144_END
### DropdownMenu.BreadcrumbEllipsisColor

This component is used to render a color attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisColor](https://react-aria.com/docs/dropdown#breadcrumbellipsiscolor) component.
GRAVITY_TRANSLATION_BLOCK_145_END
### DropdownMenu.BreadcrumbCurrentColor

This component is used to render a color attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentColor](https://react-aria.com/docs/dropdown#breadcrumbcurrentcolor) component.
GRAVITY_TRANSLATION_BLOCK_146_END
### DropdownMenu.BreadcrumbItemColor

This component is used to render a color attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemColor](https://react-aria.com/docs/dropdown#breadcrumbitemcolor) component.
GRAVITY_TRANSLATION_BLOCK_147_END
### DropdownMenu.BreadcrumbSeparatorFill

This component is used to render a fill attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorFill](https://react-aria.com/docs/dropdown#breadcrumbseparatorfill) component.
GRAVITY_TRANSLATION_BLOCK_148_END
### DropdownMenu.BreadcrumbHomeFill

This component is used to render a fill attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeFill](https://react-aria.com/docs/dropdown#breadcrumbhomefill) component.
GRAVITY_TRANSLATION_BLOCK_149_END
### DropdownMenu.BreadcrumbEllipsisFill

This component is used to render a fill attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisFill](https://react-aria.com/docs/dropdown#breadcrumbellipsisfill) component.
GRAVITY_TRANSLATION_BLOCK_150_END
### DropdownMenu.BreadcrumbCurrentFill

This component is used to render a fill attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentFill](https://react-aria.com/docs/dropdown#breadcrumbcurrentfill) component.
GRAVITY_TRANSLATION_BLOCK_151_END
### DropdownMenu.BreadcrumbItemFill

This component is used to render a fill attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemFill](https://react-aria.com/docs/dropdown#breadcrumbitemfill) component.
GRAVITY_TRANSLATION_BLOCK_152_END
### DropdownMenu.BreadcrumbSeparatorStroke

This component is used to render a stroke attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStroke](https://react-aria.com/docs/dropdown#breadcrumbseparatorstroke) component.
GRAVITY_TRANSLATION_BLOCK_153_END
### DropdownMenu.BreadcrumbHomeStroke

This component is used to render a stroke attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStroke](https://react-aria.com/docs/dropdown#breadcrumbhomestroke) component.
GRAVITY_TRANSLATION_BLOCK_154_END
### DropdownMenu.BreadcrumbEllipsisStroke

This component is used to render a stroke attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStroke](https://react-aria.com/docs/dropdown#breadcrumbellipsisstroke) component.
GRAVITY_TRANSLATION_BLOCK_155_END
### DropdownMenu.BreadcrumbCurrentStroke

This component is used to render a stroke attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStroke](https://react-aria.com/docs/dropdown#breadcrumbcurrentstroke) component.
GRAVITY_TRANSLATION_BLOCK_156_END
### DropdownMenu.BreadcrumbItemStroke

This component is used to render a stroke attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStroke](https://react-aria.com/docs/dropdown#breadcrumbitemstroke) component.
GRAVITY_TRANSLATION_BLOCK_157_END
### DropdownMenu.BreadcrumbSeparatorStrokeDasharray

This component is used to render a strokeDasharray attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_158_END
### DropdownMenu.BreadcrumbHomeStrokeDasharray

This component is used to render a strokeDasharray attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_159_END
### DropdownMenu.BreadcrumbEllipsisStrokeDasharray

This component is used to render a strokeDasharray attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_160_END
### DropdownMenu.BreadcrumbCurrentStrokeDasharray

This component is used to render a strokeDasharray attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_161_END
### DropdownMenu.BreadcrumbItemStrokeDasharray

This component is used to render a strokeDasharray attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_162_END
### DropdownMenu.BreadcrumbSeparatorStrokeDashoffset

This component is used to render a strokeDashoffset attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_163_END
### DropdownMenu.BreadcrumbHomeStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_164_END
### DropdownMenu.BreadcrumbEllipsisStrokeDashoffset

This component is used to render a strokeDashoffset attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_165_END
### DropdownMenu.BreadcrumbCurrentStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_166_END
### DropdownMenu.BreadcrumbItemStrokeDashoffset

This component is used to render a strokeDashoffset attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_167_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinecap

This component is used to render a strokeLinecap attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_168_END
### DropdownMenu.BreadcrumbHomeStrokeLinecap

This component is used to render a strokeLinecap attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_169_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinecap

This component is used to render a strokeLinecap attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_170_END
### DropdownMenu.BreadcrumbCurrentStrokeLinecap

This component is used to render a strokeLinecap attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_171_END
### DropdownMenu.BreadcrumbItemStrokeLinecap

This component is used to render a strokeLinecap attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_172_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinejoin

This component is used to render a strokeLinejoin attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_173_END
### DropdownMenu.BreadcrumbHomeStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_174_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinejoin

This component is used to render a strokeLinejoin attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_175_END
### DropdownMenu.BreadcrumbCurrentStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_176_END
### DropdownMenu.BreadcrumbItemStrokeLinejoin

This component is used to render a strokeLinejoin attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_177_END
### DropdownMenu.BreadcrumbSeparatorStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_178_END
### DropdownMenu.BreadcrumbHomeStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbhomestrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_179_END
### DropdownMenu.BreadcrumbEllipsisStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_180_END
### DropdownMenu.BreadcrumbCurrentStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_181_END
### DropdownMenu.BreadcrumbItemStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbitemstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_182_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinecap

This component is used to render a strokeLinecap attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_183_END
### DropdownMenu.BreadcrumbHomeStrokeLinecap

This component is used to render a strokeLinecap attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_184_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinecap

This component is used to render a strokeLinecap attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_185_END
### DropdownMenu.BreadcrumbCurrentStrokeLinecap

This component is used to render a strokeLinecap attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_186_END
### DropdownMenu.BreadcrumbItemStrokeLinecap

This component is used to render a strokeLinecap attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_187_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinejoin

This component is used to render a strokeLinejoin attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_188_END
### DropdownMenu.BreadcrumbHomeStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_189_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinejoin

This component is used to render a strokeLinejoin attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_190_END
### DropdownMenu.BreadcrumbCurrentStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_191_END
### DropdownMenu.BreadcrumbItemStrokeLinejoin

This component is used to render a strokeLinejoin attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_192_END
### DropdownMenu.BreadcrumbSeparatorStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_193_END
### DropdownMenu.BreadcrumbHomeStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbhomestrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_194_END
### DropdownMenu.BreadcrumbEllipsisStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_195_END
### DropdownMenu.BreadcrumbCurrentStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_196_END
### DropdownMenu.BreadcrumbItemStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbitemstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_197_END
### DropdownMenu.BreadcrumbSeparatorStrokeWidth

This component is used to render a strokeWidth attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_198_END
### DropdownMenu.BreadcrumbHomeStrokeWidth

This component is used to render a strokeWidth attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbhomestrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_199_END
### DropdownMenu.BreadcrumbEllipsisStrokeWidth

This component is used to render a strokeWidth attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_200_END
### DropdownMenu.BreadcrumbCurrentStrokeWidth

This component is used to render a strokeWidth attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_201_END
### DropdownMenu.BreadcrumbItemStrokeWidth

This component is used to render a strokeWidth attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbitemstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_202_END
### DropdownMenu.BreadcrumbSeparatorStrokeDasharray

This component is used to render a strokeDasharray attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_203_END
### DropdownMenu.BreadcrumbHomeStrokeDasharray

This component is used to render a strokeDasharray attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_204_END
### DropdownMenu.BreadcrumbEllipsisStrokeDasharray

This component is used to render a strokeDasharray attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_205_END
### DropdownMenu.BreadcrumbCurrentStrokeDasharray

This component is used to render a strokeDasharray attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_206_END
### DropdownMenu.BreadcrumbItemStrokeDasharray

This component is used to render a strokeDasharray attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_207_END
### DropdownMenu.BreadcrumbSeparatorStrokeDashoffset

This component is used to render a strokeDashoffset attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_208_END
### DropdownMenu.BreadcrumbHomeStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_209_END
### DropdownMenu.BreadcrumbEllipsisStrokeDashoffset

This component is used to render a strokeDashoffset attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_210_END
### DropdownMenu.BreadcrumbCurrentStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_211_END
### DropdownMenu.BreadcrumbItemStrokeDashoffset

This component is used to render a strokeDashoffset attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_212_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinecap

This component is used to render a strokeLinecap attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_213_END
### DropdownMenu.BreadcrumbHomeStrokeLinecap

This component is used to render a strokeLinecap attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_214_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinecap

This component is used to render a strokeLinecap attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_215_END
### DropdownMenu.BreadcrumbCurrentStrokeLinecap

This component is used to render a strokeLinecap attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_216_END
### DropdownMenu.BreadcrumbItemStrokeLinecap

This component is used to render a strokeLinecap attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_217_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinejoin

This component is used to render a strokeLinejoin attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_218_END
### DropdownMenu.BreadcrumbHomeStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_219_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinejoin

This component is used to render a strokeLinejoin attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_220_END
### DropdownMenu.BreadcrumbCurrentStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_221_END
### DropdownMenu.BreadcrumbItemStrokeLinejoin

This component is used to render a strokeLinejoin attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_222_END
### DropdownMenu.BreadcrumbSeparatorStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_223_END
### DropdownMenu.BreadcrumbHomeStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbhomestrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_224_END
### DropdownMenu.BreadcrumbEllipsisStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_225_END
### DropdownMenu.BreadcrumbCurrentStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_226_END
### DropdownMenu.BreadcrumbItemStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbitemstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_227_END
### DropdownMenu.BreadcrumbSeparatorStrokeWidth

This component is used to render a strokeWidth attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_228_END
### DropdownMenu.BreadcrumbHomeStrokeWidth

This component is used to render a strokeWidth attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbhomestrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_229_END
### DropdownMenu.BreadcrumbEllipsisStrokeWidth

This component is used to render a strokeWidth attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_230_END
### DropdownMenu.BreadcrumbCurrentStrokeWidth

This component is used to render a strokeWidth attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_231_END
### DropdownMenu.BreadcrumbItemStrokeWidth

This component is used to render a strokeWidth attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbitemstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_232_END
### DropdownMenu.BreadcrumbSeparatorStrokeDasharray

This component is used to render a strokeDasharray attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_233_END
### DropdownMenu.BreadcrumbHomeStrokeDasharray

This component is used to render a strokeDasharray attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_234_END
### DropdownMenu.BreadcrumbEllipsisStrokeDasharray

This component is used to render a strokeDasharray attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_235_END
### DropdownMenu.BreadcrumbCurrentStrokeDasharray

This component is used to render a strokeDasharray attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_236_END
### DropdownMenu.BreadcrumbItemStrokeDasharray

This component is used to render a strokeDasharray attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_237_END
### DropdownMenu.BreadcrumbSeparatorStrokeDashoffset

This component is used to render a strokeDashoffset attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_238_END
### DropdownMenu.BreadcrumbHomeStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_239_END
### DropdownMenu.BreadcrumbEllipsisStrokeDashoffset

This component is used to render a strokeDashoffset attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_240_END
### DropdownMenu.BreadcrumbCurrentStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_241_END
### DropdownMenu.BreadcrumbItemStrokeDashoffset

This component is used to render a strokeDashoffset attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_242_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinecap

This component is used to render a strokeLinecap attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_243_END
### DropdownMenu.BreadcrumbHomeStrokeLinecap

This component is used to render a strokeLinecap attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_244_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinecap

This component is used to render a strokeLinecap attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_245_END
### DropdownMenu.BreadcrumbCurrentStrokeLinecap

This component is used to render a strokeLinecap attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_246_END
### DropdownMenu.BreadcrumbItemStrokeLinecap

This component is used to render a strokeLinecap attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_247_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinejoin

This component is used to render a strokeLinejoin attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_248_END
### DropdownMenu.BreadcrumbHomeStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_249_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinejoin

This component is used to render a strokeLinejoin attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_250_END
### DropdownMenu.BreadcrumbCurrentStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_251_END
### DropdownMenu.BreadcrumbItemStrokeLinejoin

This component is used to render a strokeLinejoin attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_252_END
### DropdownMenu.BreadcrumbSeparatorStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_253_END
### DropdownMenu.BreadcrumbHomeStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbhomestrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_254_END
### DropdownMenu.BreadcrumbEllipsisStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_255_END
### DropdownMenu.BreadcrumbCurrentStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_256_END
### DropdownMenu.BreadcrumbItemStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbitemstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_257_END
### DropdownMenu.BreadcrumbSeparatorStrokeWidth

This component is used to render a strokeWidth attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_258_END
### DropdownMenu.BreadcrumbHomeStrokeWidth

This component is used to render a strokeWidth attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbhomestrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_259_END
### DropdownMenu.BreadcrumbEllipsisStrokeWidth

This component is used to render a strokeWidth attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_260_END
### DropdownMenu.BreadcrumbCurrentStrokeWidth

This component is used to render a strokeWidth attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_261_END
### DropdownMenu.BreadcrumbItemStrokeWidth

This component is used to render a strokeWidth attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbitemstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_262_END
### DropdownMenu.BreadcrumbSeparatorStrokeDasharray

This component is used to render a strokeDasharray attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_263_END
### DropdownMenu.BreadcrumbHomeStrokeDasharray

This component is used to render a strokeDasharray attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_264_END
### DropdownMenu.BreadcrumbEllipsisStrokeDasharray

This component is used to render a strokeDasharray attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_265_END
### DropdownMenu.BreadcrumbCurrentStrokeDasharray

This component is used to render a strokeDasharray attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_266_END
### DropdownMenu.BreadcrumbItemStrokeDasharray

This component is used to render a strokeDasharray attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_267_END
### DropdownMenu.BreadcrumbSeparatorStrokeDashoffset

This component is used to render a strokeDashoffset attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_268_END
### DropdownMenu.BreadcrumbHomeStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_269_END
### DropdownMenu.BreadcrumbEllipsisStrokeDashoffset

This component is used to render a strokeDashoffset attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_270_END
### DropdownMenu.BreadcrumbCurrentStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_271_END
### DropdownMenu.BreadcrumbItemStrokeDashoffset

This component is used to render a strokeDashoffset attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_272_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinecap

This component is used to render a strokeLinecap attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_273_END
### DropdownMenu.BreadcrumbHomeStrokeLinecap

This component is used to render a strokeLinecap attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_274_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinecap

This component is used to render a strokeLinecap attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_275_END
### DropdownMenu.BreadcrumbCurrentStrokeLinecap

This component is used to render a strokeLinecap attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_276_END
### DropdownMenu.BreadcrumbItemStrokeLinecap

This component is used to render a strokeLinecap attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_277_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinejoin

This component is used to render a strokeLinejoin attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_278_END
### DropdownMenu.BreadcrumbHomeStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_279_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinejoin

This component is used to render a strokeLinejoin attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_280_END
### DropdownMenu.BreadcrumbCurrentStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_281_END
### DropdownMenu.BreadcrumbItemStrokeLinejoin

This component is used to render a strokeLinejoin attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_282_END
### DropdownMenu.BreadcrumbSeparatorStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_283_END
### DropdownMenu.BreadcrumbHomeStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbhomestrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_284_END
### DropdownMenu.BreadcrumbEllipsisStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_285_END
### DropdownMenu.BreadcrumbCurrentStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_286_END
### DropdownMenu.BreadcrumbItemStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbitemstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_287_END
### DropdownMenu.BreadcrumbSeparatorStrokeWidth

This component is used to render a strokeWidth attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_288_END
### DropdownMenu.BreadcrumbHomeStrokeWidth

This component is used to render a strokeWidth attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbhomestrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_289_END
### DropdownMenu.BreadcrumbEllipsisStrokeWidth

This component is used to render a strokeWidth attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_290_END
### DropdownMenu.BreadcrumbCurrentStrokeWidth

This component is used to render a strokeWidth attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_291_END
### DropdownMenu.BreadcrumbItemStrokeWidth

This component is used to render a strokeWidth attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbitemstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_292_END
### DropdownMenu.BreadcrumbSeparatorStrokeDasharray

This component is used to render a strokeDasharray attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_293_END
### DropdownMenu.BreadcrumbHomeStrokeDasharray

This component is used to render a strokeDasharray attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_294_END
### DropdownMenu.BreadcrumbEllipsisStrokeDasharray

This component is used to render a strokeDasharray attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_295_END
### DropdownMenu.BreadcrumbCurrentStrokeDasharray

This component is used to render a strokeDasharray attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_296_END
### DropdownMenu.BreadcrumbItemStrokeDasharray

This component is used to render a strokeDasharray attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_297_END
### DropdownMenu.BreadcrumbSeparatorStrokeDashoffset

This component is used to render a strokeDashoffset attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_298_END
### DropdownMenu.BreadcrumbHomeStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_299_END
### DropdownMenu.BreadcrumbEllipsisStrokeDashoffset

This component is used to render a strokeDashoffset attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_300_END
### DropdownMenu.BreadcrumbCurrentStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_301_END
### DropdownMenu.BreadcrumbItemStrokeDashoffset

This component is used to render a strokeDashoffset attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_302_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinecap

This component is used to render a strokeLinecap attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_303_END
### DropdownMenu.BreadcrumbHomeStrokeLinecap

This component is used to render a strokeLinecap attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_304_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinecap

This component is used to render a strokeLinecap attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_305_END
### DropdownMenu.BreadcrumbCurrentStrokeLinecap

This component is used to render a strokeLinecap attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_306_END
### DropdownMenu.BreadcrumbItemStrokeLinecap

This component is used to render a strokeLinecap attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_307_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinejoin

This component is used to render a strokeLinejoin attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_308_END
### DropdownMenu.BreadcrumbHomeStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_309_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinejoin

This component is used to render a strokeLinejoin attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_310_END
### DropdownMenu.BreadcrumbCurrentStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_311_END
### DropdownMenu.BreadcrumbItemStrokeLinejoin

This component is used to render a strokeLinejoin attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_312_END
### DropdownMenu.BreadcrumbSeparatorStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_313_END
### DropdownMenu.BreadcrumbHomeStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbhomestrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_314_END
### DropdownMenu.BreadcrumbEllipsisStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_315_END
### DropdownMenu.BreadcrumbCurrentStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_316_END
### DropdownMenu.BreadcrumbItemStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbitemstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_317_END
### DropdownMenu.BreadcrumbSeparatorStrokeWidth

This component is used to render a strokeWidth attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_318_END
### DropdownMenu.BreadcrumbHomeStrokeWidth

This component is used to render a strokeWidth attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbhomestrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_319_END
### DropdownMenu.BreadcrumbEllipsisStrokeWidth

This component is used to render a strokeWidth attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_320_END
### DropdownMenu.BreadcrumbCurrentStrokeWidth

This component is used to render a strokeWidth attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_321_END
### DropdownMenu.BreadcrumbItemStrokeWidth

This component is used to render a strokeWidth attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbitemstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_322_END
### DropdownMenu.BreadcrumbSeparatorStrokeDasharray

This component is used to render a strokeDasharray attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_323_END
### DropdownMenu.BreadcrumbHomeStrokeDasharray

This component is used to render a strokeDasharray attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_324_END
### DropdownMenu.BreadcrumbEllipsisStrokeDasharray

This component is used to render a strokeDasharray attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_325_END
### DropdownMenu.BreadcrumbCurrentStrokeDasharray

This component is used to render a strokeDasharray attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_326_END
### DropdownMenu.BreadcrumbItemStrokeDasharray

This component is used to render a strokeDasharray attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_327_END
### DropdownMenu.BreadcrumbSeparatorStrokeDashoffset

This component is used to render a strokeDashoffset attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_328_END
### DropdownMenu.BreadcrumbHomeStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_329_END
### DropdownMenu.BreadcrumbEllipsisStrokeDashoffset

This component is used to render a strokeDashoffset attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_330_END
### DropdownMenu.BreadcrumbCurrentStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_331_END
### DropdownMenu.BreadcrumbItemStrokeDashoffset

This component is used to render a strokeDashoffset attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_332_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinecap

This component is used to render a strokeLinecap attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_333_END
### DropdownMenu.BreadcrumbHomeStrokeLinecap

This component is used to render a strokeLinecap attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_334_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinecap

This component is used to render a strokeLinecap attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_335_END
### DropdownMenu.BreadcrumbCurrentStrokeLinecap

This component is used to render a strokeLinecap attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_336_END
### DropdownMenu.BreadcrumbItemStrokeLinecap

This component is used to render a strokeLinecap attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_337_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinejoin

This component is used to render a strokeLinejoin attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_338_END
### DropdownMenu.BreadcrumbHomeStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_339_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinejoin

This component is used to render a strokeLinejoin attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_340_END
### DropdownMenu.BreadcrumbCurrentStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_341_END
### DropdownMenu.BreadcrumbItemStrokeLinejoin

This component is used to render a strokeLinejoin attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_342_END
### DropdownMenu.BreadcrumbSeparatorStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_343_END
### DropdownMenu.BreadcrumbHomeStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbhomestrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_344_END
### DropdownMenu.BreadcrumbEllipsisStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_345_END
### DropdownMenu.BreadcrumbCurrentStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_346_END
### DropdownMenu.BreadcrumbItemStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbitemstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_347_END
### DropdownMenu.BreadcrumbSeparatorStrokeWidth

This component is used to render a strokeWidth attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_348_END
### DropdownMenu.BreadcrumbHomeStrokeWidth

This component is used to render a strokeWidth attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbhomestrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_349_END
### DropdownMenu.BreadcrumbEllipsisStrokeWidth

This component is used to render a strokeWidth attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_350_END
### DropdownMenu.BreadcrumbCurrentStrokeWidth

This component is used to render a strokeWidth attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_351_END
### DropdownMenu.BreadcrumbItemStrokeWidth

This component is used to render a strokeWidth attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbitemstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_352_END
### DropdownMenu.BreadcrumbSeparatorStrokeDasharray

This component is used to render a strokeDasharray attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_353_END
### DropdownMenu.BreadcrumbHomeStrokeDasharray

This component is used to render a strokeDasharray attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_354_END
### DropdownMenu.BreadcrumbEllipsisStrokeDasharray

This component is used to render a strokeDasharray attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_355_END
### DropdownMenu.BreadcrumbCurrentStrokeDasharray

This component is used to render a strokeDasharray attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_356_END
### DropdownMenu.BreadcrumbItemStrokeDasharray

This component is used to render a strokeDasharray attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_357_END
### DropdownMenu.BreadcrumbSeparatorStrokeDashoffset

This component is used to render a strokeDashoffset attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_358_END
### DropdownMenu.BreadcrumbHomeStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_359_END
### DropdownMenu.BreadcrumbEllipsisStrokeDashoffset

This component is used to render a strokeDashoffset attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_360_END
### DropdownMenu.BreadcrumbCurrentStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_361_END
### DropdownMenu.BreadcrumbItemStrokeDashoffset

This component is used to render a strokeDashoffset attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_362_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinecap

This component is used to render a strokeLinecap attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_363_END
### DropdownMenu.BreadcrumbHomeStrokeLinecap

This component is used to render a strokeLinecap attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_364_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinecap

This component is used to render a strokeLinecap attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_365_END
### DropdownMenu.BreadcrumbCurrentStrokeLinecap

This component is used to render a strokeLinecap attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_366_END
### DropdownMenu.BreadcrumbItemStrokeLinecap

This component is used to render a strokeLinecap attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_367_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinejoin

This component is used to render a strokeLinejoin attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_368_END
### DropdownMenu.BreadcrumbHomeStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_369_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinejoin

This component is used to render a strokeLinejoin attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_370_END
### DropdownMenu.BreadcrumbCurrentStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_371_END
### DropdownMenu.BreadcrumbItemStrokeLinejoin

This component is used to render a strokeLinejoin attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_372_END
### DropdownMenu.BreadcrumbSeparatorStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_373_END
### DropdownMenu.BreadcrumbHomeStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbhomestrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_374_END
### DropdownMenu.BreadcrumbEllipsisStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_375_END
### DropdownMenu.BreadcrumbCurrentStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_376_END
### DropdownMenu.BreadcrumbItemStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbitemstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_377_END
### DropdownMenu.BreadcrumbSeparatorStrokeWidth

This component is used to render a strokeWidth attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_378_END
### DropdownMenu.BreadcrumbHomeStrokeWidth

This component is used to render a strokeWidth attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbhomestrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_379_END
### DropdownMenu.BreadcrumbEllipsisStrokeWidth

This component is used to render a strokeWidth attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_380_END
### DropdownMenu.BreadcrumbCurrentStrokeWidth

This component is used to render a strokeWidth attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_381_END
### DropdownMenu.BreadcrumbItemStrokeWidth

This component is used to render a strokeWidth attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbitemstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_382_END
### DropdownMenu.BreadcrumbSeparatorStrokeDasharray

This component is used to render a strokeDasharray attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_383_END
### DropdownMenu.BreadcrumbHomeStrokeDasharray

This component is used to render a strokeDasharray attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_384_END
### DropdownMenu.BreadcrumbEllipsisStrokeDasharray

This component is used to render a strokeDasharray attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_385_END
### DropdownMenu.BreadcrumbCurrentStrokeDasharray

This component is used to render a strokeDasharray attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_386_END
### DropdownMenu.BreadcrumbItemStrokeDasharray

This component is used to render a strokeDasharray attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_387_END
### DropdownMenu.BreadcrumbSeparatorStrokeDashoffset

This component is used to render a strokeDashoffset attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_388_END
### DropdownMenu.BreadcrumbHomeStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_389_END
### DropdownMenu.BreadcrumbEllipsisStrokeDashoffset

This component is used to render a strokeDashoffset attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_390_END
### DropdownMenu.BreadcrumbCurrentStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_391_END
### DropdownMenu.BreadcrumbItemStrokeDashoffset

This component is used to render a strokeDashoffset attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_392_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinecap

This component is used to render a strokeLinecap attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_393_END
### DropdownMenu.BreadcrumbHomeStrokeLinecap

This component is used to render a strokeLinecap attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_394_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinecap

This component is used to render a strokeLinecap attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_395_END
### DropdownMenu.BreadcrumbCurrentStrokeLinecap

This component is used to render a strokeLinecap attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_396_END
### DropdownMenu.BreadcrumbItemStrokeLinecap

This component is used to render a strokeLinecap attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_397_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinejoin

This component is used to render a strokeLinejoin attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_398_END
### DropdownMenu.BreadcrumbHomeStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_399_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinejoin

This component is used to render a strokeLinejoin attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_400_END
### DropdownMenu.BreadcrumbCurrentStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_401_END
### DropdownMenu.BreadcrumbItemStrokeLinejoin

This component is used to render a strokeLinejoin attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_402_END
### DropdownMenu.BreadcrumbSeparatorStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_403_END
### DropdownMenu.BreadcrumbHomeStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbhomestrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_404_END
### DropdownMenu.BreadcrumbEllipsisStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_405_END
### DropdownMenu.BreadcrumbCurrentStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_406_END
### DropdownMenu.BreadcrumbItemStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbitemstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_407_END
### DropdownMenu.BreadcrumbSeparatorStrokeWidth

This component is used to render a strokeWidth attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_408_END
### DropdownMenu.BreadcrumbHomeStrokeWidth

This component is used to render a strokeWidth attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbhomestrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_409_END
### DropdownMenu.BreadcrumbEllipsisStrokeWidth

This component is used to render a strokeWidth attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_410_END
### DropdownMenu.BreadcrumbCurrentStrokeWidth

This component is used to render a strokeWidth attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_411_END
### DropdownMenu.BreadcrumbItemStrokeWidth

This component is used to render a strokeWidth attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbitemstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_412_END
### DropdownMenu.BreadcrumbSeparatorStrokeDasharray

This component is used to render a strokeDasharray attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_413_END
### DropdownMenu.BreadcrumbHomeStrokeDasharray

This component is used to render a strokeDasharray attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_414_END
### DropdownMenu.BreadcrumbEllipsisStrokeDasharray

This component is used to render a strokeDasharray attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_415_END
### DropdownMenu.BreadcrumbCurrentStrokeDasharray

This component is used to render a strokeDasharray attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_416_END
### DropdownMenu.BreadcrumbItemStrokeDasharray

This component is used to render a strokeDasharray attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_417_END
### DropdownMenu.BreadcrumbSeparatorStrokeDashoffset

This component is used to render a strokeDashoffset attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_418_END
### DropdownMenu.BreadcrumbHomeStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_419_END
### DropdownMenu.BreadcrumbEllipsisStrokeDashoffset

This component is used to render a strokeDashoffset attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_420_END
### DropdownMenu.BreadcrumbCurrentStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_421_END
### DropdownMenu.BreadcrumbItemStrokeDashoffset

This component is used to render a strokeDashoffset attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_422_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinecap

This component is used to render a strokeLinecap attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_423_END
### DropdownMenu.BreadcrumbHomeStrokeLinecap

This component is used to render a strokeLinecap attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_424_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinecap

This component is used to render a strokeLinecap attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_425_END
### DropdownMenu.BreadcrumbCurrentStrokeLinecap

This component is used to render a strokeLinecap attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_426_END
### DropdownMenu.BreadcrumbItemStrokeLinecap

This component is used to render a strokeLinecap attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_427_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinejoin

This component is used to render a strokeLinejoin attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_428_END
### DropdownMenu.BreadcrumbHomeStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_429_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinejoin

This component is used to render a strokeLinejoin attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_430_END
### DropdownMenu.BreadcrumbCurrentStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_431_END
### DropdownMenu.BreadcrumbItemStrokeLinejoin

This component is used to render a strokeLinejoin attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_432_END
### DropdownMenu.BreadcrumbSeparatorStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_433_END
### DropdownMenu.BreadcrumbHomeStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbhomestrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_434_END
### DropdownMenu.BreadcrumbEllipsisStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_435_END
### DropdownMenu.BreadcrumbCurrentStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_436_END
### DropdownMenu.BreadcrumbItemStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbitemstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_437_END
### DropdownMenu.BreadcrumbSeparatorStrokeWidth

This component is used to render a strokeWidth attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_438_END
### DropdownMenu.BreadcrumbHomeStrokeWidth

This component is used to render a strokeWidth attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbhomestrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_439_END
### DropdownMenu.BreadcrumbEllipsisStrokeWidth

This component is used to render a strokeWidth attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_440_END
### DropdownMenu.BreadcrumbCurrentStrokeWidth

This component is used to render a strokeWidth attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_441_END
### DropdownMenu.BreadcrumbItemStrokeWidth

This component is used to render a strokeWidth attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbitemstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_442_END
### DropdownMenu.BreadcrumbSeparatorStrokeDasharray

This component is used to render a strokeDasharray attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_443_END
### DropdownMenu.BreadcrumbHomeStrokeDasharray

This component is used to render a strokeDasharray attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_444_END
### DropdownMenu.BreadcrumbEllipsisStrokeDasharray

This component is used to render a strokeDasharray attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_445_END
### DropdownMenu.BreadcrumbCurrentStrokeDasharray

This component is used to render a strokeDasharray attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_446_END
### DropdownMenu.BreadcrumbItemStrokeDasharray

This component is used to render a strokeDasharray attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_447_END
### DropdownMenu.BreadcrumbSeparatorStrokeDashoffset

This component is used to render a strokeDashoffset attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_448_END
### DropdownMenu.BreadcrumbHomeStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_449_END
### DropdownMenu.BreadcrumbEllipsisStrokeDashoffset

This component is used to render a strokeDashoffset attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_450_END
### DropdownMenu.BreadcrumbCurrentStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_451_END
### DropdownMenu.BreadcrumbItemStrokeDashoffset

This component is used to render a strokeDashoffset attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_452_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinecap

This component is used to render a strokeLinecap attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_453_END
### DropdownMenu.BreadcrumbHomeStrokeLinecap

This component is used to render a strokeLinecap attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_454_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinecap

This component is used to render a strokeLinecap attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_455_END
### DropdownMenu.BreadcrumbCurrentStrokeLinecap

This component is used to render a strokeLinecap attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_456_END
### DropdownMenu.BreadcrumbItemStrokeLinecap

This component is used to render a strokeLinecap attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_457_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinejoin

This component is used to render a strokeLinejoin attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_458_END
### DropdownMenu.BreadcrumbHomeStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_459_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinejoin

This component is used to render a strokeLinejoin attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_460_END
### DropdownMenu.BreadcrumbCurrentStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_461_END
### DropdownMenu.BreadcrumbItemStrokeLinejoin

This component is used to render a strokeLinejoin attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_462_END
### DropdownMenu.BreadcrumbSeparatorStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_463_END
### DropdownMenu.BreadcrumbHomeStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbhomestrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_464_END
### DropdownMenu.BreadcrumbEllipsisStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_465_END
### DropdownMenu.BreadcrumbCurrentStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_466_END
### DropdownMenu.BreadcrumbItemStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbitemstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_467_END
### DropdownMenu.BreadcrumbSeparatorStrokeWidth

This component is used to render a strokeWidth attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_468_END
### DropdownMenu.BreadcrumbHomeStrokeWidth

This component is used to render a strokeWidth attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbhomestrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_469_END
### DropdownMenu.BreadcrumbEllipsisStrokeWidth

This component is used to render a strokeWidth attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_470_END
### DropdownMenu.BreadcrumbCurrentStrokeWidth

This component is used to render a strokeWidth attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_471_END
### DropdownMenu.BreadcrumbItemStrokeWidth

This component is used to render a strokeWidth attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbitemstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_472_END
### DropdownMenu.BreadcrumbSeparatorStrokeDasharray

This component is used to render a strokeDasharray attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_473_END
### DropdownMenu.BreadcrumbHomeStrokeDasharray

This component is used to render a strokeDasharray attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_474_END
### DropdownMenu.BreadcrumbEllipsisStrokeDasharray

This component is used to render a strokeDasharray attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_475_END
### DropdownMenu.BreadcrumbCurrentStrokeDasharray

This component is used to render a strokeDasharray attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_476_END
### DropdownMenu.BreadcrumbItemStrokeDasharray

This component is used to render a strokeDasharray attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_477_END
### DropdownMenu.BreadcrumbSeparatorStrokeDashoffset

This component is used to render a strokeDashoffset attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_478_END
### DropdownMenu.BreadcrumbHomeStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_479_END
### DropdownMenu.BreadcrumbEllipsisStrokeDashoffset

This component is used to render a strokeDashoffset attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_480_END
### DropdownMenu.BreadcrumbCurrentStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_481_END
### DropdownMenu.BreadcrumbItemStrokeDashoffset

This component is used to render a strokeDashoffset attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_482_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinecap

This component is used to render a strokeLinecap attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_483_END
### DropdownMenu.BreadcrumbHomeStrokeLinecap

This component is used to render a strokeLinecap attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_484_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinecap

This component is used to render a strokeLinecap attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_485_END
### DropdownMenu.BreadcrumbCurrentStrokeLinecap

This component is used to render a strokeLinecap attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_486_END
### DropdownMenu.BreadcrumbItemStrokeLinecap

This component is used to render a strokeLinecap attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_487_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinejoin

This component is used to render a strokeLinejoin attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_488_END
### DropdownMenu.BreadcrumbHomeStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_489_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinejoin

This component is used to render a strokeLinejoin attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_490_END
### DropdownMenu.BreadcrumbCurrentStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_491_END
### DropdownMenu.BreadcrumbItemStrokeLinejoin

This component is used to render a strokeLinejoin attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_492_END
### DropdownMenu.BreadcrumbSeparatorStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_493_END
### DropdownMenu.BreadcrumbHomeStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbhomestrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_494_END
### DropdownMenu.BreadcrumbEllipsisStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_495_END
### DropdownMenu.BreadcrumbCurrentStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_496_END
### DropdownMenu.BreadcrumbItemStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbitemstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_497_END
### DropdownMenu.BreadcrumbSeparatorStrokeWidth

This component is used to render a strokeWidth attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_498_END
### DropdownMenu.BreadcrumbHomeStrokeWidth

This component is used to render a strokeWidth attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbhomestrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_499_END
### DropdownMenu.BreadcrumbEllipsisStrokeWidth

This component is used to render a strokeWidth attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_500_END
### DropdownMenu.BreadcrumbCurrentStrokeWidth

This component is used to render a strokeWidth attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_501_END
### DropdownMenu.BreadcrumbItemStrokeWidth

This component is used to render a strokeWidth attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbitemstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_502_END
### DropdownMenu.BreadcrumbSeparatorStrokeDasharray

This component is used to render a strokeDasharray attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_503_END
### DropdownMenu.BreadcrumbHomeStrokeDasharray

This component is used to render a strokeDasharray attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_504_END
### DropdownMenu.BreadcrumbEllipsisStrokeDasharray

This component is used to render a strokeDasharray attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_505_END
### DropdownMenu.BreadcrumbCurrentStrokeDasharray

This component is used to render a strokeDasharray attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_506_END
### DropdownMenu.BreadcrumbItemStrokeDasharray

This component is used to render a strokeDasharray attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_507_END
### DropdownMenu.BreadcrumbSeparatorStrokeDashoffset

This component is used to render a strokeDashoffset attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_508_END
### DropdownMenu.BreadcrumbHomeStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_509_END
### DropdownMenu.BreadcrumbEllipsisStrokeDashoffset

This component is used to render a strokeDashoffset attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_510_END
### DropdownMenu.BreadcrumbCurrentStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_511_END
### DropdownMenu.BreadcrumbItemStrokeDashoffset

This component is used to render a strokeDashoffset attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_512_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinecap

This component is used to render a strokeLinecap attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_513_END
### DropdownMenu.BreadcrumbHomeStrokeLinecap

This component is used to render a strokeLinecap attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_514_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinecap

This component is used to render a strokeLinecap attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_515_END
### DropdownMenu.BreadcrumbCurrentStrokeLinecap

This component is used to render a strokeLinecap attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_516_END
### DropdownMenu.BreadcrumbItemStrokeLinecap

This component is used to render a strokeLinecap attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_517_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinejoin

This component is used to render a strokeLinejoin attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_518_END
### DropdownMenu.BreadcrumbHomeStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_519_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinejoin

This component is used to render a strokeLinejoin attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_520_END
### DropdownMenu.BreadcrumbCurrentStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_521_END
### DropdownMenu.BreadcrumbItemStrokeLinejoin

This component is used to render a strokeLinejoin attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_522_END
### DropdownMenu.BreadcrumbSeparatorStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_523_END
### DropdownMenu.BreadcrumbHomeStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbhomestrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_524_END
### DropdownMenu.BreadcrumbEllipsisStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_525_END
### DropdownMenu.BreadcrumbCurrentStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_526_END
### DropdownMenu.BreadcrumbItemStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbitemstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_527_END
### DropdownMenu.BreadcrumbSeparatorStrokeWidth

This component is used to render a strokeWidth attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_528_END
### DropdownMenu.BreadcrumbHomeStrokeWidth

This component is used to render a strokeWidth attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbhomestrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_529_END
### DropdownMenu.BreadcrumbEllipsisStrokeWidth

This component is used to render a strokeWidth attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_530_END
### DropdownMenu.BreadcrumbCurrentStrokeWidth

This component is used to render a strokeWidth attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_531_END
### DropdownMenu.BreadcrumbItemStrokeWidth

This component is used to render a strokeWidth attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbitemstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_532_END
### DropdownMenu.BreadcrumbSeparatorStrokeDasharray

This component is used to render a strokeDasharray attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_533_END
### DropdownMenu.BreadcrumbHomeStrokeDasharray

This component is used to render a strokeDasharray attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_534_END
### DropdownMenu.BreadcrumbEllipsisStrokeDasharray

This component is used to render a strokeDasharray attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_535_END
### DropdownMenu.BreadcrumbCurrentStrokeDasharray

This component is used to render a strokeDasharray attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_536_END
### DropdownMenu.BreadcrumbItemStrokeDasharray

This component is used to render a strokeDasharray attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_537_END
### DropdownMenu.BreadcrumbSeparatorStrokeDashoffset

This component is used to render a strokeDashoffset attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_538_END
### DropdownMenu.BreadcrumbHomeStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_539_END
### DropdownMenu.BreadcrumbEllipsisStrokeDashoffset

This component is used to render a strokeDashoffset attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_540_END
### DropdownMenu.BreadcrumbCurrentStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_541_END
### DropdownMenu.BreadcrumbItemStrokeDashoffset

This component is used to render a strokeDashoffset attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_542_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinecap

This component is used to render a strokeLinecap attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_543_END
### DropdownMenu.BreadcrumbHomeStrokeLinecap

This component is used to render a strokeLinecap attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_544_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinecap

This component is used to render a strokeLinecap attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_545_END
### DropdownMenu.BreadcrumbCurrentStrokeLinecap

This component is used to render a strokeLinecap attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_546_END
### DropdownMenu.BreadcrumbItemStrokeLinecap

This component is used to render a strokeLinecap attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_547_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinejoin

This component is used to render a strokeLinejoin attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_548_END
### DropdownMenu.BreadcrumbHomeStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_549_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinejoin

This component is used to render a strokeLinejoin attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_550_END
### DropdownMenu.BreadcrumbCurrentStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_551_END
### DropdownMenu.BreadcrumbItemStrokeLinejoin

This component is used to render a strokeLinejoin attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_552_END
### DropdownMenu.BreadcrumbSeparatorStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_553_END
### DropdownMenu.BreadcrumbHomeStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbhomestrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_554_END
### DropdownMenu.BreadcrumbEllipsisStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_555_END
### DropdownMenu.BreadcrumbCurrentStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_556_END
### DropdownMenu.BreadcrumbItemStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbitemstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_557_END
### DropdownMenu.BreadcrumbSeparatorStrokeWidth

This component is used to render a strokeWidth attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_558_END
### DropdownMenu.BreadcrumbHomeStrokeWidth

This component is used to render a strokeWidth attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbhomestrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_559_END
### DropdownMenu.BreadcrumbEllipsisStrokeWidth

This component is used to render a strokeWidth attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_560_END
### DropdownMenu.BreadcrumbCurrentStrokeWidth

This component is used to render a strokeWidth attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_561_END
### DropdownMenu.BreadcrumbItemStrokeWidth

This component is used to render a strokeWidth attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbitemstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_562_END
### DropdownMenu.BreadcrumbSeparatorStrokeDasharray

This component is used to render a strokeDasharray attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_563_END
### DropdownMenu.BreadcrumbHomeStrokeDasharray

This component is used to render a strokeDasharray attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_564_END
### DropdownMenu.BreadcrumbEllipsisStrokeDasharray

This component is used to render a strokeDasharray attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_565_END
### DropdownMenu.BreadcrumbCurrentStrokeDasharray

This component is used to render a strokeDasharray attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_566_END
### DropdownMenu.BreadcrumbItemStrokeDasharray

This component is used to render a strokeDasharray attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_567_END
### DropdownMenu.BreadcrumbSeparatorStrokeDashoffset

This component is used to render a strokeDashoffset attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_568_END
### DropdownMenu.BreadcrumbHomeStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_569_END
### DropdownMenu.BreadcrumbEllipsisStrokeDashoffset

This component is used to render a strokeDashoffset attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_570_END
### DropdownMenu.BreadcrumbCurrentStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_571_END
### DropdownMenu.BreadcrumbItemStrokeDashoffset

This component is used to render a strokeDashoffset attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_572_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinecap

This component is used to render a strokeLinecap attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_573_END
### DropdownMenu.BreadcrumbHomeStrokeLinecap

This component is used to render a strokeLinecap attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_574_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinecap

This component is used to render a strokeLinecap attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_575_END
### DropdownMenu.BreadcrumbCurrentStrokeLinecap

This component is used to render a strokeLinecap attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_576_END
### DropdownMenu.BreadcrumbItemStrokeLinecap

This component is used to render a strokeLinecap attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_577_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinejoin

This component is used to render a strokeLinejoin attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_578_END
### DropdownMenu.BreadcrumbHomeStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_579_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinejoin

This component is used to render a strokeLinejoin attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_580_END
### DropdownMenu.BreadcrumbCurrentStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_581_END
### DropdownMenu.BreadcrumbItemStrokeLinejoin

This component is used to render a strokeLinejoin attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_582_END
### DropdownMenu.BreadcrumbSeparatorStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_583_END
### DropdownMenu.BreadcrumbHomeStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbhomestrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_584_END
### DropdownMenu.BreadcrumbEllipsisStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_585_END
### DropdownMenu.BreadcrumbCurrentStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_586_END
### DropdownMenu.BreadcrumbItemStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbitemstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_587_END
### DropdownMenu.BreadcrumbSeparatorStrokeWidth

This component is used to render a strokeWidth attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_588_END
### DropdownMenu.BreadcrumbHomeStrokeWidth

This component is used to render a strokeWidth attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbhomestrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_589_END
### DropdownMenu.BreadcrumbEllipsisStrokeWidth

This component is used to render a strokeWidth attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_590_END
### DropdownMenu.BreadcrumbCurrentStrokeWidth

This component is used to render a strokeWidth attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_591_END
### DropdownMenu.BreadcrumbItemStrokeWidth

This component is used to render a strokeWidth attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbitemstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_592_END
### DropdownMenu.BreadcrumbSeparatorStrokeDasharray

This component is used to render a strokeDasharray attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_593_END
### DropdownMenu.BreadcrumbHomeStrokeDasharray

This component is used to render a strokeDasharray attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_594_END
### DropdownMenu.BreadcrumbEllipsisStrokeDasharray

This component is used to render a strokeDasharray attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_595_END
### DropdownMenu.BreadcrumbCurrentStrokeDasharray

This component is used to render a strokeDasharray attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_596_END
### DropdownMenu.BreadcrumbItemStrokeDasharray

This component is used to render a strokeDasharray attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_597_END
### DropdownMenu.BreadcrumbSeparatorStrokeDashoffset

This component is used to render a strokeDashoffset attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_598_END
### DropdownMenu.BreadcrumbHomeStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_599_END
### DropdownMenu.BreadcrumbEllipsisStrokeDashoffset

This component is used to render a strokeDashoffset attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_600_END
### DropdownMenu.BreadcrumbCurrentStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_601_END
### DropdownMenu.BreadcrumbItemStrokeDashoffset

This component is used to render a strokeDashoffset attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_602_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinecap

This component is used to render a strokeLinecap attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_603_END
### DropdownMenu.BreadcrumbHomeStrokeLinecap

This component is used to render a strokeLinecap attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_604_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinecap

This component is used to render a strokeLinecap attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_605_END
### DropdownMenu.BreadcrumbCurrentStrokeLinecap

This component is used to render a strokeLinecap attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_606_END
### DropdownMenu.BreadcrumbItemStrokeLinecap

This component is used to render a strokeLinecap attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_607_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinejoin

This component is used to render a strokeLinejoin attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_608_END
### DropdownMenu.BreadcrumbHomeStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_609_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinejoin

This component is used to render a strokeLinejoin attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_610_END
### DropdownMenu.BreadcrumbCurrentStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_611_END
### DropdownMenu.BreadcrumbItemStrokeLinejoin

This component is used to render a strokeLinejoin attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_612_END
### DropdownMenu.BreadcrumbSeparatorStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_613_END
### DropdownMenu.BreadcrumbHomeStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbhomestrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_614_END
### DropdownMenu.BreadcrumbEllipsisStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_615_END
### DropdownMenu.BreadcrumbCurrentStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_616_END
### DropdownMenu.BreadcrumbItemStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbitemstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_617_END
### DropdownMenu.BreadcrumbSeparatorStrokeWidth

This component is used to render a strokeWidth attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_618_END
### DropdownMenu.BreadcrumbHomeStrokeWidth

This component is used to render a strokeWidth attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbhomestrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_619_END
### DropdownMenu.BreadcrumbEllipsisStrokeWidth

This component is used to render a strokeWidth attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_620_END
### DropdownMenu.BreadcrumbCurrentStrokeWidth

This component is used to render a strokeWidth attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_621_END
### DropdownMenu.BreadcrumbItemStrokeWidth

This component is used to render a strokeWidth attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbitemstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_622_END
### DropdownMenu.BreadcrumbSeparatorStrokeDasharray

This component is used to render a strokeDasharray attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_623_END
### DropdownMenu.BreadcrumbHomeStrokeDasharray

This component is used to render a strokeDasharray attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_624_END
### DropdownMenu.BreadcrumbEllipsisStrokeDasharray

This component is used to render a strokeDasharray attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_625_END
### DropdownMenu.BreadcrumbCurrentStrokeDasharray

This component is used to render a strokeDasharray attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_626_END
### DropdownMenu.BreadcrumbItemStrokeDasharray

This component is used to render a strokeDasharray attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_627_END
### DropdownMenu.BreadcrumbSeparatorStrokeDashoffset

This component is used to render a strokeDashoffset attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_628_END
### DropdownMenu.BreadcrumbHomeStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_629_END
### DropdownMenu.BreadcrumbEllipsisStrokeDashoffset

This component is used to render a strokeDashoffset attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_630_END
### DropdownMenu.BreadcrumbCurrentStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_631_END
### DropdownMenu.BreadcrumbItemStrokeDashoffset

This component is used to render a strokeDashoffset attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_632_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinecap

This component is used to render a strokeLinecap attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_633_END
### DropdownMenu.BreadcrumbHomeStrokeLinecap

This component is used to render a strokeLinecap attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_634_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinecap

This component is used to render a strokeLinecap attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_635_END
### DropdownMenu.BreadcrumbCurrentStrokeLinecap

This component is used to render a strokeLinecap attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_636_END
### DropdownMenu.BreadcrumbItemStrokeLinecap

This component is used to render a strokeLinecap attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_637_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinejoin

This component is used to render a strokeLinejoin attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_638_END
### DropdownMenu.BreadcrumbHomeStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_639_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinejoin

This component is used to render a strokeLinejoin attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_640_END
### DropdownMenu.BreadcrumbCurrentStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_641_END
### DropdownMenu.BreadcrumbItemStrokeLinejoin

This component is used to render a strokeLinejoin attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_642_END
### DropdownMenu.BreadcrumbSeparatorStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_643_END
### DropdownMenu.BreadcrumbHomeStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbhomestrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_644_END
### DropdownMenu.BreadcrumbEllipsisStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_645_END
### DropdownMenu.BreadcrumbCurrentStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_646_END
### DropdownMenu.BreadcrumbItemStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbitemstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_647_END
### DropdownMenu.BreadcrumbSeparatorStrokeWidth

This component is used to render a strokeWidth attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_648_END
### DropdownMenu.BreadcrumbHomeStrokeWidth

This component is used to render a strokeWidth attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbhomestrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_649_END
### DropdownMenu.BreadcrumbEllipsisStrokeWidth

This component is used to render a strokeWidth attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_650_END
### DropdownMenu.BreadcrumbCurrentStrokeWidth

This component is used to render a strokeWidth attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_651_END
### DropdownMenu.BreadcrumbItemStrokeWidth

This component is used to render a strokeWidth attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbitemstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_652_END
### DropdownMenu.BreadcrumbSeparatorStrokeDasharray

This component is used to render a strokeDasharray attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_653_END
### DropdownMenu.BreadcrumbHomeStrokeDasharray

This component is used to render a strokeDasharray attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_654_END
### DropdownMenu.BreadcrumbEllipsisStrokeDasharray

This component is used to render a strokeDasharray attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_655_END
### DropdownMenu.BreadcrumbCurrentStrokeDasharray

This component is used to render a strokeDasharray attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_656_END
### DropdownMenu.BreadcrumbItemStrokeDasharray

This component is used to render a strokeDasharray attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_657_END
### DropdownMenu.BreadcrumbSeparatorStrokeDashoffset

This component is used to render a strokeDashoffset attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_658_END
### DropdownMenu.BreadcrumbHomeStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_659_END
### DropdownMenu.BreadcrumbEllipsisStrokeDashoffset

This component is used to render a strokeDashoffset attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_660_END
### DropdownMenu.BreadcrumbCurrentStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_661_END
### DropdownMenu.BreadcrumbItemStrokeDashoffset

This component is used to render a strokeDashoffset attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_662_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinecap

This component is used to render a strokeLinecap attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_663_END
### DropdownMenu.BreadcrumbHomeStrokeLinecap

This component is used to render a strokeLinecap attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_664_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinecap

This component is used to render a strokeLinecap attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_665_END
### DropdownMenu.BreadcrumbCurrentStrokeLinecap

This component is used to render a strokeLinecap attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_666_END
### DropdownMenu.BreadcrumbItemStrokeLinecap

This component is used to render a strokeLinecap attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_667_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinejoin

This component is used to render a strokeLinejoin attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_668_END
### DropdownMenu.BreadcrumbHomeStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_669_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinejoin

This component is used to render a strokeLinejoin attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_670_END
### DropdownMenu.BreadcrumbCurrentStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_671_END
### DropdownMenu.BreadcrumbItemStrokeLinejoin

This component is used to render a strokeLinejoin attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_672_END
### DropdownMenu.BreadcrumbSeparatorStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_673_END
### DropdownMenu.BreadcrumbHomeStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbhomestrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_674_END
### DropdownMenu.BreadcrumbEllipsisStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_675_END
### DropdownMenu.BreadcrumbCurrentStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_676_END
### DropdownMenu.BreadcrumbItemStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbitemstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_677_END
### DropdownMenu.BreadcrumbSeparatorStrokeWidth

This component is used to render a strokeWidth attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_678_END
### DropdownMenu.BreadcrumbHomeStrokeWidth

This component is used to render a strokeWidth attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbhomestrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_679_END
### DropdownMenu.BreadcrumbEllipsisStrokeWidth

This component is used to render a strokeWidth attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_680_END
### DropdownMenu.BreadcrumbCurrentStrokeWidth

This component is used to render a strokeWidth attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_681_END
### DropdownMenu.BreadcrumbItemStrokeWidth

This component is used to render a strokeWidth attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbitemstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_682_END
### DropdownMenu.BreadcrumbSeparatorStrokeDasharray

This component is used to render a strokeDasharray attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_683_END
### DropdownMenu.BreadcrumbHomeStrokeDasharray

This component is used to render a strokeDasharray attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_684_END
### DropdownMenu.BreadcrumbEllipsisStrokeDasharray

This component is used to render a strokeDasharray attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_685_END
### DropdownMenu.BreadcrumbCurrentStrokeDasharray

This component is used to render a strokeDasharray attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_686_END
### DropdownMenu.BreadcrumbItemStrokeDasharray

This component is used to render a strokeDasharray attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_687_END
### DropdownMenu.BreadcrumbSeparatorStrokeDashoffset

This component is used to render a strokeDashoffset attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_688_END
### DropdownMenu.BreadcrumbHomeStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_689_END
### DropdownMenu.BreadcrumbEllipsisStrokeDashoffset

This component is used to render a strokeDashoffset attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_690_END
### DropdownMenu.BreadcrumbCurrentStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_691_END
### DropdownMenu.BreadcrumbItemStrokeDashoffset

This component is used to render a strokeDashoffset attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_692_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinecap

This component is used to render a strokeLinecap attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_693_END
### DropdownMenu.BreadcrumbHomeStrokeLinecap

This component is used to render a strokeLinecap attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_694_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinecap

This component is used to render a strokeLinecap attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_695_END
### DropdownMenu.BreadcrumbCurrentStrokeLinecap

This component is used to render a strokeLinecap attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_696_END
### DropdownMenu.BreadcrumbItemStrokeLinecap

This component is used to render a strokeLinecap attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_697_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinejoin

This component is used to render a strokeLinejoin attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_698_END
### DropdownMenu.BreadcrumbHomeStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_699_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinejoin

This component is used to render a strokeLinejoin attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_700_END
### DropdownMenu.BreadcrumbCurrentStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_701_END
### DropdownMenu.BreadcrumbItemStrokeLinejoin

This component is used to render a strokeLinejoin attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_702_END
### DropdownMenu.BreadcrumbSeparatorStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_703_END
### DropdownMenu.BreadcrumbHomeStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbhomestrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_704_END
### DropdownMenu.BreadcrumbEllipsisStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_705_END
### DropdownMenu.BreadcrumbCurrentStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_706_END
### DropdownMenu.BreadcrumbItemStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbitemstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_707_END
### DropdownMenu.BreadcrumbSeparatorStrokeWidth

This component is used to render a strokeWidth attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_708_END
### DropdownMenu.BreadcrumbHomeStrokeWidth

This component is used to render a strokeWidth attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbhomestrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_709_END
### DropdownMenu.BreadcrumbEllipsisStrokeWidth

This component is used to render a strokeWidth attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_710_END
### DropdownMenu.BreadcrumbCurrentStrokeWidth

This component is used to render a strokeWidth attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_711_END
### DropdownMenu.BreadcrumbItemStrokeWidth

This component is used to render a strokeWidth attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbitemstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_712_END
### DropdownMenu.BreadcrumbSeparatorStrokeDasharray

This component is used to render a strokeDasharray attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_713_END
### DropdownMenu.BreadcrumbHomeStrokeDasharray

This component is used to render a strokeDasharray attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_714_END
### DropdownMenu.BreadcrumbEllipsisStrokeDasharray

This component is used to render a strokeDasharray attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_715_END
### DropdownMenu.BreadcrumbCurrentStrokeDasharray

This component is used to render a strokeDasharray attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_716_END
### DropdownMenu.BreadcrumbItemStrokeDasharray

This component is used to render a strokeDasharray attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_717_END
### DropdownMenu.BreadcrumbSeparatorStrokeDashoffset

This component is used to render a strokeDashoffset attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_718_END
### DropdownMenu.BreadcrumbHomeStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_719_END
### DropdownMenu.BreadcrumbEllipsisStrokeDashoffset

This component is used to render a strokeDashoffset attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_720_END
### DropdownMenu.BreadcrumbCurrentStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_721_END
### DropdownMenu.BreadcrumbItemStrokeDashoffset

This component is used to render a strokeDashoffset attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_722_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinecap

This component is used to render a strokeLinecap attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_723_END
### DropdownMenu.BreadcrumbHomeStrokeLinecap

This component is used to render a strokeLinecap attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_724_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinecap

This component is used to render a strokeLinecap attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_725_END
### DropdownMenu.BreadcrumbCurrentStrokeLinecap

This component is used to render a strokeLinecap attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_726_END
### DropdownMenu.BreadcrumbItemStrokeLinecap

This component is used to render a strokeLinecap attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_727_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinejoin

This component is used to render a strokeLinejoin attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_728_END
### DropdownMenu.BreadcrumbHomeStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_729_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinejoin

This component is used to render a strokeLinejoin attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_730_END
### DropdownMenu.BreadcrumbCurrentStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_731_END
### DropdownMenu.BreadcrumbItemStrokeLinejoin

This component is used to render a strokeLinejoin attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_732_END
### DropdownMenu.BreadcrumbSeparatorStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_733_END
### DropdownMenu.BreadcrumbHomeStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbhomestrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_734_END
### DropdownMenu.BreadcrumbEllipsisStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_735_END
### DropdownMenu.BreadcrumbCurrentStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_736_END
### DropdownMenu.BreadcrumbItemStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbitemstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_737_END
### DropdownMenu.BreadcrumbSeparatorStrokeWidth

This component is used to render a strokeWidth attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_738_END
### DropdownMenu.BreadcrumbHomeStrokeWidth

This component is used to render a strokeWidth attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbhomestrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_739_END
### DropdownMenu.BreadcrumbEllipsisStrokeWidth

This component is used to render a strokeWidth attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_740_END
### DropdownMenu.BreadcrumbCurrentStrokeWidth

This component is used to render a strokeWidth attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_741_END
### DropdownMenu.BreadcrumbItemStrokeWidth

This component is used to render a strokeWidth attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbitemstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_742_END
### DropdownMenu.BreadcrumbSeparatorStrokeDasharray

This component is used to render a strokeDasharray attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_743_END
### DropdownMenu.BreadcrumbHomeStrokeDasharray

This component is used to render a strokeDasharray attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_744_END
### DropdownMenu.BreadcrumbEllipsisStrokeDasharray

This component is used to render a strokeDasharray attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_745_END
### DropdownMenu.BreadcrumbCurrentStrokeDasharray

This component is used to render a strokeDasharray attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_746_END
### DropdownMenu.BreadcrumbItemStrokeDasharray

This component is used to render a strokeDasharray attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_747_END
### DropdownMenu.BreadcrumbSeparatorStrokeDashoffset

This component is used to render a strokeDashoffset attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_748_END
### DropdownMenu.BreadcrumbHomeStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_749_END
### DropdownMenu.BreadcrumbEllipsisStrokeDashoffset

This component is used to render a strokeDashoffset attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_750_END
### DropdownMenu.BreadcrumbCurrentStrokeDashoffset

This component is used to render a strokeDashoffset attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_751_END
### DropdownMenu.BreadcrumbItemStrokeDashoffset

This component is used to render a strokeDashoffset attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedashoffset) component.
GRAVITY_TRANSLATION_BLOCK_752_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinecap

This component is used to render a strokeLinecap attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_753_END
### DropdownMenu.BreadcrumbHomeStrokeLinecap

This component is used to render a strokeLinecap attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_754_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinecap

This component is used to render a strokeLinecap attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_755_END
### DropdownMenu.BreadcrumbCurrentStrokeLinecap

This component is used to render a strokeLinecap attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_756_END
### DropdownMenu.BreadcrumbItemStrokeLinecap

This component is used to render a strokeLinecap attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinecap](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinccap) component.
GRAVITY_TRANSLATION_BLOCK_757_END
### DropdownMenu.BreadcrumbSeparatorStrokeLinejoin

This component is used to render a strokeLinejoin attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_758_END
### DropdownMenu.BreadcrumbHomeStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbhomestrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_759_END
### DropdownMenu.BreadcrumbEllipsisStrokeLinejoin

This component is used to render a strokeLinejoin attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_760_END
### DropdownMenu.BreadcrumbCurrentStrokeLinejoin

This component is used to render a strokeLinejoin attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_761_END
### DropdownMenu.BreadcrumbItemStrokeLinejoin

This component is used to render a strokeLinejoin attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeLinejoin](https://react-aria.com/docs/dropdown#breadcrumbitemstrokelinjoin) component.
GRAVITY_TRANSLATION_BLOCK_762_END
### DropdownMenu.BreadcrumbSeparatorStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_763_END
### DropdownMenu.BreadcrumbHomeStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbhomestrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_764_END
### DropdownMenu.BreadcrumbEllipsisStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_765_END
### DropdownMenu.BreadcrumbCurrentStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_766_END
### DropdownMenu.BreadcrumbItemStrokeMiterlimit

This component is used to render a strokeMiterlimit attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeMiterlimit](https://react-aria.com/docs/dropdown#breadcrumbitemstrokemiterlimit) component.
GRAVITY_TRANSLATION_BLOCK_767_END
### DropdownMenu.BreadcrumbSeparatorStrokeWidth

This component is used to render a strokeWidth attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_768_END
### DropdownMenu.BreadcrumbHomeStrokeWidth

This component is used to render a strokeWidth attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbhomestrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_769_END
### DropdownMenu.BreadcrumbEllipsisStrokeWidth

This component is used to render a strokeWidth attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_770_END
### DropdownMenu.BreadcrumbCurrentStrokeWidth

This component is used to render a strokeWidth attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_771_END
### DropdownMenu.BreadcrumbItemStrokeWidth

This component is used to render a strokeWidth attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeWidth](https://react-aria.com/docs/dropdown#breadcrumbitemstrokewidth) component.
GRAVITY_TRANSLATION_BLOCK_772_END
### DropdownMenu.BreadcrumbSeparatorStrokeDasharray

This component is used to render a strokeDasharray attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_773_END
### DropdownMenu.BreadcrumbHomeStrokeDasharray

This component is used to render a strokeDasharray attribute for the home breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbHomeStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbhomestrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_774_END
### DropdownMenu.BreadcrumbEllipsisStrokeDasharray

This component is used to render a strokeDasharray attribute for truncated breadcrumbs.

It is a wrapper around the [React Aria Dropdown.BreadcrumbEllipsisStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbellipsisstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_775_END
### DropdownMenu.BreadcrumbCurrentStrokeDasharray

This component is used to render a strokeDasharray attribute for the current breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbCurrentStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbcurrentstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_776_END
### DropdownMenu.BreadcrumbItemStrokeDasharray

This component is used to render a strokeDasharray attribute for a breadcrumb item.

It is a wrapper around the [React Aria Dropdown.BreadcrumbItemStrokeDasharray](https://react-aria.com/docs/dropdown#breadcrumbitemstrokedasharray) component.
GRAVITY_TRANSLATION_BLOCK_777_END
### DropdownMenu.BreadcrumbSeparatorStrokeDashoffset

This component is used to render a strokeDashoffset attribute for breadcrumb separators.

It is a wrapper around the [React Aria Dropdown.BreadcrumbSeparatorStrokeDashoffset](https://react-aria.com/docs/dropdown#breadcrumbseparatorstrokedashoffset) component

| Name         | Beschreibung                                                                                                                            |                      Typ                      | Standardwert |
| :----------- | :-------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :----------: |
| `text`       | Inhalt des Menüelements.                                                                                                                |               `React.ReactNode`                |              |
| `action`     | Klick-Handler für Menüelemente. Er erhält Parameter von der übergeordneten Dropdown-Menükomponente (sowohl `event` als auch `data`).      | `(event: React.MouseEvent, data: any) => void` |              |
| `iconStart`  | Symbol des Menüelements vor dem Inhalt.                                                                                                 |               `React.ReactNode`                |              |
| `iconEnd`    | Symbol des Menüelements nach dem Inhalt. Wird ignoriert, wenn das Element ein Untermenü hat.                                            |               `React.ReactNode`                |              |
| `hidden`     | Bestimmt, ob das Element ausgeblendet ist.                                                                                             |                   `boolean`                    |              |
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