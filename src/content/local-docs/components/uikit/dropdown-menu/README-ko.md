드롭다운 메뉴 컴포넌트는 항목 그룹화, 하위 메뉴 및 사용자 정의 가능한 토글을 제공합니다. 드롭다운 메뉴 항목은 `items` 속성으로 구성됩니다. 기본적으로 메뉴 토글은 타원형 아이콘(**⋯**)이 있는 버튼이며, `renderSwitcher` 속성으로 재정의할 수 있습니다.

```tsx
import {DropdownMenu} from '@gravity-ui/uikit/legacy';
```

GRAVITY_TRANSLATION_BLOCK_0_END

GRAVITY_TRANSLATION_BLOCK_1_END

## 그룹화된 항목

`DropdownMenu` 항목은 `items` 배열에 중첩된 메뉴 항목 배열을 도입하여 그룹화하고 다른 메뉴 항목과 시각적으로 분리할 수 있습니다.

GRAVITY_TRANSLATION_BLOCK_2_END

GRAVITY_TRANSLATION_BLOCK_3_END

## 하위 메뉴

개별 메뉴 항목의 `items` 속성은 해당 항목에 중첩된 하위 항목을 추가합니다.

하위 메뉴가 있는 메뉴 항목에는 추가 스타일링을 위해 다음과 같은 추가 클래스 이름이 지정됩니다.

- `.g-dropdown-menu-legacy__menu-item_with-submenu`: 두 개 이상의 중첩된 항목이 있는 항목의 경우.
- `.g-dropdown-menu-legacy__menu-item_active-parent`: 현재 하위 메뉴가 열려 있는 항목의 경우.

GRAVITY_TRANSLATION_BLOCK_4_END

GRAVITY_TRANSLATION_BLOCK_5_END

## 사용자 정의 메뉴 토글

메뉴 토글을 구성하려면 `renderSwitcher` 속성을 사용합니다. 이는 React 컴포넌트를 반환하는 모든 함수일 수 있습니다(TypeScript 용어로는 [`SwitcherProps`](#switcherprops) 아래 참조). 기본적으로 메뉴 토글은 타원형 아이콘(**⋯**)이 있는 버튼입니다.

GRAVITY_TRANSLATION_BLOCK_6_END

GRAVITY_TRANSLATION_BLOCK_7_END

위의 예는 사용자 정의 가능한 메뉴 토글의 아이디어를 보여주기 위해 지나치게 단순화되었습니다. 실제 애플리케이션에서는 클릭 가능한 메뉴 토글이 키보드 및 버튼과 같은 기타 보조 기술로 액세스할 수 있는 컴포넌트여야 합니다.

## 사용자 정의 아이콘

`iconStart` 또는 `iconEnd` 속성을 사용하여 `DropdownMenu` 항목에 사용자 정의 아이콘을 추가할 수 있습니다. 기본적으로 `DropdownMenu` 항목에는 아이콘이 없습니다.

`DropdownMenu`의 `renderSwitcher` 속성을 사용하여 메뉴 토글 아이콘을 변경할 수 있습니다. 기본적으로 메뉴 토글은 타원형 아이콘(**⋯**)이 있는 버튼입니다.

GRAVITY_TRANSLATION_BLOCK_8_END

GRAVITY_TRANSLATION_BLOCK_9_END

## 속성

GRAVITY_TRANSLATION_BLOCK_10_END

| 이름                       | 설명                                                                                               |                        타입                        |    기본값    |
| :------------------------- | :------------------------------------------------------------------------------------------------- | :------------------------------------------------: | :-----------: |
| `items`                    | 항목 배열. 중첩된 항목 배열은 시각적으로 구분된 그룹을 나타냅니다.                                         | `(DropdownMenuItem \| DropdownMenuItem[])[] \| []` |               |
| `data`                     | 메뉴에서 호출된 액션에 제공되는 페이로드입니다. (컨텍스트 메뉴에 유용할 수 있습니다.)                        |                       `any`                        |               |
| `icon`                     | 기본 `switcher`의 아이콘입니다.                                                                    |                 `React.ReactNode`                  | 줄임표 아이콘 |
| `size`                     | 기본 `switcher`와 메뉴 모두에 적용됩니다.                                                              |            `'s' \| 'm' \| 'l' \| 'xl'`             |     `'m'`     |
| `disabled`                 | 이 속성을 `true`로 설정하면 `switcher` 버튼이 비활성화되고 메뉴가 열리지 않습니다.                               |                     `boolean`                      |               |
| `renderSwitcher`           | 메뉴 토글 컨트롤을 위한 렌더링 함수입니다.                                                               |                 `React.ReactNode`                  |               |
| `switcherWrapperClassName` | `switcher`의 부모 컴포넌트의 `className` 속성에 대한 값입니다.                                             |                      `string`                      |               |
| `defaultSwitcherProps`     | 기본 `switcher` 속성입니다.                                                                        |                   `ButtonProps`                    |               |
| `defaultSwitcherClassName` | 기본 `switcher`의 `className` 속성에 대한 값입니다.                                                     |                      `string`                      |               |
| `menuProps`                | 기본 드롭다운 메뉴 팝업 속성을 재정의합니다.                                                              |                    `MenuProps`                     |               |
| `popupProps`               | 기본 팝업 속성을 재정의합니다.                                                                       |                    `PopupProps`                    |               |
| `open`                     | 드롭다운 메뉴 표시를 토글합니다.                                                                     |                     `boolean`                      |               |
| `onOpenToggle`             | 메뉴가 열리거나 닫힐 때 호출됩니다.                                                                    |                    `() => void`                    |               |
| `onSwitcherClick`          | `switcher`를 클릭할 때 호출됩니다.                                                                    |       `React.MouseEventHandler<HTMLElement>`       |               |
| `hideOnScroll`             | 부모 요소가 스크롤될 때 메뉴를 숨길지 여부를 지정합니다.                                                     |                     `boolean`                      |    `true`     |
| `children`                 | 메뉴 팝업 내부의 사용자 정의 콘텐츠입니다.                                                               |                 `React.ReactNode`                  |               |

### DropdownMenuItem

이 타입은 개별 드롭다운 메뉴 항목을 설명합니다.
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This component renders a dropdown menu. It can be used to present a list of options to the user.

```jsx
<DropdownMenu
  label="Select an option"
  options={[
    { label: "Option 1", value: "option1" },
    { label: "Option 2", value: "option2" },
    { label: "Option 3", value: "option3" },
  ]}
  onSelect={(value) => console.log("Selected:", value)}
/>
```

GRAVITY_TRANSLATION_BLOCK_2_END
### Props

This component accepts the following props:

GRAVITY_TRANSLATION_BLOCK_3_END
#### `label`

*   **Type:** `string`
*   **Description:** The label to display for the dropdown menu.

GRAVITY_TRANSLATION_BLOCK_4_END
#### `options`

*   **Type:** `Array<DropdownMenuItem>`
*   **Description:** An array of `DropdownMenuItem` objects that represent the options in the dropdown.

GRAVITY_TRANSLATION_BLOCK_5_END
#### `onSelect`

*   **Type:** `(value: string) => void`
*   **Description:** A callback function that is called when an option is selected. The selected option's `value` is passed as an argument.

GRAVITY_TRANSLATION_BLOCK_6_END
#### `disabled`

*   **Type:** `boolean`
*   **Description:** If `true`, the dropdown menu will be disabled and unclickable. Defaults to `false`.

GRAVITY_TRANSLATION_BLOCK_7_END
#### `placeholder`

*   **Type:** `string`
*   **Description:** Text to display when no option is selected.

GRAVITY_TRANSLATION_BLOCK_8_END
#### `className`

*   **Type:** `string`
*   **Description:** Additional CSS class name to apply to the dropdown menu.

GRAVITY_TRANSLATION_BLOCK_9_END
#### `style`

*   **Type:** `React.CSSProperties`
*   **Description:** Inline styles to apply to the dropdown menu.

GRAVITY_TRANSLATION_BLOCK_10_END
#### `menuClassName`

*   **Type:** `string`
*   **Description:** Additional CSS class name to apply to the dropdown menu's list of options.

GRAVITY_TRANSLATION_BLOCK_11_END
#### `menuStyle`

*   **Type:** `React.CSSProperties`
*   **Description:** Inline styles to apply to the dropdown menu's list of options.

GRAVITY_TRANSLATION_BLOCK_12_END
#### `value`

*   **Type:** `string | undefined`
*   **Description:** The currently selected value. If provided, the dropdown will display this value.

GRAVITY_TRANSLATION_BLOCK_13_END
#### `onChange`

*   **Type:** `(value: string | undefined) => void`
*   **Description:** A callback function that is called when the selected value changes. The new selected value is passed as an argument.

GRAVITY_TRANSLATION_BLOCK_14_END
#### `open`

*   **Type:** `boolean`
*   **Description:** Controls whether the dropdown menu is open or closed.

GRAVITY_TRANSLATION_BLOCK_15_END
#### `onToggle`

*   **Type:** `(isOpen: boolean) => void`
*   **Description:** A callback function that is called when the dropdown menu's open state is toggled. The new open state is passed as an argument.

GRAVITY_TRANSLATION_BLOCK_16_END
#### `closeOnSelect`

*   **Type:** `boolean`
*   **Description:** If `true`, the dropdown menu will close automatically after an option is selected. Defaults to `true`.

GRAVITY_TRANSLATION_BLOCK_17_END
#### `align`

*   **Type:** `'left' | 'right'`
*   **Description:** The alignment of the dropdown menu relative to the trigger. Defaults to `'left'`.

GRAVITY_TRANSLATION_BLOCK_18_END
#### `maxHeight`

*   **Type:** `number`
*   **Description:** The maximum height of the dropdown menu in pixels. If the content exceeds this height, a scrollbar will appear.

GRAVITY_TRANSLATION_BLOCK_19_END
#### `id`

*   **Type:** `string`
*   **Description:** An ID to apply to the dropdown menu's trigger element. Useful for accessibility.

GRAVITY_TRANSLATION_BLOCK_20_END
#### `ariaLabel`

*   **Type:** `string`
*   **Description:** An ARIA label to apply to the dropdown menu's trigger element for screen readers.

GRAVITY_TRANSLATION_BLOCK_21_END
#### `renderOption`

*   **Type:** `(option: DropdownMenuItem) => React.ReactNode`
*   **Description:** A custom render function for each option in the dropdown. Allows for more complex option rendering.

GRAVITY_TRANSLATION_BLOCK_22_END
#### `renderValue`

*   **Type:** `(value: string | undefined, options: DropdownMenuItem[]) => React.ReactNode`
*   **Description:** A custom render function for the currently selected value displayed in the dropdown trigger.

GRAVITY_TRANSLATION_BLOCK_23_END
#### `renderEmpty`

*   **Type:** `() => React.ReactNode`
*   **Description:** A custom render function for when there are no options available in the dropdown.

GRAVITY_TRANSLATION_BLOCK_24_END
#### `searchable`

*   **Type:** `boolean`
*   **Description:** If `true`, a search input will be displayed at the top of the dropdown, allowing users to filter options. Defaults to `false`.

GRAVITY_TRANSLATION_BLOCK_25_END
#### `searchPlaceholder`

*   **Type:** `string`
*   **Description:** Placeholder text for the search input when `searchable` is `true`.

GRAVITY_TRANSLATION_BLOCK_26_END
#### `onSearch`

*   **Type:** `(searchTerm: string) => void`
*   **Description:** A callback function that is called when the search term changes. The current search term is passed as an argument.

GRAVITY_TRANSLATION_BLOCK_27_END
#### `clearable`

*   **Type:** `boolean`
*   **Description:** If `true`, a clear button will be displayed, allowing the user to deselect the current option. Defaults to `false`.

GRAVITY_TRANSLATION_BLOCK_28_END
#### `clearLabel`

*   **Type:** `string`
*   **Description:** The label for the clear button when `clearable` is `true`.

GRAVITY_TRANSLATION_BLOCK_29_END
#### `loading`

*   **Type:** `boolean`
*   **Description:** If `true`, a loading indicator will be displayed in the dropdown.

GRAVITY_TRANSLATION_BLOCK_30_END
#### `loadingText`

*   **Type:** `string`
*   **Description:** Text to display next to the loading indicator when `loading` is `true`.

GRAVITY_TRANSLATION_BLOCK_31_END
#### `noOptionsText`

*   **Type:** `string`
*   **Description:** Text to display when no options are found after filtering or if the options list is empty.

GRAVITY_TRANSLATION_BLOCK_32_END
#### `icon`

*   **Type:** `React.ReactNode`
*   **Description:** A custom icon to display next to the dropdown label.

GRAVITY_TRANSLATION_BLOCK_33_END
#### `iconPosition`

*   **Type:** `'left' | 'right'`
*   **Description:** The position of the custom icon relative to the label. Defaults to `'left'`.

GRAVITY_TRANSLATION_BLOCK_34_END
#### `required`

*   **Type:** `boolean`
*   **Description:** If `true`, indicates that a selection is required. This might affect form validation.

GRAVITY_TRANSLATION_BLOCK_35_END
#### `errorMessage`

*   **Type:** `string`
*   **Description:** An error message to display below the dropdown if there's a validation error.

GRAVITY_TRANSLATION_BLOCK_36_END
#### `size`

*   **Type:** `'small' | 'medium' | 'large'`
*   **Description:** The size of the dropdown input. Defaults to `'medium'`.

GRAVITY_TRANSLATION_BLOCK_37_END
#### `variant`

*   **Type:** `'outline' | 'filled'`
*   **Description:** The visual style variant of the dropdown input. Defaults to `'outline'`.

GRAVITY_TRANSLATION_BLOCK_38_END
#### `dropdownWidth`

*   **Type:** `'trigger' | 'content'`
*   **Description:** Determines the width of the dropdown menu. `'trigger'` makes it the same width as the trigger, while `'content'` makes it as wide as its content. Defaults to `'trigger'`.

GRAVITY_TRANSLATION_BLOCK_39_END
#### `appendTo`

*   **Type:** `HTMLElement | null`
*   **Description:** Specifies the DOM element to which the dropdown menu should be appended. Useful for controlling portal behavior. Defaults to `document.body`.

GRAVITY_TRANSLATION_BLOCK_40_END
#### `offset`

*   **Type:** `[number, number]`
*   **Description:** An array of two numbers representing the offset in pixels from the trigger element. The first number is the main offset (e.g., vertical), and the second is the cross offset (e.g., horizontal).

GRAVITY_TRANSLATION_BLOCK_41_END
#### `placement`

*   **Type:** `'auto' | 'auto-start' | 'auto-end' | 'top' | 'top-start' | 'top-end' | 'bottom' | 'bottom-start' | 'bottom-end' | 'right' | 'right-start' | 'right-end' | 'left' | 'left-start' | 'left-end'`
*   **Description:** Specifies the preferred placement of the dropdown menu relative to the trigger element.

GRAVITY_TRANSLATION_BLOCK_42_END
#### `fallbackPlacements`

*   **Type:** `Array<'auto' | 'auto-start' | 'auto-end' | 'top' | 'top-start' | 'top-end' | 'bottom' | 'bottom-start' | 'bottom-end' | 'right' | 'right-start' | 'right-end' | 'left' | 'left-start' | 'left-end'>`
*   **Description:** An array of fallback placements to try if the preferred `placement` is not available.

GRAVITY_TRANSLATION_BLOCK_43_END
#### `modifiers`

*   **Type:** `Array<object>`
*   **Description:** An array of Popper.js modifiers to customize the positioning behavior of the dropdown menu.

GRAVITY_TRANSLATION_BLOCK_44_END
#### `preventOverflow`

*   **Type:** `boolean`
*   **Description:** If `true`, the dropdown menu will attempt to prevent itself from overflowing the viewport. Defaults to `true`.

GRAVITY_TRANSLATION_BLOCK_45_END
#### `flip`

*   **Type:** `boolean`
*   **Description:** If `true`, the dropdown menu will flip its placement if it overflows the viewport. Defaults to `true`.

GRAVITY_TRANSLATION_BLOCK_46_END
#### `hideArrow`

*   **Type:** `boolean`
*   **Description:** If `true`, the arrow indicating the connection to the trigger element will be hidden. Defaults to `false`.

GRAVITY_TRANSLATION_BLOCK_47_END
#### `arrowClassName`

*   **Type:** `string`
*   **Description:** Additional CSS class name to apply to the dropdown arrow.

GRAVITY_TRANSLATION_BLOCK_48_END
#### `arrowStyle`

*   **Type:** `React.CSSProperties`
*   **Description:** Inline styles to apply to the dropdown arrow.

GRAVITY_TRANSLATION_BLOCK_49_END
#### `arrowOffset`

*   **Type:** `number`
*   **Description:** The offset of the arrow from the edges of the dropdown menu.

GRAVITY_TRANSLATION_BLOCK_50_END
#### `zIndex`

*   **Type:** `number`
*   **Description:** The `z-index` value for the dropdown menu.

GRAVITY_TRANSLATION_BLOCK_51_END
#### `portal`

*   **Type:** `boolean`
*   **Description:** If `true`, the dropdown menu will be rendered in a portal, typically appended to `document.body`. This helps with stacking context issues. Defaults to `false`.

GRAVITY_TRANSLATION_BLOCK_52_END
#### `portalClassName`

*   **Type:** `string`
*   **Description:** Additional CSS class name to apply to the portal element when `portal` is `true`.

GRAVITY_TRANSLATION_BLOCK_53_END
#### `portalStyle`

*   **Type:** `React.CSSProperties`
*   **Description:** Inline styles to apply to the portal element when `portal` is `true`.

GRAVITY_TRANSLATION_BLOCK_54_END
#### `onFocus`

*   **Type:** `(event: React.FocusEvent<HTMLButtonElement>) => void`
*   **Description:** Callback function for when the dropdown trigger element receives focus.

GRAVITY_TRANSLATION_BLOCK_55_END
#### `onBlur`

*   **Type:** `(event: React.FocusEvent<HTMLButtonElement>) => void`
*   **Description:** Callback function for when the dropdown trigger element loses focus.

GRAVITY_TRANSLATION_BLOCK_56_END
#### `onKeyDown`

*   **Type:** `(event: React.KeyboardEvent<HTMLButtonElement>) => void`
*   **Description:** Callback function for when a key is pressed while the dropdown trigger element is focused.

GRAVITY_TRANSLATION_BLOCK_57_END
#### `onClick`

*   **Type:** `(event: React.MouseEvent<HTMLButtonElement>) => void`
*   **Description:** Callback function for when the dropdown trigger element is clicked.

GRAVITY_TRANSLATION_BLOCK_58_END
#### `onMouseOver`

*   **Type:** `(event: React.MouseEvent<HTMLButtonElement>) => void`
*   **Description:** Callback function for when the mouse pointer enters the dropdown trigger element.

GRAVITY_TRANSLATION_BLOCK_59_END
#### `onMouseOut`

*   **Type:** `(event: React.MouseEvent<HTMLButtonElement>) => void`
*   **Description:** Callback function for when the mouse pointer leaves the dropdown trigger element.

GRAVITY_TRANSLATION_BLOCK_60_END
#### `data-testid`

*   **Type:** `string`
*   **Description:** A test ID attribute for the dropdown trigger element, useful for testing.

GRAVITY_TRANSLATION_BLOCK_61_END
#### `testId`

*   **Type:** `string`
*   **Description:** An alias for `data-testid`.

GRAVITY_TRANSLATION_BLOCK_62_END
### Example Usage

Here's an example of how to use the `DropdownMenu` component:

GRAVITY_TRANSLATION_BLOCK_63_END
```jsx
import React, { useState } from "react";
import { DropdownMenu, DropdownMenuItem } from "@your-ui-library/components"; // Adjust the import path

function MyComponent() {
  const [selectedOption, setSelectedOption] = useState<string | undefined>(undefined);

  const options: DropdownMenuItem[] = [
    { label: "Apple", value: "apple" },
    { label: "Banana", value: "banana" },
    { label: "Cherry", value: "cherry" },
  ];

  const handleSelect = (value: string) => {
    setSelectedOption(value);
    console.log("Selected:", value);
  };

  return (
    <DropdownMenu
      label="Choose a fruit"
      options={options}
      onSelect={handleSelect}
      value={selectedOption}
      placeholder="Select a fruit..."
      clearable={true}
      searchable={true}
      searchPlaceholder="Search for a fruit..."
    />
  );
}

export default MyComponent;
```

GRAVITY_TRANSLATION_BLOCK_64_END
### DropdownMenuItem

This type describes individual dropdown menu items.

GRAVITY_TRANSLATION_BLOCK_65_END
#### `label`

*   **Type:** `string`
*   **Description:** The text to display for the menu item.

GRAVITY_TRANSLATION_BLOCK_66_END
#### `value`

*   **Type:** `string`
*   **Description:** The value associated with the menu item. This is what will be returned by the `onSelect` callback.

GRAVITY_TRANSLATION_BLOCK_67_END
#### `disabled`

*   **Type:** `boolean`
*   **Description:** If `true`, this menu item will be disabled and unclickable. Defaults to `false`.

GRAVITY_TRANSLATION_BLOCK_68_END
#### `icon`

*   **Type:** `React.ReactNode`
*   **Description:** An optional icon to display next to the menu item's label.

GRAVITY_TRANSLATION_BLOCK_69_END
#### `iconPosition`

*   **Type:** `'left' | 'right'`
*   **Description:** The position of the icon relative to the label. Defaults to `'left'`.

GRAVITY_TRANSLATION_BLOCK_70_END
#### `className`

*   **Type:** `string`
*   **Description:** Additional CSS class name to apply to the menu item.

GRAVITY_TRANSLATION_BLOCK_71_END
#### `style`

*   **Type:** `React.CSSProperties`
*   **Description:** Inline styles to apply to the menu item.

GRAVITY_TRANSLATION_BLOCK_72_END
#### `data-testid`

*   **Type:** `string`
*   **Description:** A test ID attribute for the menu item, useful for testing.

GRAVITY_TRANSLATION_BLOCK_73_END
#### `testId`

*   **Type:** `string`
*   **Description:** An alias for `data-testid`.

GRAVITY_TRANSLATION_BLOCK_74_END
### Accessibility

The `DropdownMenu` component is designed with accessibility in mind. It uses appropriate ARIA attributes and keyboard navigation patterns.

*   **Keyboard Navigation:** Users can navigate through the options using the arrow keys (Up/Down) and select an option by pressing Enter or Space. The menu can be closed by pressing the Escape key.
*   **ARIA Attributes:** The component utilizes `aria-haspopup`, `aria-expanded`, and `aria-controls` to inform assistive technologies about the dropdown's state and relationship to its trigger.
*   **Focus Management:** Focus is managed correctly when the dropdown opens and closes, ensuring a smooth experience for keyboard and screen reader users.

GRAVITY_TRANSLATION_BLOCK_75_END
### Styling

The `DropdownMenu` component can be styled using the `className` and `style` props for the main container, and `menuClassName` and `menuStyle` for the dropdown list itself. You can also use the `renderOption` prop for highly customized item rendering.

GRAVITY_TRANSLATION_BLOCK_76_END
### Customization

The `DropdownMenu` component offers extensive customization options through its props:

*   **`renderOption`:** Allows you to completely customize how each option is rendered.
*   **`renderValue`:** Lets you define how the selected value is displayed in the trigger.
*   **`renderEmpty`:** Provides a way to display custom content when no options are available.
*   **Icons:** You can add custom icons to the trigger and individual menu items.
*   **Search and Clear:** Built-in support for search and clearing the selection enhances usability.

GRAVITY_TRANSLATION_BLOCK_77_END
### Advanced Usage

#### Controlled Component

The `DropdownMenu` can be used as a controlled component by managing the `value` and `open` props, and responding to `onChange` and `onToggle` events.

GRAVITY_TRANSLATION_BLOCK_78_END
```jsx
import React, { useState } from "react";
import { DropdownMenu, DropdownMenuItem } from "@your-ui-library/components"; // Adjust the import path

function ControlledDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState<string | undefined>("option1");

  const options: DropdownMenuItem[] = [
    { label: "Option 1", value: "option1" },
    { label: "Option 2", value: "option2" },
    { label: "Option 3", value: "option3" },
  ];

  const handleToggle = (open: boolean) => {
    setIsOpen(open);
  };

  const handleChange = (value: string | undefined) => {
    setSelectedValue(value);
    setIsOpen(false); // Close the dropdown after selection
  };

  return (
    <DropdownMenu
      label="Controlled Dropdown"
      options={options}
      value={selectedValue}
      open={isOpen}
      onToggle={handleToggle}
      onChange={handleChange}
      closeOnSelect={true}
    />
  );
}

export default ControlledDropdown;
```

GRAVITY_TRANSLATION_BLOCK_79_END
#### Custom Option Rendering

Use the `renderOption` prop to create complex menu items.

GRAVITY_TRANSLATION_BLOCK_80_END
```jsx
import React from "react";
import { DropdownMenu, DropdownMenuItem } from "@your-ui-library/components"; // Adjust the import path
import { FaStar } from "react-icons/fa"; // Example icon library

function CustomOptionDropdown() {
  const options: DropdownMenuItem[] = [
    { label: "Featured Item", value: "featured", icon: <FaStar color="gold" /> },
    { label: "Regular Item", value: "regular" },
    { label: "Disabled Item", value: "disabled", disabled: true },
  ];

  const renderCustomOption = (option: DropdownMenuItem) => (
    <div style={{ display: "flex", alignItems: "center", padding: "8px" }}>
      {option.icon && <span style={{ marginRight: "8px" }}>{option.icon}</span>}
      <span>{option.label}</span>
      {option.value === "featured" && <span style={{ marginLeft: "auto", color: "gray" }}>⭐</span>}
    </div>
  );

  return (
    <DropdownMenu
      label="Custom Options"
      options={options}
      renderOption={renderCustomOption}
      onSelect={(value) => console.log("Selected:", value)}
    />
  );
}

export default CustomOptionDropdown;
```

GRAVITY_TRANSLATION_BLOCK_81_END
#### Portal Usage

Use the `portal` prop to render the dropdown menu in a portal, which can help avoid stacking context issues.

GRAVITY_TRANSLATION_BLOCK_82_END
```jsx
import React from "react";
import { DropdownMenu, DropdownMenuItem } from "@your-ui-library/components"; // Adjust the import path

function PortalDropdown() {
  const options: DropdownMenuItem[] = [
    { label: "Option A", value: "a" },
    { label: "Option B", value: "b" },
  ];

  return (
    <div style={{ position: "relative", zIndex: 1 }}>
      <p>Content above the dropdown</p>
      <DropdownMenu
        label="Dropdown in Portal"
        options={options}
        onSelect={(value) => console.log("Selected:", value)}
        portal={true} // Render in a portal
        appendTo={document.getElementById("modal-root")} // Example: append to a specific element
      />
      <p>Content below the dropdown</p>
    </div>
  );
}

export default PortalDropdown;
```

GRAVITY_TRANSLATION_BLOCK_83_END
### API Reference

For a complete list of all available props and their types, please refer to the [Props](#props) section above.

GRAVITY_TRANSLATION_BLOCK_84_END
### Related Components

*   [Select](link-to-select-component)
*   [Combobox](link-to-combobox-component)

GRAVITY_TRANSLATION_BLOCK_85_END

| 이름         | 설명                                                                                                                            |                      타입                      | 기본값 |
| :----------- | :------------------------------------------------------------------------------------------------------------------------------ | :--------------------------------------------: | :-----: |
| `text`       | 메뉴 항목 내용.                                                                                                               |               `React.ReactNode`                |         |
| `action`     | 메뉴 항목 클릭 핸들러. 상위 드롭다운 메뉴 컴포넌트의 파라미터(`event` 및 `data`)를 받습니다.                                      | `(event: React.MouseEvent, data: any) => void` |         |
| `iconStart`  | 메뉴 항목 내용 앞에 오는 아이콘.                                                                                               |               `React.ReactNode`                |         |
| `iconEnd`    | 메뉴 항목 내용 뒤에 오는 아이콘. 항목에 하위 메뉴가 있는 경우 무시됩니다.                                                       |               `React.ReactNode`                |         |
| `hidden`     | 항목이 숨겨져 있는지 여부를 결정합니다.                                                                                         |                   `boolean`                    |         |
| `disabled`   | 항목이 비활성화되어 있는지 여부를 결정합니다.                                                                                   |                   `boolean`                    |         |
| `href`       | 이 속성을 가진 메뉴 항목은 지정된 위치로 연결되는 링크가 됩니다.                                                               |                    `string`                    |         |
| `target`     | `<a>` 태그의 `target` 속성과 동일합니다.                                                                                        |                    `string`                    |         |
| `rel`        | `<a>` 태그의 `rel` 속성과 동일합니다.                                                                                           |                    `string`                    |         |
| `extraProps` | 추가 메뉴 항목 속성.                                                                                                            |                    `object`                    |         |
| `title`      | 툴팁 텍스트.                                                                                                                    |                    `string`                    |         |
| `className`  | `class` HTML 속성 값.                                                                                                           |                    `string`                    |         |
| `items`      | 하위 메뉴 항목.                                                                                                                 |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |         |
| `popupProps` | 하위 메뉴 팝업 속성.                                                                                                            |                    `string`                    |         |
| `path`       | 루트에서 현재 항목까지의 인덱스 경로.                                                                                           |                   `number[]`                   |         |
| `closeMenu`  | 사용자 정의 `closeMenu` 콜백. 메인 메뉴를 닫는 대신 호출하여 메인 메뉴 이전의 하위 메뉴를 닫는 데 사용할 수 있습니다.             |                  `() => void`                  |         |

### SwitcherProps

| 이름        | 설명                                                     |     타입     |
| :---------- | :------------------------------------------------------- | :----------: |
| `onClick`   | 스위처를 클릭했을 때 호출됩니다.                         | `() => void` |
| `onKeyDown` | 스위처에 포커스가 있고 액션 키가 눌렸을 때 호출됩니다. | `() => void` |