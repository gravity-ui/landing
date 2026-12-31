`Alert` 컴포넌트는 중요한 정보를 사용자에게 강조하기 위해 사용됩니다.

```tsx
import {Alert} from '@gravity-ui/uikit';
```

### 테마

`normal`: 기본 테마 (기본값).

`info`: 모든 종류의 일반 정보에 사용됩니다.

`success`: 긍정적인 정보에 사용됩니다.

`warning`: 주의가 필요한 정보에 사용됩니다.

`danger`: 심각한 오류에 사용됩니다.

`utility`: 유용한 팁에 사용됩니다.

`clear`: 스타일이 없으며, 다른 컴포넌트 내에서 사용하기에 적합합니다 (예: `Popover`의 `content`로 사용).

GRAVITY_TRANSLATION_BLOCK_0_END

GRAVITY_TRANSLATION_BLOCK_1_END

### 보기

`filled`: 알림의 배경색을 조정하는 데 사용됩니다 (기본값).

`outlined`: 알림의 테두리 색상을 조정하는 데 사용됩니다.

GRAVITY_TRANSLATION_BLOCK_2_END

GRAVITY_TRANSLATION_BLOCK_3_END

### 레이아웃

`vertical`: `actions` 속성에 버튼이 있는 경우 사용자에게 콘텐츠를 안내하는 데 사용됩니다. 텍스트 아래에 버튼을 표시할 수 있습니다 (기본값).

`horizontal`: `actions` 속성에 버튼이 있는 경우 사용자에게 콘텐츠를 안내하는 데 사용됩니다. 텍스트 오른쪽에 버튼을 표시할 수 있습니다.

GRAVITY_TRANSLATION_BLOCK_4_END

GRAVITY_TRANSLATION_BLOCK_5_END

### 모서리

`rounded`: 알림 창의 모서리를 둥글게 합니다 (기본값).

`square`: 알림 창의 모서리를 사각형으로 만듭니다.

GRAVITY_TRANSLATION_BLOCK_6_END

GRAVITY_TRANSLATION_BLOCK_7_END

## 알림 제목

`title`: 알림 제목. `Alert.Title`보다 우선순위가 낮습니다.

GRAVITY_TRANSLATION_BLOCK_8_END

GRAVITY_TRANSLATION_BLOCK_9_END

## 알림 메시지

`message`: 알림 메시지. 알림의 내용을 명확하게 설명할 만큼 의미가 있어야 합니다.

## `onClose`

`onClose`: 사용자가 알림의 닫기 버튼을 클릭할 때 호출되는 콜백 함수입니다. 이 속성이 정의되면 닫기 버튼이 표시됩니다.

GRAVITY_TRANSLATION_BLOCK_10_END

GRAVITY_TRANSLATION_BLOCK_11_END

### 정렬

`Alert` 컴포넌트 내부의 콘텐츠가 수직으로 정렬되는 방식을 결정합니다.

`baseline`: 기본 정렬입니다.

`center`: 콘텐츠가 `Alert` 컴포넌트 내에서 수직으로 가운데 정렬됩니다. 액션이 텍스트보다 더 많은 공간을 차지하거나 아이콘이 콘텐츠의 중앙에 있어야 하는 경우 유용할 수 있습니다.

GRAVITY_TRANSLATION_BLOCK_12_END

GRAVITY_TRANSLATION_BLOCK_13_END

## 속성

| 이름          | 설명                                                                 |                                     타입                                     |   기본값    |
| :------------ | :-------------------------------------------------------------------------- | :--------------------------------------------------------------------------: | :----------: |
| theme         | 알림 모양                                                            | `"normal"` `"info"` `"success"` `"warning"` `"danger"` `"utility"` `"clear"` |  `"normal"`  |
| size          | 알림 크기                                                                  |                              `"s"` `"m"` `"l"`                               |    `"m"`     |
| view          | 알림 배경색 활성화/비활성화                                                        |                           `"filled"` `"outlined"`                            |  `"filled"`  |
| layout        | `actions` 속성에 버튼이 있을 때 사용자에게 콘텐츠를 안내하는 데 사용됩니다. |                         `"vertical"` `"horizontal"`                          | `"vertical"` |
| actionsLayout | 액션 버튼의 방향을 제어하는 데 사용됩니다.                        |                         `"vertical"` `"horizontal"`                          | `"vertical"` |
| corners       | 알림 창의 둥근/네모난 모서리에 사용됩니다.                           |                            `"rounded"` `"square"`                            | `"rounded"`  |
| title         | 알림 제목                                                                  |                                   `string`                                   |              |
| message       | 알림 메시지                                                                  |                              `React.ReactNode`                               |              |
| onClose       | 사용자가 알림 닫기 버튼을 클릭할 때 호출되는 콜백 함수입니다.    |                                  `Function`                                  |              |
| actions       | 버튼 또는 전체 사용자 정의 컴포넌트 배열                                                                     |                      `React.ReactNode` `"AlertAction"`                       |              |
| align         | Alert 컴포넌트 내부 콘텐츠의 세로 정렬 방식을 결정합니다.     |                           `"center"` `"baseline"`                            | `"baseline"` |
| style         | HTML 스타일 속성                                                        |                            `React.CSSProperties`                             |              |
| className     | 알림 클래스 이름                                                         |                                   `string`                                   |              |
| icon          | 기본 아이콘 재정의                                                       |                              `React.ReactNode`                               |              |
| qa            | 테스트에 사용되는 HTML `data-qa` 속성입니다.                                    |                                   `string`                                   |              |

## CSS API

| 이름                               | 설명                                                                                             |
| :--------------------------------- | :----------------------------------------------------------------------------------------------- |
| `--g-alert-padding`                | 좌우 패딩.                                                                                       |
| `--g-alert-border-radius`          | 테두리 반경.                                                                                     |
| `--g-alert-icon-margin-inline-end` | 아이콘과 콘텐츠 부분(텍스트 콘텐츠 + 액션) 사이의 들여쓰기.                                        |
| `--g-alert-close-btn-margin`       | 콘텐츠 부분(텍스트 콘텐츠 + 액션)과 닫기 버튼 사이의 들여쓰기.                                     |
| `--g-alert-actions-margin`         | 텍스트 콘텐츠와 액션 사이의 간격.                                                                |
| `--g-alert-message-title-indent`   | 제목과 메시지 사이의 간격.                                                                       |
| `--g-alert-actions-gap`            | 액션 버튼 사이의 간격.                                                                           |
| `--g-alert-title-text-color`       | 제목 색상.                                                                                       |
| `--g-alert-title-font-size`        | 제목 글꼴 크기.                                                                                  |
| `--g-alert-title-line-height`      | 제목 줄 높이.                                                                                    |
| `--g-alert-message-text-color`     | 메시지 색상.                                                                                     |
| `--g-alert-message-font-size`      | 메시지 글꼴 크기.                                                                                |
| `--g-alert-message-font-weight`    | 메시지 글꼴 두께.                                                                                |
| `--g-alert-message-line-height`    | 메시지 줄 높이.                                                                                  |