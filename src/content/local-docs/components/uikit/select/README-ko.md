`Select`는 사용자가 선택할 수 있는 옵션 목록을 제공하는 컨트롤입니다.

```tsx
import {Select} from '@gravity-ui/uikit';
```

> [!NOTE]
> v8에서는 옵션이 새로운 목록에서 그려집니다. 사용자에게 변경된 사항은 [마이그레이션 가이드](https://github.com/gravity-ui/uikit/blob/main/docs/migration-select-v8.md)에서 확인할 수 있습니다.

## 옵션

선택할 옵션입니다.

### 옵션 정의

옵션을 객체 배열로 정의하거나 컴포넌트의 자식으로 정의할 수 있습니다. 첫 번째 접근 방식은 옵션에 복잡한 준비와 잠재적인 기억이 필요한 경우에 유용합니다. 두 번째 접근 방식은 옵션이 적고 구성에 복잡한 계산이 필요하지 않은 경우에 편리합니다.

React Server Component에서 `Select.Option` 및 `Select.OptionGroup`에 접근할 수 없습니다. 대신 명명된 `SelectOption` 및 `SelectOptionGroup`을 사용하십시오. 해당 props 타입은 `SelectOptionProps` 및 `SelectOptionGroupProps`입니다.

#### 플랫 목록

GRAVITY_TRANSLATION_BLOCK_0_END

GRAVITY_TRANSLATION_BLOCK_1_END

#### 옵션 텍스트

옵션의 텍스트는 트리거가 선택된 옵션에 대해 표시하는 내용, 필터가 일치하는 내용, 첫 글자로 검색하는 내용입니다. 기본적으로 옵션이 문자열이나 숫자일 경우 해당 내용, 자식이 있을 경우 해당 자식, 그렇지 않으면 `value`입니다. 따라서 일반 문자열이 아닌 다른 것을 렌더링하는 옵션은 `getOptionText`가 필요합니다. 그렇지 않으면 해당 값으로 검색되고 명명됩니다.

GRAVITY_TRANSLATION_BLOCK_2_END

`useSelectOptions`는 동일한 속성을 사용합니다. 옵션이 컴포넌트 외부에서 필터링되는 경우에도 여기에 전달하십시오. 함수를 컴포넌트 외부에서 정의하거나 메모이제이션하십시오. 이 함수는 목록의 메모이제이션에 참여하며, 렌더링할 때마다 새로운 함수는 행을 다시 빌드합니다.

`getOptionText`는 사라진 옵션의 `text` 속성을 대체합니다. 옵션의 텍스트는 저장되는 것이 아니라 요청되므로, 각 옵션에 반복되는 필드 대신 하나의 함수가 모든 옵션을 처리합니다.

옵션의 `value`는 해당 행을 식별하므로, 값은 전체 목록, 그룹을 포함하여 고유해야 합니다 ( [문자열이 아닌 값](#non-string-values)의 경우 해당 키). 행의 DOM `id`는 여기서 파생되며, 이 `id`는 트리거의 `aria-activedescendant`가 가리키는 것입니다. 수동으로 구축하는 대신 여기서 읽으십시오. 값의 이스케이프는 목록에 속하며 계약이 아닙니다.

#### 그룹화된 목록

그룹 헤더는 옵션이 아니라 캡션입니다. `role="presentation"`을 가지고 있으며, 키보드 탐색 및 `role="option"` 행의 개수에서 제외됩니다. `aria-describedby`를 통해 아래 옵션을 설명합니다. `label`이 비어 있는 그룹은 헤더 대신 구분선을 그립니다. 목록의 첫 번째 행이므로 분리할 것이 없고 전혀 공간을 차지하지 않습니다. 이것이 그룹의 기본 렌더링입니다. `renderOptionGroup` 및 `getOptionGroupHeight`가 먼저 요청되고, 빈 레이블이든 아니든 원하는 대로 렌더링하고 측정합니다.

GRAVITY_TRANSLATION_BLOCK_3_END

GRAVITY_TRANSLATION_BLOCK_4_END

### 옵션에 데이터 저장

`option.data` 속성을 사용하여 각 옵션에 고유한 데이터를 정의하고 저장할 수 있습니다. 이는 `onUpdate` 콜백을 사용할 때 데이터를 풍부하게 하거나, 예를 들어 `renderOption`으로 옵션을 그릴 때 유용할 수 있습니다.

### 문자열이 아닌 값

옵션의 값은 어떤 타입이든 될 수 있습니다. `value`, `defaultValue`, `onUpdate`의 타입은 옵션을 따릅니다. Select는 문자열 키로 값을 인식합니다. 즉, 행의 ID, 폼의 필드, 두 값의 비교 모두 이를 사용합니다. 문자열은 자체 키이며, 다른 기본값은 `String()`으로 변환되고, 객체는 `getValueKey`가 필요합니다. 동일한 키를 가진 값은 하나의 값입니다. 새 응답의 객체는 일치하는 옵션을 선택합니다. `getValueKey`를 컴포넌트 외부에서 정의하거나 메모이제이션하십시오. `getOptionText`와 같습니다.

GRAVITY_TRANSLATION_BLOCK_5_END

객체 값은 자체 텍스트가 없습니다. 옵션에 문자열 `content`를 제공하거나 `getOptionText`를 전달하십시오. `Select.Option` 자식은 타입이 명명된 경우가 아니면 문자열을 받습니다: `<Select.Option<unknown, number> value={1}>`; Select 자체는 `value` 또는 타입이 지정된 `onUpdate={(value: number[]) => …}`에서 타입을 가져옵니다. 옵션이 없는 선택된 값은 키로 표시됩니다. 해당 옵션을 `options`에 유지하거나 `renderSelectedOptions`로 렌더링하십시오. 폼은 값을 보내지 않고 키를 제출합니다. 유니온 타입에서 `1`과 `"1"`은 키를 공유하고 하나의 값입니다.

### Nullable 값

`''`, `null`, `undefined`는 옵션이 이를 선언하지 않는 한 값이 없음을 의미합니다. 옵션이 없으면 이러한 값은 텍스트, 지우기 버튼 또는 개수가 없으며, 폼은 이를 `''`로 보내고, `value`와 `onUpdate`는 그대로 유지합니다. `0`과 `false`는 항상 값입니다.

GRAVITY_TRANSLATION_BLOCK_6_END

## 여러 옵션 선택

다중 선택을 활성화하려면 `multiple` 속성을 사용하십시오. 기본값은 `false`입니다.

GRAVITY_TRANSLATION_BLOCK_7_END

GRAVITY_TRANSLATION_BLOCK_8_END

Shift+클릭, Shift+↑/↓ 및 Shift+Space는 마지막으로 선택된 옵션부터 대상까지 옵션 범위를 선택합니다.

### 카운터

`hasCounter` 속성을 사용하여 컴포넌트에 선택된 항목의 카운터를 추가할 수 있습니다.

GRAVITY_TRANSLATION_BLOCK_9_END

GRAVITY_TRANSLATION_BLOCK_10_END

## 옵션 필터링

필터 섹션을 활성화하려면 `filterable` 속성을 사용하십시오. 기본값은 `false`입니다.

GRAVITY_TRANSLATION_BLOCK_11_END

GRAVITY_TRANSLATION_BLOCK_12_END

## 첫 글자로 검색

팝업이 열려 있고 필터가 없는 상태에서 문자 키는 옵션을 찾습니다. 목록은 입력한 내용으로 **시작하는** 첫 번째 옵션으로 활동을 이동시키고, 버퍼는 마지막 키 입력 후 1초 후에 재설정되며, 하나의 문자를 반복하면 해당 문자로 시작하는 옵션을 순환합니다. 공백은 입력 중에는 쿼리에 속하므로 공백이 포함된 레이블에 접근할 수 있으며, 버퍼가 다시 비워질 때까지 아무것도 선택하지 않습니다. 목록이 검색에 사용한 문자는 주변 애플리케이션의 핫키에 도달하지 않습니다.

`filterable` Select에서는 키가 필터로 들어갑니다. 거기서 입력하는 것이 필터링입니다.

## 크기

기본 컨트롤 및 옵션 크기를 관리하려면 `size` 속성을 사용하십시오. 기본 크기는 `m`입니다.

GRAVITY_TRANSLATION_BLOCK_13_END

GRAVITY_TRANSLATION_BLOCK_14_END

## 컨트롤 너비

기본적으로 컨트롤 너비는 선택된 옵션의 콘텐츠 너비와 일치하도록 확장됩니다. `width` 속성을 사용하여 관리할 수 있습니다.

`'max'`: 부모의 전체 너비로 확장됩니다.

`number`: 픽셀 단위로 너비를 적용합니다.

GRAVITY_TRANSLATION_BLOCK_15_END

## 팝업 너비

`popupWidth` 속성을 사용하여 팝업 너비를 관리할 수 있습니다. 사용 가능한 값은 다음과 같습니다.

`'fit'`: 컨트롤 너비를 적용합니다.

`number`: 픽셀 단위로 너비를 적용합니다.

기본 동작에 대한 참고 사항:

- 팝업 너비는 가장 넓은 옵션의 너비와 같지만, `90vw`보다 넓지 않습니다. 이는 [가상화된](#virtualized-list) `Select`에는 적용되지 않습니다.

- 좁은 옵션은 컨트롤 너비에 맞게 확장됩니다.

GRAVITY_TRANSLATION_BLOCK_16_END

## 가상화된 목록

긴 옵션 목록은 기본적으로 행별로 렌더링됩니다. 다른 방식으로 렌더링하려면 `Select`를 `@gravity-ui/uikit/virtualizer`의 `ListVirtualizer`로 감싸세요. 이 래퍼는 별도의 설정이 필요 없으며, 팝업은 포털을 통해 계속 작동합니다. 수백 개의 옵션부터 효과가 나타나기 시작하며, 150개 이상부터는 `Select`가 개발 경고를 표시합니다.

이 진입점에는 `@tanstack/react-virtual`이 필요합니다. 이 패키지는 선택적 피어 종속성이므로 함께 설치해야 합니다.

```tsx
import {Select} from '@gravity-ui/uikit';
import {ListVirtualizer} from '@gravity-ui/uikit/virtualizer';

<ListVirtualizer>
  <Select options={thousandsOfOptions} />
</ListVirtualizer>;
```

래퍼는 `Select` 옆에 있을 필요가 없습니다. 앱 루트에 있는 하나의 래퍼와 `minItemsCount`는 그 아래의 모든 `Select`를 포괄합니다. 옵션이 적은 `Select`는 래퍼가 없는 것처럼 렌더링됩니다. 즉, 모든 옵션이 DOM 행으로 표시되고 팝업은 가장 긴 옵션만큼 너비가 됩니다. `Select`는 그룹 헤더와 필터를 제외한 모든 옵션을 계산하므로, 입력해도 목록이 전환되지 않습니다.

```tsx
import {Provider} from '@gravity-ui/uikit';
import {ListVirtualizer} from '@gravity-ui/uikit/virtualizer';

<Provider theme="light">
  <ListVirtualizer minItemsCount={50}>
    <App />
  </ListVirtualizer>
</Provider>;
```

특정 `Select`의 설정을 변경하려면 해당 `Select`를 직접 감싸는 두 번째 래퍼를 사용하세요. 이 래퍼는 제공된 설정만 변경하고 나머지는 루트의 래퍼에서 가져옵니다. `overscan={20}`은 임계값을 유지하고, `minItemsCount={0}`은 옵션 수에 관계없이 해당 `Select`를 가상화하며, `minItemsCount={Infinity}`는 일반적인 방식으로 유지합니다.

```tsx
import {Select} from '@gravity-ui/uikit';
import {ListVirtualizer} from '@gravity-ui/uikit/virtualizer';

// 루트의 래퍼 아래: 이 Select는 옵션 수에 관계없이 가상화됩니다.
<ListVirtualizer minItemsCount={0}>
  <Select options={options} />
</ListVirtualizer>;
```

가상화기의 코드는 별도의 청크로 분리되어 있으며, 짧은 `Select`에는 로드되지 않습니다. 가상화될 `Select`는 마운트 시 로딩을 시작합니다. 로딩이 완료되기 전에 팝업이 열리면 창이 제어권을 가져가기 전까지 첫 번째 옵션이 표시되고, 선택된 옵션으로 스크롤됩니다.

가상화된 `Select`에 대해 기억해야 할 사항:

- 팝업 너비는 더 이상 가장 긴 옵션의 길이에 맞춰 조정되지 않습니다.

- 팝업의 최소 너비는 컨트롤의 너비와 같거나, 컨트롤이 더 짧으면 `100px`입니다.

- 렌더링되기 전 행의 높이는 [getOptionHeight](#rendering-options-with-different-heights) 및 `Select`의 `size`에서 가져옵니다. 래퍼의 `estimateItemSize`는 옵션 행의 유형이 `Select`를 벗어나지 않으므로 사용되지 않습니다. 이를 전달하면 개발 모드에서 경고가 표시됩니다. 래퍼의 `measure` 및 `overscan` 속성은 [List README](https://github.com/gravity-ui/uikit/blob/main/src/components/List/README.md#virtualization)에 설명된 대로 작동합니다.

- 서버에서 렌더링된 팝업은 측정할 뷰포트가 없으므로 창 대신 첫 번째 옵션을 가져오고, 하이드레이션 후 창이 제어권을 가져옵니다.

- 래퍼는 이 `Select`의 목록을 포함하며, [renderPopup](#rendering-options-list)에서 페이지에 표시하는 것도 포함합니다. 래퍼의 행 안의 목록이나 해당 행에 배치된 `Select`는 자체적으로 모든 행을 렌더링합니다. 즉, 목록의 가상화는 행이 그리는 내용까지 도달하지 않습니다.

- `getOptionHeight` 및 `renderOption`은 컴포넌트 외부에서 정의하거나 메모이제이션하세요. 렌더링마다 새 함수가 생성되면 가상화기가 측정을 다시 시작하고 행이 다시 렌더링됩니다.

GRAVITY_TRANSLATION_BLOCK_18_END

## 접근 가능한 이름

트리거에는 이름이 필요합니다. `label`, `aria-label`, `aria-labelledby` 또는 `Select`의 `id`를 가리키는 `<label htmlFor>`를 사용하세요. `label`은 트리거의 이름을 지정하고 값에는 포함되지 않습니다. 플레이스홀더는 이름이 아닙니다. `renderControl`을 사용하면 레이블이 그려지지 않으므로 사용자 정의 컨트롤의 이름을 직접 지정해야 합니다.

## 고급 사용법

`Select`를 사용자 정의하는 방법은 다양합니다.

### 사용자 정의 컨트롤 렌더링

사용자 정의 컨트롤을 렌더링하려면 `renderControl` 속성을 사용하세요.

`ref`를 요소에 전달하고 `triggerProps`를 해당 요소에 펼치세요. `triggerProps`는 팝업을 열고 닫으며, 목록의 키보드 이벤트와 콤보박스의 ARIA(`role`, `aria-expanded`, `aria-controls`, `aria-activedescendant`)를 전달합니다. 이러한 속성을 자체적으로 유지하는 컨트롤은 팝업을 열거나 탐색할 수 없습니다. `triggerProps`에는 `disabled`도 포함됩니다. `Button`을 사용하는 경우 제네릭 `ref`를 버튼 ref로 캐스팅하세요.

GRAVITY_TRANSLATION_BLOCK_19_END

GRAVITY_TRANSLATION_BLOCK_20_END

### 사용자 정의 필터 섹션 렌더링

사용자 정의 필터 섹션을 렌더링하려면 `renderFilter` 속성을 사용하고 `filterable` 속성을 `true`로 설정하세요.

`inputProps`는 콤보박스의 입력에 필요한 모든 것(값, 핸들러, 플레이스홀더 및 ARIA 연결 - `role`, `aria-label`, `aria-controls`, `aria-activedescendant`, `aria-expanded`, `aria-autocomplete`)을 전달합니다. 또한 `size: 1`을 전달하는데, 이는 ARIA라기보다는 너비 힌트입니다. 기본적으로 `input`이 요구하는 20자 너비를 유지하는 대신 입력이 팝업에 맞춰 축소되도록 합니다. 이러한 속성이 없으면 필터에는 접근 가능한 이름이 없고 스크린 리더를 위한 활성 옵션의 이름도 지정되지 않습니다. `ref`와 함께 일반 `input`에 펼치세요. 자체 API가 있는 컴포넌트(예: `TextInput`)는 자체 속성(`value`, `placeholder`, `onChange`, `onKeyDown`)을 가져와서 `controlProps`를 통해 요소에 나머지 속성을 전달합니다. `onKeyDown`은 반드시 포함되어야 하며, 목록의 전체 키보드 이벤트를 전달합니다.

GRAVITY_TRANSLATION_BLOCK_21_END

GRAVITY_TRANSLATION_BLOCK_22_END

### 사용자 정의 옵션 렌더링

사용자 정의 옵션을 렌더링하려면 `renderOption` 속성을 사용하세요. 이 속성은 옵션과 해당 행의 상태(`isItemActive`: `Enter` 키가 적용되는 활성 행인지 여부; `selected`: 옵션이 선택되었는지 여부; `itemHeight`: 행의 높이 - [getOptionHeight](#rendering-options-with-different-heights)가 반환한 값 또는 [size](#size)의 최소값)와 함께 호출됩니다. 행 자체는 선택 표시와 함께 렌더링된 내용을 표시합니다. 다중 선택(`multiple`) `Select`에서는 체크 표시, 단일 선택에서는 강조 표시가 됩니다. 자체 표시(선택된 상태의 `Radio` 또는 `Checkbox`)를 그리는 옵션은 `selectionStyle="none"`으로 이를 비활성화합니다. 자체 표시가 없으면 선택이 보이지 않게 됩니다. 이러한 컨트롤은 장식용입니다. 행이 옵션을 선택하며, 대화형 요소는 행 안에 허용되지 않습니다. `inert` 속성(`React 19 이전에는 inert=""`)이 있는 요소로 컨트롤을 감싸고 옵션 텍스트는 그 외부에 두세요.

`renderOptionGroup`은 그룹 헤더에 대해 동일하게 작동합니다: 그룹과 `{isItemActive, itemHeight}`를 받습니다.

GRAVITY_TRANSLATION_BLOCK_23_END

GRAVITY_TRANSLATION_BLOCK_24_END

### 사용자 정의 선택된 옵션 렌더링

컨트롤에서 선택된 항목을 렌더링하려면 `renderSelectedOptions` 속성을 사용하세요. 이 속성은 `value` 순서대로 모든 선택된 옵션(단일 선택에서는 하나의 배열)과 함께 호출되며, 값이 있을 때만 호출됩니다. 옵션이 없는 값은 `{value}`로 표시되고 `content`는 없습니다. 반환된 요소에 상태가 포함된 경우 키를 지정하세요. 레이블, 플레이스홀더, 카운터 및 지우기 버튼은 `Select`에 유지됩니다. 이 속성이 없으면 컨트롤은 옵션 텍스트를 `, `로 연결하여 표시합니다.

GRAVITY_TRANSLATION_BLOCK_25_END

GRAVITY_TRANSLATION_BLOCK_26_END

### 다양한 높이의 렌더링 옵션

행은 내용만큼 높이가 되며, `size` (24, 28, 36, 44 픽셀, 동일한 크기의 컨트롤과 같음; 모바일에서는 모든 행이 `xl`의 44를 차지함)의 최소값보다 짧지 않습니다. — 높이를 직접 설정하지 않는 한. 다른 높이의 옵션을 렌더링해야 하는 경우 `option.data` 속성을 사용할 수 있습니다. 이 속성은 옵션에 설정해야 하는 높이에 대한 정보와 이 값을 설정하는 `getOptionHeight` 속성을 저장합니다. 반환되는 숫자는 행의 높이와 [가상화 목록](#virtualized-list)이 행을 배치하는 데 사용되는 추정치가 됩니다.

GRAVITY_TRANSLATION_BLOCK_27_END

GRAVITY_TRANSLATION_BLOCK_28_END

### 사용자 정의 카운터 렌더링

사용자 정의 카운터를 렌더링하려면 `renderCounter` 속성을 사용하십시오. 카운터는 다중 선택이 활성화(`multiple={true}`)되고 `hasCounter={true}`일 때만 표시됩니다.

GRAVITY_TRANSLATION_BLOCK_29_END

GRAVITY_TRANSLATION_BLOCK_30_END

### 옵션 목록 렌더링

`renderPopup` 속성을 사용하면 옵션 목록의 내용을 제어할 수 있습니다. 표준 요소(필터, 목록)의 순서를 변경하거나, 숨기거나, 사이에 사용자 정의 요소를 추가하거나, 앞에 또는 뒤에 추가할 수 있습니다.

GRAVITY_TRANSLATION_BLOCK_31_END

GRAVITY_TRANSLATION_BLOCK_32_END

### 오류

이 `Select` 상태는 잘못된 사용자 입력에 사용됩니다. `Select` 모양을 변경하려면 `"invalid"` 값을 가진 `validationState` 속성을 사용하십시오. 선택적으로 `errorMessage` 속성을 통해 오류 메시지를 제공할 수 있습니다. 기본적으로 메시지 텍스트는 컴포넌트 외부에서 렌더링됩니다.
`errorPlacement` 속성을 사용하여 이를 변경할 수 있습니다.

GRAVITY_TRANSLATION_BLOCK_33_END

## 속성

| 이름                                                         | 설명                                                                                                                             | 타입                                     | 기본값                                                  |
| :----------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------- | :------------------------------------------------------- |
| className                                                    | 클래스 이름 제어                                                                                                                 | `string`                                 |                                                          |
| defaultValue                                                 | 제어되지 않는 상태에서 선택된 옵션을 나타내는 기본값                                                                               | `V[]`                                    |                                                          |
| disabled                                                     | 사용자가 컨트롤을 사용할 수 없음을 표시                                                                                             | `boolean`                                | `false`                                                  |
| [filterable](#filtering-options)                             | 선택 팝업에 필터 섹션이 있음을 표시                                                                                                | `boolean`                                | `false`                                                  |
| filterOption                                                 | 옵션과 필터를 비교하는 데 사용                                                                                                   | `function`                               |                                                          |
| filterPlaceholder                                            | 기본 필터 입력 자리 표시자 텍스트                                                                                                  | `string`                                 |                                                          |
| [getOptionText](#the-text-of-an-option)                      | 옵션의 텍스트: 트리거, 필터 및 첫 글자로 검색하는 데 사용됩니다.                                                                       | `function`                               | 문자열 내용, 그렇지 않으면 값                               |
| [getValueKey](#non-string-values)                            | 값의 문자열 키: 행의 ID, 양식 필드, 값의 동등성                                                                                    | `(value: V) => string`                   | 자체 문자열, 다른 기본값의 경우 `String()`                 |
| [getOptionHeight](#rendering-options-with-different-heights) | 사용자 정의 옵션의 높이를 설정하는 데 사용                                                                                         | `function`                               |                                                          |
| getOptionGroupHeight                                         | 사용자 정의 옵션 그룹의 높이를 설정하는 데 사용                                                                                    | `function`                               |                                                          |
| hasClear                                                     | 선택된 옵션을 지우는 아이콘을 표시합니다.                                                                                             | `boolean`                                | `false`                                                  |
| id                                                           | `id` HTML 속성                                                                                                                   | `string`                                 |                                                          |
| label                                                        | 컨트롤 레이블; 모바일에서는 시트의 제목이기도 합니다.                                                                               | `string`                                 |                                                          |
| loading                                                      | 옵션 목록 끝에 로딩 항목을 추가합니다. 옵션 목록이 비어 있는 동안 지속적인 로딩 표시기처럼 작동합니다.                                      | `boolean`                                |                                                          |
| [multiple](#selecting-multiple-options)                      | 목록에서 여러 옵션을 선택할 수 있는지 여부를 표시합니다.                                                                               | `boolean`                                | `false`                                                  |
| name                                                         | 컨트롤 이름                                                                                                                      | `string`                                 |                                                          |
| onBlur                                                       | 요소가 포커스를 잃을 때 호출되는 핸들러입니다.                                                                                     | `function`                               |                                                          |
| filter                                                       | 제어된 필터 값                                                                                                                   | `string`                                 | `''`                                                     |
| onFilterChange                                               | 필터 변경 후 매번 발생합니다.                                                                                                    | `function`                               |                                                          |
| onFocus                                                      | 요소가 포커스를 얻을 때 호출되는 핸들러입니다.                                                                                     | `function`                               |                                                          |
| onLoadMore                                                   | 로딩 표시기가 보일 때 발생합니다.                                                                                                  | `function`                               |                                                          |
| onOpenChange                                                 | 팝업 표시 변경 후 매번 발생합니다.                                                                                                 | `function`                               |                                                          |
| onUpdate                                                     | 사용자가 `Select` 값을 변경했을 때 발생합니다.                                                                                     | `function`                               |                                                          |
| [options](#options)                                          | 선택할 옵션                                                                                                                      | `SelectOptions`                          |                                                          |
| pin                                                          | 컨트롤 테두리 보기                                                                                                               | `string`                                 | `'round-round'`                                          |
| placeholder                                                  | 자리 표시자 텍스트                                                                                                                 | `string`                                 |                                                          |
| popupClassName                                               | 옵션 목록이 있는 팝업의 `className`                                                                                                | `string`                                 |                                                          |
| popupPlacement                                               | 팝업 배치                                                                                                                        | `PopupPlacement` `Array<PopupPlacement>` | `['bottom-start', 'bottom-end', 'top-start', 'top-end']` |
| [popupWidth](#popup-width)                                   | 팝업 너비                                                                                                                        | `number \| 'fit'`                        |                                                          |
| sheetClassName                                               | 시트의 `className`                                                                                                               | `string`                                 |                                                          |
| qa                                                           | 테스트 ID 속성 (`data-qa`)                                                                                                       | `string`                                 |                                                          |
| [renderControl](#rendering-custom-control)                   | 사용자 정의 컨트롤 렌더링에 사용                                                                                                   | `function`                               |                                                          |
| [renderCounter](#rendering-custom-counter)                   | 사용자 정의 카운터 렌더링에 사용. [hasCounter](#counter)와 함께 작동합니다.                                                              | `function`                               |                                                          |
| renderEmptyOptions                                           | 빈 옵션 목록에 대한 노드를 렌더링하는 데 사용                                                                                      | `function`                               |                                                          |
| [renderFilter](#rendering-custom-filter-section)             | 사용자 정의 필터 섹션 렌더링에 사용                                                                                                | `function`                               |                                                          |
| [renderOption](#rendering-custom-options)                    | 사용자 정의 옵션 렌더링에 사용                                                                                                     | `function`                               |                                                          |
| renderOptionGroup                                            | 사용자 정의 옵션 그룹 렌더링에 사용                                                                                                | `function`                               |                                                          |
| [renderSelectedOptions](#rendering-custom-selected-options)  | 컨트롤의 선택 항목 렌더링에 사용                                                                                                   | `function`                               |                                                          |
| [renderPopup](#rendering-options-list)                       | 옵션 목록 콘텐츠 렌더링에 사용                                                                                                     | `function`                               |                                                          |
| [selectionStyle](#rendering-custom-options)                  | 행이 옵션이 선택되었음을 표시하는 방법: 체크 표시 또는 강조 표시 (`auto`) 또는 아무것도 없음 (`none`)                                       | `'auto' \| 'none'`                       | `'auto'`                                                 |
| [size](#size)                                                | 컨트롤 / 옵션 크기                                                                                                               | `string`                                 | `'m'`                                                    |
| value                                                        | 선택된 옵션을 나타내는 값                                                                                                          | `V[]`                                    |                                                          |
| view                                                         | 컨트롤 보기                                                                                                                      | `string`                                 | `'normal'`                                               |
| [width](#control-width)                                      | 컨트롤 너비                                                                                                                      | `string \| number`                       | `undefined`                                              |
| errorMessage                                                 | 오류 텍스트                                                                                                                      | `string`                                 |                                                          |
| errorPlacement                                               | 오류 위치                                                                                                                        | `outside` `inside`                       | `outside`                                                |
| validationState                                              | 유효성 검사 상태                                                                                                                 | `"invalid"`                              |                                                          |
| [hasCounter](#counter)                                       | 선택된 옵션 수를 표시합니다. 카운터는 [multiple](#selecting-multiple-options) 선택이 활성화된 경우에만 나타납니다.                               | `boolean`                                |                                                          |

## CSS API

마크업의 클래스 이름은 공개 계약이 아닙니다. 팝업의 행은 리스트와 해당 행 보기에서 렌더링되며, 해당 마크업은 키트에 따라 변경됩니다. 지원되는 내용은 다음과 같습니다.

- 아래 변수들;
- 행의 모양은 [행 보기](../ListItemView/README.md#css-api)의 `--g-list-item-view-*` 변수를 통해 설정됩니다. 색상, 높이, 패딩 및 반지름은 [크기](#size)의 `Select`를 따릅니다. `popupClassName` 또는 `sheetClassName`에 설정하세요. 예를 들어 모바일에서 더 큰 행을 위해 `--g-list-item-view-min-height: 48px`를 설정할 수 있습니다. [가상화기](#virtualized-list) 및 `renderOption`의 `itemHeight` 추정치는 여전히 크기에서 가져옵니다. 정확한 숫자가 필요한 경우 `getOptionHeight`를 사용하세요.
- 행의 내용은 `renderOption`, `renderOptionGroup` 및 `renderSelectedOptions`를 통해 설정됩니다.

| 이름                             | 설명                                   |
| :------------------------------- | :-------------------------------------------- |
| `--g-select-focus-outline-color` | 포커스 시 윤곽선 색상 (기본값 없음) |