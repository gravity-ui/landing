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
| `icon`                     | 默认 `switcher` 的图标。                                                                           |                 `React.ReactNode`                  | 省略号图标 |
| `size`                     | 应用于默认 `switcher` 和菜单。                                                                     |            `'s' \| 'm' \| 'l' \| 'xl'`             |     `'m'`     |
| `disabled`                 | 将此属性设置为 `true` 会禁用 `switcher` 按钮并阻止菜单打开。                                                               |                     `boolean`                      |               |
| `renderSwitcher`           | 菜单切换控件的渲染函数。                                                                           |                 `React.ReactNode`                  |               |
| `switcherWrapperClassName` | `switcher` 的父组件的 `className` 属性的值。                                                               |                      `string`                      |               |
| `defaultSwitcherProps`     | 默认的 `switcher` 属性。                                                                           |                   `ButtonProps`                    |               |
| `defaultSwitcherClassName` | 默认 `switcher` 的 `className` 属性的值。                                                               |                      `string`                      |               |
| `menuProps`                | 覆盖默认的下拉菜单弹出属性。                                                                       |                    `MenuProps`                     |               |
| `popupProps`               | 覆盖默认的弹出属性。                                                                               |                    `PopupProps`                    |               |
| `open`                     | 切换下拉菜单的可见性。                                                                             |                     `boolean`                      |               |
| `onOpenToggle`             | 在菜单打开或关闭时调用。                                                                           |                    `() => void`                    |               |
| `onSwitcherClick`          | 单击 `switcher` 时调用。                                                                           |       `React.MouseEventHandler<HTMLElement>`       |               |
| `hideOnScroll`             | 指定滚动父元素时是否隐藏菜单。                                                                       |                     `boolean`                      |    `true`     |
| `children`                 | 菜单弹出窗口内的自定义内容。                                                                         |                 `React.ReactNode`                  |               |

### DropdownMenuItem

此类型描述单个下拉菜单项。
GRAVITY_TRANSLATION_BLOCK_1_END
### DropdownMenu

This component renders a menu of `DropdownMenuItem` components.

It is a wrapper around the [React Aria Dropdown](https://react-spectrum.adobe.com/react-aria/Dropdown.html) component.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu. This should be a list of `DropdownMenuItem` components. |
| `isOpen` | `boolean` | - | Whether the dropdown menu is open. |
| `onClose` | `() => void` | - | Callback fired when the dropdown menu is closed. |
| `trigger` | `React.ReactElement` | - | The element that triggers the dropdown menu. This can be any React element. |
| `align` | `'start' | 'end'` | `'start'` | The alignment of the dropdown menu relative to the trigger. |
| `offset` | `number` | `4` | The offset of the dropdown menu from the trigger. |
| `width` | `'trigger'` | `'trigger'` | The width of the dropdown menu. Can be `'trigger'` to match the width of the trigger, or a number to specify a fixed width in pixels. |
| `className` | `string` | - | Additional CSS class name to apply to the dropdown menu. |
| `style` | `React.CSSProperties` | - | Additional inline styles to apply to the dropdown menu. |

#### Example

```jsx
import { DropdownMenu, DropdownMenuItem } from '@your-ui-library/dropdown';
import { Button } from '@your-ui-library/button';

function MyDropdown() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <DropdownMenu
      trigger={<Button>Open Menu</Button>}
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
    >
      <DropdownMenuItem onSelect={() => console.log('Selected Option 1')}>
        Option 1
      </DropdownMenuItem>
      <DropdownMenuItem onSelect={() => console.log('Selected Option 2')}>
        Option 2
      </DropdownMenuItem>
      <DropdownMenuItem disabled onSelect={() => console.log('Selected Option 3')}>
        Option 3 (Disabled)
      </DropdownMenuItem>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_2_END
### DropdownMenuItem

This type describes individual dropdown menu items.

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | The content of the dropdown menu item. |
| `onSelect` | `() => void` | - | Callback fired when the dropdown menu item is selected. |
| `disabled` | `boolean` | `false` | Whether the dropdown menu item is disabled. |
| `className` | `string` | - | Additional CSS class name to apply to the dropdown menu item. |
| `style` | `React.CSSProperties` | - | Additional inline styles to apply to the dropdown menu item. |

#### Example

See the `DropdownMenu` example above.
GRAVITY_TRANSLATION_BLOCK_3_END
### DropdownMenu

此组件渲染一个 `DropdownMenuItem` 组件的菜单。

它是 [React Aria Dropdown](https://react-spectrum.adobe.com/react-aria/Dropdown.html) 组件的包装器。

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 下拉菜单的内容。这应该是一系列 `DropdownMenuItem` 组件。 |
| `isOpen` | `boolean` | - | 下拉菜单是否打开。 |
| `onClose` | `() => void` | - | 关闭下拉菜单时触发的回调。 |
| `trigger` | `React.ReactElement` | - | 触发下拉菜单的元素。这可以是任何 React 元素。 |
| `align` | `'start' | 'end'` | `'start'` | 下拉菜单相对于触发器的对齐方式。 |
| `offset` | `number` | `4` | 下拉菜单与触发器的偏移量。 |
| `width` | `'trigger'` | `'trigger'` | 下拉菜单的宽度。可以是 `'trigger'` 以匹配触发器的宽度，或者是一个数字以指定以像素为单位的固定宽度。 |
| `className` | `string` | - | 应用于下拉菜单的附加 CSS 类名。 |
| `style` | `React.CSSProperties` | - | 应用于下拉菜单的附加内联样式。 |

#### Example

```jsx
import { DropdownMenu, DropdownMenuItem } from '@your-ui-library/dropdown';
import { Button } from '@your-ui-library/button';

function MyDropdown() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <DropdownMenu
      trigger={<Button>Open Menu</Button>}
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
    >
      <DropdownMenuItem onSelect={() => console.log('Selected Option 1')}>
        Option 1
      </DropdownMenuItem>
      <DropdownMenuItem onSelect={() => console.log('Selected Option 2')}>
        Option 2
      </DropdownMenuItem>
      <DropdownMenuItem disabled onSelect={() => console.log('Selected Option 3')}>
        Option 3 (Disabled)
      </DropdownMenuItem>
    </DropdownMenu>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_4_END
### DropdownMenuItem

此类型描述单个下拉菜单项。

#### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` | - | 下拉菜单项的内容。 |
| `onSelect` | `() => void` | - | 选择下拉菜单项时触发的回调。 |
| `disabled` | `boolean` | `false` | 下拉菜单项是否被禁用。 |
| `className` | `string` | - | 应用于下拉菜单项的附加 CSS 类名。 |
| `style` | `React.CSSProperties` | - | 应用于下拉菜单项的附加内联样式。 |

#### Example

请参阅上面的 `DropdownMenu` 示例。
GRAVITY_TRANSLATION_BLOCK_5_END

| 名称         | 描述                                                                                                                            |                      类型                      | 默认值 |
| :----------- | :------------------------------------------------------------------------------------------------------------------------------ | :--------------------------------------------: | :-----: |
| `text`       | 菜单项内容。                                                                                                                    |               `React.ReactNode`                |         |
| `action`     | 菜单项点击处理程序。它接收来自父下拉菜单组件的参数（`event` 和 `data`）。                                                              | `(event: React.MouseEvent, data: any) => void` |         |
| `iconStart`  | 菜单项内容之前的图标。                                                                                                          |               `React.ReactNode`                |         |
| `iconEnd`    | 菜单项内容之后的图标。如果该项有子菜单，则忽略此项。                                                                                |               `React.ReactNode`                |         |
| `hidden`     | 确定菜单项是否隐藏。                                                                                                            |                   `boolean`                    |         |
| `disabled`   | 确定菜单项是否禁用。                                                                                                            |                   `boolean`                    |         |
| `href`       | 具有此属性的菜单项将成为指向指定位置的链接。                                                                                        |                    `string`                    |         |
| `target`     | 与 `<a>` 标签的 `target` 属性相同。                                                                                             |                    `string`                    |         |
| `rel`        | 与 `<a>` 标签的 `rel` 属性相同。                                                                                                |                    `string`                    |         |
| `extraProps` | 其他菜单项属性。                                                                                                                |                    `object`                    |         |
| `title`      | 工具提示文本。                                                                                                                  |                    `string`                    |         |
| `className`  | `class` HTML 属性值。                                                                                                           |                    `string`                    |         |
| `items`      | 子菜单项。                                                                                                                      |  `(DropdownMenuItem \| DropdownMenuItem[])[]`  |         |
| `popupProps` | 子菜单弹出属性。                                                                                                                |                    `string`                    |         |
| `path`       | 从根目录到当前项的索引路径。                                                                                                    |                   `number[]`                   |         |
| `closeMenu`  | 自定义 `closeMenu` 回调。可以调用它来代替关闭主菜单，并用于在主菜单之前关闭子菜单。                                                              |                  `() => void`                  |         |

### SwitcherProps

| 名称        | 描述                                                     |     类型     |
| :---------- | :------------------------------------------------------- | :----------: |
| `onClick`   | 切换器被点击时调用。                                     | `() => void` |
| `onKeyDown` | 切换器获得焦点并按下操作键时调用。                       | `() => void` |