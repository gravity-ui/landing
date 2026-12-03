`NumberInput`은 숫자 값을 입력하기 위한 텍스트 필드로, 선택적으로 스텝 컨트롤, 최소/최대 범위 및 값 형식을 지정할 수 있습니다.

```tsx
import {NumberInput} from '@gravity-ui/uikit';
```

## 모양

`NumberInput`의 모양은 `view` 및 `pin` 속성으로 제어됩니다.

### View

`normal` - `NumberInput`의 기본 모양입니다 (기본값).

GRAVITY_TRANSLATION_BLOCK_1_END

`clear` - `NumberInput`의 사용자 정의 래퍼와 함께 사용할 수 있습니다.

GRAVITY_TRANSLATION_BLOCK_2_END

GRAVITY_TRANSLATION_BLOCK_3_END

### Pin

`NumberInput` 테두리의 오른쪽 및 왼쪽 가장자리 모양을 제어할 수 있습니다.

GRAVITY_TRANSLATION_BLOCK_4_END

GRAVITY_TRANSLATION_BLOCK_5_END

## 상태

### Disabled

사용자가 컴포넌트와 상호 작용할 수 없도록 하려는 `NumberInput`의 상태입니다.

GRAVITY_TRANSLATION_BLOCK_6_END

GRAVITY_TRANSLATION_BLOCK_7_END

### Error

사용자 입력이 올바르지 않음을 나타내려는 `NumberInput`의 상태입니다. `NumberInput` 모양을 변경하려면 `validationState` 속성을 `"invalid"` 값으로 사용하십시오. 선택적으로 `errorMessage` 속성을 통해 메시지 텍스트를 추가할 수 있습니다. 기본적으로 메시지 텍스트는 컴포넌트 외부에서 렌더링됩니다.
이 동작은 `errorPlacement` 속성으로 변경할 수 있습니다.

GRAVITY_TRANSLATION_BLOCK_8_END

GRAVITY_TRANSLATION_BLOCK_9_END

## 크기

`s` – 표준 컨트롤이 너무 클 때 사용됩니다 (테이블, 작은 카드).

`m` – 기본 크기이며 대부분의 컴포넌트에서 사용됩니다.

`l` – 페이지 헤더, 모달 창 또는 팝업에서 수행되는 기본 컨트롤입니다.

`xl` – 프로모션 및 랜딩 페이지에서 사용됩니다.

GRAVITY_TRANSLATION_BLOCK_10_END

GRAVITY_TRANSLATION_BLOCK_11_END

## 레이블

컨트롤 왼쪽에 레이블을 설정할 수 있습니다.

- 레이블은 `startContent` 속성을 통해 추가된 요소의 오른쪽에 위치합니다.
- 레이블은 전체 `NumberInput` 공간의 절반 이상을 차지할 수 없습니다.

GRAVITY_TRANSLATION_BLOCK_12_END

GRAVITY_TRANSLATION_BLOCK_13_END

## 추가 콘텐츠

### Start content

컨트롤 왼쪽에 콘텐츠를 추가할 수 있습니다. `label` 속성을 통해 추가된 레이블의 왼쪽에 위치합니다.

GRAVITY_TRANSLATION_BLOCK_14_END

GRAVITY_TRANSLATION_BLOCK_15_END

### End content

컨트롤 오른쪽에 콘텐츠를 추가할 수 있습니다. `hasClear` 속성을 통해 추가된 지우기 버튼과 내부에 배치된 오류 아이콘의 오른쪽에 위치합니다.

GRAVITY_TRANSLATION_BLOCK_16_END

GRAVITY_TRANSLATION_BLOCK_17_END

### Controls

컴포넌트의 가장 오른쪽에 있는 증가/감소 화살표 컨트롤의 가시성은 `hiddenControls` 속성으로 관리할 수 있습니다.

GRAVITY_TRANSLATION_BLOCK_18_END

GRAVITY_TRANSLATION_BLOCK_19_END

## 동작

### Min/max values

입력할 수 있는 최소 및 최대 값을 설정할 수 있습니다. 정의된 범위를 벗어나는 값은 blur 시 가장 가까운 허용 가능한 값으로 클램핑됩니다.

GRAVITY_TRANSLATION_BLOCK_20_END

GRAVITY_TRANSLATION_BLOCK_21_END

### Step

컴포넌트 컨트롤의 화살표 버튼이나 키보드를 사용하여 입력 값의 증가 또는 감소량을 설정할 수 있습니다.

또한 허용 가능한 값에 대한 제한을 추가하고 다음 규칙에 따라 blur 시 입력된 숫자를 허용 가능한 값으로 클램핑하는 기능을 활성화합니다.

- step 및 min 값이 정수로 정의된 경우, 허용 가능한 값은 `min + (step * n)`으로 정의되며, 여기서 `n`은 정수입니다.
- step이 정수이고 min 값이 정의되지 않은 경우, 허용 가능한 값은 step으로 나누어지는 값으로 정의됩니다.
- step 또는 min 값이 소수인 경우, 클램핑은 적용되지 않습니다.

GRAVITY_TRANSLATION_BLOCK_22_END

GRAVITY_TRANSLATION_BLOCK_23_END

### Step multiplier

`shiftMultiplier` 속성을 정의하여 키보드의 Shift 키를 눌렀을 때 step 값에 곱해지는 값을 설정할 수 있습니다.

GRAVITY_TRANSLATION_BLOCK_24_END

GRAVITY_TRANSLATION_BLOCK_25_END

### Decimal values restriction

`allowDecimal` 속성을 통해 정수만 입력하거나 소수 값도 입력할 수 있는 기능을 전환할 수 있습니다.
`allowDecimal={false}` 속성을 사용하면 입력된 점은 무시되고 붙여넣은 소수 값은 내림 처리됩니다.

GRAVITY_TRANSLATION_BLOCK_26_END

GRAVITY_TRANSLATION_BLOCK_27_END

## Properties

| 이름            | 설명                                                                                                             |                     타입                      |      기본값       |
| :-------------- | :---------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------: | :----------------: |
| allowDecimal    | 소수점 숫자 입력을 활성화합니다.                                                                                                               |                   `boolean`                   |      `false`       |
| autoComplete    | 컨트롤의 `autocomplete` 속성                                                                                                                 |              `boolean` `string`               |                    |
| autoFocus       | 컨트롤의 `autofocus` 속성                                                                                                                    |                   `boolean`                   |                    |
| className       | 컨트롤의 래퍼 클래스 이름                                                                                                                      |                   `string`                    |                    |
| controlProps    | 컨트롤의 html 속성                                                                                                                          | `React.InputHTMLAttributes<HTMLInputElement>` |                    |
| controlRef      | 컨트롤에 제공된 React ref                                                                                                                      |         `React.Ref<HTMLInputElement>`         |                    |
| defaultValue    | 컨트롤의 기본값. 컴포넌트가 제어되지 않을 때 사용됩니다.                                                                                                         |             `number` `undefined`              |                    |
| disabled        | 사용자가 컨트롤과 상호작용할 수 없음을 나타냅니다.                                                                                                           |                   `boolean`                   |      `false`       |
| endContent      | 입력 노드, 지우기 버튼 및 오류 아이콘 내부에 렌더링되는 사용자 노드                                                                                              |               `React.ReactNode`               |                    |
| errorMessage    | 오류 텍스트                                                                                                                                  |                   `string`                    |                    |
| errorPlacement  | 오류 배치                                                                                                                                    |              `outside` `inside`               |     `outside`      |
| hasClear        | 컨트롤 값을 지우는 아이콘을 표시합니다.                                                                                                                      |                   `boolean`                   |      `false`       |
| hiddenControls  | 컨트롤 끝의 증가/감소 버튼을 숨깁니다.                                                                                                                     |                   `boolean`                   |                    |
| id              | 컨트롤의 `id` 속성                                                                                                                            |                   `string`                    |                    |
| label           | 입력 노드 왼쪽에 렌더링되는 도움말 텍스트                                                                                                                    |                   `string`                    |                    |
| max             | 허용되는 최대값. 입력된 값을 허용 범위로 제한하는 데 사용됩니다.                                                                                                         |                   `number`                    | `MAX_SAFE_INTEGER` |
| min             | 허용되는 최소값. 입력된 값을 허용 범위로 제한하는 데 사용됩니다.                                                                                                         |                   `number`                    | `MIN_SAFE_INTEGER` |
| name            | 컨트롤의 `name` 속성. 지정되지 않은 경우, 지정되지 않으면 자동으로 생성됩니다.                                                                                                    |                   `string`                    |                    |
| note            | 오류 컨테이너와 공간을 공유하는 컨트롤의 오른쪽 하단 모서리 아래에 표시되는 선택적 요소                                                                                             |               `React.ReactNode`               |                    |
| onBlur          | 컨트롤이 포커스를 잃었을 때 발생합니다. 콜백 인수로 포커스 이벤트를 제공합니다.                                                                                                   |                  `function`                   |                    |
| onChange        | 사용자가 입력 값을 변경했을 때 발생합니다. 콜백 인수로 변경 이벤트를 제공합니다.                                                                                                   |                  `function`                   |                    |
| onFocus         | 컨트롤이 포커스를 얻었을 때 발생합니다. 콜백 인수로 포커스 이벤트를 제공합니다.                                                                                                   |                  `function`                   |                    |
| onKeyDown       | 키가 눌렸을 때 발생합니다. 콜백 인수로 키보드 이벤트를 제공합니다.                                                                                                     |                  `function`                   |                    |
| onKeyUp         | 키가 릴리스되었을 때 발생합니다. 콜백 인수로 키보드 이벤트를 제공합니다.                                                                                                     |                  `function`                   |                    |
| onUpdate        | 사용자가 입력 값을 변경했을 때 발생합니다. 콜백 인수로 새 값을 제공합니다.                                                                                                     |                  `function`                   |                    |
| pin             | 컨트롤의 테두리 보기                                                                                                                            |                   `string`                    |  `'round-round'`   |
| placeholder     | 값이 설정되지 않았을 때 컨트롤에 나타나는 텍스트                                                                                                             |                   `string`                    |                    |
| qa              | 테스트 ID 속성 (`data-qa`)                                                                                                                      |                   `string`                    |                    |
| readonly        | 사용자가 컨트롤 값을 변경할 수 없음을 나타냅니다.                                                                                                             |                   `boolean`                   |      `false`       |
| shiftMultiplier | shift 버튼을 눌렀을 때의 단계 승수                                                                                                                      |                   `number`                    |        `10`        |
| size            | 컨트롤의 크기                                                                                                                                  |           `"s"` `"m"` `"l"` `"xl"`            |       `"m"`        |
| step            | 화살표 키보드 버튼 또는 컴포넌트 컨트롤로 입력 값을 증가/감소하는 델타                                                                                                     |                   `number`                    |        `1`         |
| startContent    | 레이블과 입력 앞에 렌더링되는 사용자 노드                                                                                                                    |               `React.ReactNode`               |                    |
| tabIndex        | 컨트롤의 `tabindex` 속성                                                                                                                       |                   `string`                    |                    |
| validationState | 유효성 검사 상태                                                                                                                                |                  `"invalid"`                  |                    |
| value           | 컨트롤의 값                                                                                                                                    |             `number` `undefined`              |                    |
| view            | 컨트롤의 보기                                                                                                                                  |             `"normal"` `"clear"`              |     `"normal"`     |

## CSS API

이 컴포넌트는 자체 CSS API를 가지고 있지 않지만, 부모 컴포넌트인 TextInput의 API를 확장합니다.

GRAVITY_TRANSLATION_BLOCK_1_END