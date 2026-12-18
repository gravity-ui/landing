下拉菜单组件提供项目分组、子菜单和可自定义的切换器。下拉菜单项通过 `items` 属性进行配置。默认情况下，菜单切换器是一个带有省略号图标（**⋯**）的按钮，可以通过 `renderSwitcher` 属性进行覆盖。

```tsx
import {DropdownMenu} from '@gravity-ui/uikit/legacy';
```

GRAVITY_TRANSLATION_BLOCK_1_END

GRAVITY_TRANSLATION_BLOCK_2_END

## 分组项目

`DropdownMenu` 项目可以通过在 `items` 数组中嵌套菜单项数组来分组，并在视觉上与其他菜单项区分开。

GRAVITY_TRANSLATION_BLOCK_3_END

GRAVITY_TRANSLATION_BLOCK_4_END

## 子菜单

单个菜单项上的 `items` 属性会为该项添加嵌套的子项。

带有子菜单的菜单项会获得以下附加类名，以便进行额外的样式设置：

- `.g-dropdown-menu-legacy__menu-item_with-submenu`: 用于包含多个嵌套项的项。
- `.g-dropdown-menu-legacy__menu-item_active-parent`: 用于其子菜单当前打开的项。

GRAVITY_TRANSLATION_BLOCK_5_END

GRAVITY_TRANSLATION_BLOCK_6_END

## 自定义菜单切换器

要配置菜单切换器，请使用 `renderSwitcher` 属性。它可以是任何返回 React 组件的函数（在 TypeScript 中，是 `(props: SwitcherProps) => React.ReactNode`，请参阅下面的 [`SwitcherProps`](#switcherprops)）。默认情况下，菜单切换器是一个带有省略号图标（**⋯**）的按钮。

GRAVITY_TRANSLATION_BLOCK_7_END

GRAVITY_TRANSLATION_BLOCK_8_END

上面的示例为了演示自定义菜单切换器的概念而过于简化。在实际应用中，通常建议可点击的菜单切换器应是一个可以通过键盘和其他辅助技术（如按钮）访问的组件。

## 自定义图标

您可以使用 `iconStart` 或 `iconEnd` 属性为 `DropdownMenu` 项添加自定义图标。默认情况下，`DropdownMenu` 项不带图标。

您可以使用 `DropdownMenu` 的 `renderSwitcher` 属性更改菜单切换器的图标。默认情况下，菜单切换器是一个带有省略号图标（**⋯**）的按钮。

GRAVITY_TRANSLATION_BLOCK_9_END

GRAVITY_TRANSLATION_BLOCK_10_END

## 属性

| 名称                       | 描述                                                                                             |                        类型                        |    默认值    |
| :------------------------- | :----------------------------------------------------------------------------------------------- | :------------------------------------------------: | :-----------: |
| `items`                    | 项目数组。嵌套的项目数组代表视觉上分隔的组。                                                               | `(DropdownMenuItem \| DropdownMenuItem[])[] \| []` |               |
| `data`                     | 提供给从菜单调用的操作的载荷。（这对于上下文菜单可能很有用。）                                                               |                       `any`                        |               |
| `icon`                     | 默认 `switcher` 的图标。                                                                               |                 `React.ReactNode`                  | 省略号图标 |
| `size`                     | 应用于默认 `switcher` 和菜单。                                                                         |            `'s' \| 'm' \| 'l' \| 'xl'`             |     `'m'`     |
| `disabled`                 | 将此属性设置为 `true` 会禁用 `switcher` 按钮并阻止菜单打开。                                                               |                     `boolean`                      |               |
| `renderSwitcher`           | 菜单切换控件的渲染函数。                                                                               |                 `React.ReactNode`                  |               |
| `switcherWrapperClassName` | `switcher` 的父组件的 `className` 属性的值。                                                               |                      `string`                      |               |
| `defaultSwitcherProps`     | 默认的 `switcher` 属性。                                                                               |                   `ButtonProps`                    |               |
| `defaultSwitcherClassName` | 默认 `switcher` 的 `className` 属性的值。                                                                  |                      `string`                      |               |
| `menuProps`                | 覆盖默认的下拉菜单弹出属性。                                                                           |                    `MenuProps`                     |               |
| `popupProps`               | 覆盖默认的弹出属性。                                                                               |                    `PopupProps`                    |               |
| `open`                     | 切换下拉菜单的可见性。                                                                               |                     `boolean`                      |               |
| `onOpenToggle`             | 在菜单打开或关闭时调用。                                                                               |                    `() => void`                    |               |
| `onSwitcherClick`          | 单击 `switcher` 时调用。                                                                               |       `React.MouseEventHandler<HTMLElement>`       |               |
| `hideOnScroll`             | 指定滚动父元素时是否隐藏菜单。                                                                           |                     `boolean`                      |    `true`     |
| `children`                 | 菜单弹出窗口内的自定义内容。                                                                             |                 `React.ReactNode`                  |               |

### DropdownMenuItem

此类型描述单个下拉菜单项。
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This component renders a menu of `DropdownMenuItem` components.

It is a wrapper around the [React Bootstrap Dropdown](https://react-bootstrap.github.io/components/dropdowns/) component.

#### Props

| Prop Name | Type | Description | Default |
|---|---|---|---|
| `alignRight` | `boolean` | Aligns the dropdown menu to the right. | `false` |
| `children` | `React.ReactNode` | The content of the dropdown menu. Should be `DropdownMenuItem` components. | `null` |
| `className` | `string` | Additional CSS classes to apply to the dropdown menu. | `null` |
| `id` | `string` | The ID of the dropdown menu. | `null` |
| `onClose` | `() => void` | Callback function to be called when the dropdown menu is closed. | `null` |
| `onOpen` | `() => void` | Callback function to be called when the dropdown menu is opened. | `null` |
| `open` | `boolean` | Controls whether the dropdown menu is open or closed. | `false` |
| `rootCloseEvent` | `'click' | 'mousedown'` | The event that will trigger the closing of the dropdown. | `'click'` |
| `style` | `React.CSSProperties` | Inline styles to apply to the dropdown menu. | `null` |
| `toggleAs` | `React.ElementType` | A custom element to use as the dropdown toggle. | `Button` |
| `variant` | `'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark' | 'link'` | The visual variant of the dropdown toggle button. | `'secondary'` |

GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenu.Item

This component renders an individual item within a `DropdownMenu`.

It is a wrapper around the [React Bootstrap Dropdown.Item](https://react-bootstrap.github.io/components/dropdowns/#dropdown-items) component.

#### Props

| Prop Name | Type | Description | Default |
|---|---|---|---|
| `active` | `boolean` | Whether the item is active. | `false` |
| `activeLabel` | `string` | A label to display when the item is active. | `null` |
| `as` | `React.ElementType` | You can use a custom element for this component. | `Anchor` |
| `bsPrefix` | `string` | Override the Bootstrap prefix. | `dropdown-item` |
| `className` | `string` | Additional CSS classes to apply to the item. | `null` |
| `disabled` | `boolean` | Whether the item is disabled. | `false` |
| `eventKey` | `string | number` | A key to associate with this item, used for event handling. | `null` |
| `href` | `string` | The URL to navigate to when the item is clicked. | `null` |
| `id` | `string` | The ID of the item. | `null` |
| `legacyBehavior` | `boolean` | Use the legacy behavior for event handling. | `false` |
| `onClick` | `(event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => void` | Callback function to be called when the item is clicked. | `null` |
| `role` | `string` | The ARIA role of the item. | `menuitem` |
| `target` | `'_blank' | '_self' | '_parent' | '_top'` | The target attribute for the link. | `null` |
| `title` | `string` | The title attribute for the link. | `null` |

GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu.Divider

This component renders a divider within a `DropdownMenu`.

It is a wrapper around the [React Bootstrap Dropdown.Divider](https://react-bootstrap.github.io/components/dropdowns/#dropdown-dividers) component.

#### Props

| Prop Name | Type | Description | Default |
|---|---|---|---|
| `bsPrefix` | `string` | Override the Bootstrap prefix. | `dropdown-divider` |
| `className` | `string` | Additional CSS classes to apply to the divider. | `null` |
| `style` | `React.CSSProperties` | Inline styles to apply to the divider. | `null` |

GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenu.Header

This component renders a header within a `DropdownMenu`.

It is a wrapper around the [React Bootstrap Dropdown.Header](https://react-bootstrap.github.io/components/dropdowns/#dropdown-headers) component.

#### Props

| Prop Name | Type | Description | Default |
|---|---|---|---|
| `bsPrefix` | `string` | Override the Bootstrap prefix. | `dropdown-header` |
| `className` | `string` | Additional CSS classes to apply to the header. | `null` |
| `id` | `string` | The ID of the header. | `null` |
| `role` | `string` | The ARIA role of the header. | `heading` |
| `tag` | `React.ElementType` | The HTML tag to use for the header. | `div` |

GRAVITY_TRANSLATION_BLOCK_5_END
### DropdownMenu.Text

This component renders text within a `DropdownMenu`.

It is a wrapper around the [React Bootstrap Dropdown.Text](https://react-bootstrap.github.io/components/dropdowns/#dropdown-text) component.

#### Props

| Prop Name | Type | Description | Default |
|---|---|---|---|
| `bsPrefix` | `string` | Override the Bootstrap prefix. | `dropdown-text` |
| `className` | `string` | Additional CSS classes to apply to the text. | `null` |
| `muted` | `boolean` | Whether the text should be muted. | `false` |
| `tag` | `React.ElementType` | The HTML tag to use for the text. | `span` |

GRAVITY_TRANSLATION_BLOCK_6_END
### Example Usage

```jsx
import { Dropdown, DropdownButton } from 'react-bootstrap';

function MyDropdown() {
  return (
    <DropdownButton id="dropdown-basic-button" title="Dropdown button">
      <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
      <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
      <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
    </DropdownButton>
  );
}

export default MyDropdown;
```

```jsx
import { Dropdown, DropdownMenu, DropdownMenuItem, DropdownMenuDivider, DropdownMenuHeader, DropdownMenuText } from 'react-bootstrap';

function MyComplexDropdown() {
  return (
    <Dropdown>
      <Dropdown.Toggle id="dropdown-basic">
        Dropdown button
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.MenuHeader>Dropdown header</Dropdown.MenuHeader>
        <DropdownMenuItem eventKey="1">Action</DropdownMenuItem>
        <DropdownMenuItem eventKey="2">Another action</DropdownMenuItem>
        <DropdownMenuItem eventKey="3">Something else</DropdownMenuItem>
        <DropdownMenuDivider />
        <DropdownMenuItem eventKey="4" disabled>
          Disabled action
        </DropdownMenuItem>
        <DropdownMenuItem eventKey="5" active>
          Active action
        </DropdownMenuItem>
        <DropdownMenuText>This is some text in the dropdown.</DropdownMenuText>
      </Dropdown.Menu>
    </Dropdown>
  );
}

export default MyComplexDropdown;
```

GRAVITY_TRANSLATION_BLOCK_7_END

| 名称         | 描述                                                                                                                             |                      类型                      | 默认值 |
| :----------- | :------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: | :-----: |
| `text`       | 菜单项内容。                                                                                                                     |               `React.ReactNode`                |         |
| `action`     | 菜单项点击处理程序。它接收来自父下拉菜单组件的参数（`event` 和 `data`）。                                                        | `(event: React.MouseEvent, data: any) => void` |         |
| `iconStart`  | 菜单项内容之前的图标。                                                                                                           |               `React.ReactNode`                |         |
| `iconEnd`    | 菜单项内容之后的图标。如果该项有子菜单，则忽略。                                                                                 |               `React.ReactNode`                |         |
| `hidden`     | 确定菜单项是否隐藏。                                                                                                             |                   `boolean`                    |         |
| `disabled`   | 确定菜单项是否禁用。                                                                                                             |                   `boolean`                    |         |
| `href`       | 具有此属性的菜单项将成为指向指定位置的链接。                                                                                     |                    `string`                    |         |
| `target`     | 与 `<a>` 标签的 `target` 属性相同。                                                                                              |                    `string`                    |         |
| `rel`        | 与 `<a>` 标签的 `rel` 属性相同。                                                                                                 |                    `string`                    |         |
| `extraProps` | 其他菜单项属性。                                                                                                                 |                    `object`                    |         |
| `title`      | 工具提示文本。                                                                                                                   |                    `string`                    |         |
| `className`  | `class` HTML 属性值。                                                                                                            |                    `string`                    |         |
| `items`      | 子菜单项。                                                                                                                       |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |         |
| `popupProps` | 子菜单弹出属性。                                                                                                                 |                    `string`                    |         |
| `path`       | 从根目录到当前项的索引路径。                                                                                                     |                   `number[]`                   |         |
| `closeMenu`  | 自定义 `closeMenu` 回调。可以调用它来代替关闭主菜单，并用于在主菜单之前关闭子菜单。                                               |                  `() => void`                  |         |

### SwitcherProps

| 名称        | 描述                                                     |     类型     |
| :---------- | :------------------------------------------------------- | :----------: |
| `onClick`   | 当切换器被点击时调用。                                     | `() => void` |
| `onKeyDown` | 当切换器获得焦点并按下操作键时调用。                       | `() => void` |
GRAVITY_TRANSLATION_BLOCK_1_END