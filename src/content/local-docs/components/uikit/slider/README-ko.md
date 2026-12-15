슬라이더는 지정된 데이터 세트에서 단일 값 또는 값 범위를 선택할 수 있는 사용자 정의 가능하고 반응형 React 컴포넌트입니다.

```tsx
import {Slider} from '@gravity-ui/uikit';
```

## 슬라이더 변형

### 단일 슬라이더

단일 값을 선택하기 위한 핸들이 하나 있는 슬라이더입니다. 기본적으로 사용됩니다.

GRAVITY_TRANSLATION_BLOCK_1_END

GRAVITY_TRANSLATION_BLOCK_2_END

### 범위 슬라이더

범위를 선택하기 위한 핸들이 두 개 있는 슬라이더입니다. 사용하려면 배열에 대해 `defaultValue`(제어되지 않는 슬라이더의 경우) 또는 `value`(제어되는 슬라이더의 경우)를 설정합니다.

GRAVITY_TRANSLATION_BLOCK_3_END

GRAVITY_TRANSLATION_BLOCK_4_END

## 상태

### 비활성화됨

이것은 사용자가 이 컴포넌트와 상호 작용하는 것을 허용하지 않으려는 `Slider`의 상태입니다.

GRAVITY_TRANSLATION_BLOCK_5_END

GRAVITY_TRANSLATION_BLOCK_6_END

### 오류

이 `Slider` 상태는 잘못된 사용자 입력에 대한 것입니다. `Slider` 모양을 변경하려면 `validationState` 속성을 `"invalid"` 값으로 사용합니다. 선택적으로 `errorMessage` 속성을 통해 오류 메시지를 제공할 수 있습니다. 이 메시지 텍스트는 슬라이더 아래에 렌더링됩니다.

GRAVITY_TRANSLATION_BLOCK_7_END

GRAVITY_TRANSLATION_BLOCK_8_END

## 크기

`size` 속성을 사용하여 `Slider` 크기를 관리합니다. 기본 크기는 `m`입니다.

GRAVITY_TRANSLATION_BLOCK_9_END

GRAVITY_TRANSLATION_BLOCK_10_END

## 값

### 최소 및 최대 값

`min` 및 `max` 속성은 `Slider`가 처리할 수 있는 범위의 한계를 정의합니다. 이러한 속성은 선택 가능한 값의 경계를 설정하는 데 필수적입니다.

GRAVITY_TRANSLATION_BLOCK_11_END

GRAVITY_TRANSLATION_BLOCK_12_END

### 단계

`step` 속성은 최소 및 최대 값 범위 내의 증분을 결정합니다. 즉, 슬라이더를 한 번 이동할 때 값이 얼마나 변경되는지를 나타냅니다.

GRAVITY_TRANSLATION_BLOCK_13_END

GRAVITY_TRANSLATION_BLOCK_14_END

### 마커

`marks` 속성은 `Slider` 컴포넌트에서 최소 및 최대 값 사이의 다양한 지점을 나타내는 데 도움이 되는 시각적 마커를 지정하는 데 사용됩니다. 이 속성은 특히 특정 간격을 나타낼 때 슬라이더의 사용성과 시각적 인터페이스를 향상시킵니다. 기본적으로 2개(`min` 및 `max` 값)입니다. 2가지 다른 방식으로 사용할 수 있습니다.

- 슬라이더를 따라 시각적 마커의 양

GRAVITY_TRANSLATION_BLOCK_15_END

GRAVITY_TRANSLATION_BLOCK_16_END

- 슬라이더를 따라 마커 값의 배열

GRAVITY_TRANSLATION_BLOCK_17_END

GRAVITY_TRANSLATION_BLOCK_18_END

`marks` 속성의 `0` 또는 빈 배열 `[]` 값은 `Slider`에서 모든 마커를 숨깁니다.

GRAVITY_TRANSLATION_BLOCK_19_END

GRAVITY_TRANSLATION_BLOCK_20_END

> 마커 값은 `step` 값 조건과 일치하지 않더라도 선택할 수 있습니다.

`marksFormat` 속성을 사용하여 마커 값의 표시 형식을 변경할 수 있습니다.

#### 사용 가능한 값 정의

`step` 속성을 `null`로 설정하여 연속 범위와 달리 슬라이더가 처리할 수 있는 특정 값 집합을 정의할 수 있습니다. 이는 특정 이산 값만 선택이 유효한 경우 특히 유용합니다. 이 경우 `min`, `max` 및 `marks` 속성을 사용하여 사용자가 `Slider`를 사용하여 선택할 수 있는 정확한 값을 나타내는 숫자 배열을 지정할 수 있습니다.

GRAVITY_TRANSLATION_BLOCK_21_END

GRAVITY_TRANSLATION_BLOCK_22_END

## 시작점

`startPoint` 속성을 사용하면 트랙의 시작점을 설정할 수 있습니다. 기본적으로 최소 `Slider` 값을 사용합니다. `Slider`를 범위 값과 함께 사용하거나 `inverted` 속성을 설정하면 무시됩니다.

GRAVITY_TRANSLATION_BLOCK_23_END

GRAVITY_TRANSLATION_BLOCK_24_END

## 반전됨

`inverted` 속성을 사용하면 `Slider` 트랙의 반전된 보기를 설정할 수 있습니다.
기본값(`false`)에서는 `Slider`가 `min`에서 핸들까지의 간격을 표시합니다.
`true`이면 핸들에서 `max`까지의 간격을 나타냅니다.
단일 `Slider`에만 해당됩니다. `startPoint` 속성은 무시됩니다.

GRAVITY_TRANSLATION_BLOCK_25_END

GRAVITY_TRANSLATION_BLOCK_26_END

## 툴팁

`tooltipDisplay` 속성은 사용자가 슬라이더와 상호 작용할 때 현재 값을 표시하는 툴팁의 표시 동작을 제어하기 위해 `Slider` 컴포넌트에서 사용됩니다. `auto` 값은 `Slider`의 핸들에 커서가 호버되거나 포커스될 때만 툴팁을 표시합니다.

GRAVITY_TRANSLATION_BLOCK_27_END

GRAVITY_TRANSLATION_BLOCK_28_END

`tooltipFormat` 속성을 사용하여 툴팁 값의 표시 형식을 변경할 수 있습니다. `tooltipformat`을 지정하지 않으면 `marksFormat`을 사용하여 툴팁의 값을 표시합니다.

## 속성

| 이름                               | 설명                                                                                                                                                                                          |                         타입                         | 기본값 |
| :--------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------: | :-----: |
| apiRef                             | 포커스 및 블러를 위한 Slider 컴포넌트 prop에 대한 Ref                                                                                                                                        |                `RefObject<SliderRef>`                |         |
| autoFocus                          | 컨트롤의 `autofocus` 속성                                                                                                                                                                  |                      `boolean`                       |         |
| className                          | 컨트롤의 래퍼 클래스 이름                                                                                                                                                                  |                       `string`                       |         |
| [defaultValue](#slider-variations) | 컨트롤의 기본값. 컴포넌트가 제어되지 않을 때 사용됩니다. 기본적으로 최소 `Slider` 값을 사용합니다.                                                                                                  |             `number` `[number, number]`              |         |
| [disabled](#disabled)              | 사용자가 컨트롤과 상호 작용할 수 없음을 나타냅니다.                                                                                                                                             |                      `boolean`                       | `false` |
| [errorMessage](#error)             | 표시할 오류 텍스트                                                                                                                                                                         |                       `string`                       |         |
| [marks](#marks)                    | 슬라이더 아래의 텍스트 마크. 슬라이더의 마크 개수로 설정하거나 마크가 있어야 하는 값의 배열로 설정할 수 있습니다. `0` 또는 빈 배열 값은 모든 마크를 숨깁니다.                                                              |                 `number` `number[]`                  |   `2`   |
| [marksFormat](#marks)              | 마크의 표시 값에 대한 포맷터                                                                                                                                                                 |             `(value: number) => string`              |         |
| [max](#minimum-and-maximum-value)  | 컴포넌트의 최대값                                                                                                                                                                          |                       `number`                       |  `100`  |
| [min](#minimum-and-maximum-value)  | 컴포넌트의 최소값                                                                                                                                                                          |                       `number`                       |   `0`   |
| onBlur                             | 컨트롤이 포커스를 잃었을 때 발생합니다. 포커스 이벤트를 콜백의 인수로 제공합니다.                                                                                                                   | `((e: FocusEvent<HTMLDivElement, Element>) => void)` |         |
| onUpdate                           | 사용자가 슬라이더의 값을 변경했을 때 발생합니다. 변경 이벤트를 콜백의 인수로 제공합니다.                                                                                                               |   `((value: number \| [number, number]) => void)`    |         |
| onUpdateComplete                   | ontouchend 또는 onmouseup이 트리거될 때 발생합니다. 변경 이벤트를 콜백의 인수로 제공합니다.                                                                                                         |   `((value: number \| [number, number]) => void)`    |         |
| onFocus                            | 컨트롤이 포커스를 얻었을 때 발생합니다. 포커스 이벤트를 콜백의 인수로 제공합니다.                                                                                                                   | `((e: FocusEvent<HTMLDivElement, Element>) => void)` |         |
| [size](#size)                      | 컨트롤의 크기                                                                                                                                                                            |               `"s"` `"m"` `"l"` `"xl"`               |  `"m"`  |
| [step](#step)                      | 슬라이더가 이동하는 각 단계마다 더하거나 빼는 값입니다. `marks`를 단계로 만들려면 `null`로 설정할 수 있습니다.                                                                                              |                   `number` `null`                    |   `1`   |
| [startPoint](#start-point)         | 트랙의 시작점입니다. 범위 슬라이더 및 반전된 슬라이더의 경우 무시됩니다.                                                                                                                               |                       `number`                       |         |
| [inverted](#inverted)              | 반전된 트랙이 있는 슬라이더 (핸들에서 `max`까지).                                                                                                                                                 |                      `boolean`                       |         |
| tabIndex                           | 컨트롤의 `tabIndex` 속성                                                                                                                                                                 |             `number` `[number, number]`              |         |
| [tooltipDisplay](#tooltip)         | 툴팁의 표시 동작                                                                                                                                                                         |                  `off` `on` `auto`                   |  `off`  |
| [tooltipFormat](#tooltip)          | 툴팁의 표시 값에 대한 포맷터입니다. 설정되지 않은 경우 `marksFormat`을 사용합니다.                                                                                                                   |             `(value: number) => string`              |         |
| [validationState](#error)          | 유효성 검사 상태                                                                                                                                                                         |                     `"invalid"`                      |         |
| [value](#slider-variations)        | 컨트롤의 값                                                                                                                                                                              |             `number` `[number, number]`              |         |