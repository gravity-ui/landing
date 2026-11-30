`Sheet`는 모바일 컨텍스트에서 정보 또는 대화형 요소로 사용하기 위해 설계된 컴포넌트입니다. 내부 스크롤링 및 동적 크기 조정을 지원하므로 크기가 다른 콘텐츠를 배치할 수 있습니다.

```tsx
import {Sheet} from '@gravity-ui/uikit';
```

모바일 장치에서는 `Sheet`의 메인 부분이나 스와이프 영역을 끌어서 이동할 수 있습니다. 닫으려면 아래로 스와이프하거나, `Sheet` 외부 영역을 탭하거나, `Escape` 키를 누르세요.

## 사용법

```tsx
import React from 'react';
import {Button, Sheet} from '@gravity-ui/uikit';

const SheetExample = () => {
  const [open, setOpen] = React.useState(false);

  return (
    <React.Fragment>
      <Button onClick={() => setOpen(true)}>Open Sheet</Button>
      <Sheet open={open} onOpenChange={setOpen} title="Content Sheet">
        Content
      </Sheet>
    </React.Fragment>
  );
};
```

## 속성
GRAVITY_TRANSLATION_BLOCK_0_END

| 이름                        | 설명                                                                                                                                                                                                                                                                                                                                                  |     타입      |     기본값     |
| :-------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-----------: | :-------------: |
| allowHideOnContentScroll    | 콘텐츠가 맨 위로 스크롤되었거나(`content Node.scrollTop === 0`) 스크롤이 전혀 없는 경우, 아래로 스와이프하여 시트 창을 닫는 동작을 활성화합니다.                                                                                                                                                                                                                            |   `boolean`   |     `true`      |
| alwaysFullHeight            | `Sheet`의 높이는 항상 최대값으로 설정됩니다.                                                                                                                                                                                                                                                                                                            |   `boolean`   |   `undefined`   |
| className                   | `class` HTML 속성                                                                                                                                                                                                                                                                                                                                       |   `string`    |   `undefined`   |
| container                   | `Portal`을 통해 컴포넌트가 마운트될 DOM 요소                                                                                                                                                                                                                                                                                                       | `HTMLElement` | `document.body` |
| contentClassName            | 시트 콘텐츠에 대한 `class` HTML 속성                                                                                                                                                                                                                                                                                                                |   `string`    |   `undefined`   |
| defaultOpen                 | `open`이 전달되지 않은 경우 마운트 시 시트를 엽니다. 닫힌 시트를 다시 열려면 `open`으로 제어하십시오.                                                                                                                                                                                                                                                        |   `boolean`   |     `false`     |
| disableEscapeKeyDown        | Escape 키를 눌러 시트를 닫는 것을 비활성화합니다.                                                                                                                                                                                                                                                                                                        |   `boolean`   |     `false`     |
| disableOutsideClick         | 베일을 클릭하여 시트를 닫는 것을 비활성화합니다.                                                                                                                                                                                                                                                                                                             |   `boolean`   |     `false`     |
| disablePortal               | `Portal` 사용을 비활성화합니다.                                                                                                                                                                                                                                                                                                                                      |   `boolean`   |     `false`     |
| hideTopBar                  | 크기 조절 핸들이 있는 상단 바를 숨깁니다.                                                                                                                                                                                                                                                                                                                    |   `boolean`   |                 |
| id                          | URL의 해시로 사용되는 시트 ID입니다. 페이지에 여러 개의 시트가 있을 수 있는 경우 여러 `id` 값을 지정해야 합니다.                                                                                                                                                                                                                                     |   `string`    |     `sheet`     |
| keepMounted                 | `Sheet`는 숨겨질 때 DOM에서 제거되지 않습니다.                                                                                                                                                                                                                                                                                                         |   `boolean`   |     `false`     |
| maxContentHeightCoefficient | 뷰포트 높이에 대한 `Sheet`의 최대 높이를 결정하는 계수 (범위 0-1)                                                                                                                                                                                                                                                                            |   `number`    |      `0.9`      |
| onOpenChange                | 콜백 `(open: boolean, event?: Event, reason?: SheetOpenChangeReason) => void`, [`Popup.onOpenChange`](../Popup/README.md#properties)와 같습니다.<br>닫기 요청은 `escape-key`, `outside-press`, `swipe` 또는 `navigation` 이유로 `open=false`를 사용합니다. 제어되는 시트는 부모가 `open`을 `false`로 설정하면 닫히고, 제어되지 않는 시트는 자체적으로 닫힙니다. |  `function`   |   `undefined`   |
| onTransitionIn              | 열기 전환이 시작될 때 호출됩니다.                                                                                                                                                                                                                                                                                                                   | `() => void`  |   `undefined`   |
| onTransitionInComplete      | 열기 전환이 완료될 때 호출됩니다.                                                                                                                                                                                                                                                                                                                | `() => void`  |   `undefined`   |
| onTransitionOut             | 닫기 전환이 시작될 때 호출됩니다.                                                                                                                                                                                                                                                                                                                   | `() => void`  |   `undefined`   |
| onTransitionOutComplete     | 전체 높이 스와이프 후 즉시 닫기를 포함하여 닫기 전환이 완료될 때 호출됩니다.                                                                                                                                                                                                                                                       | `() => void`  |   `undefined`   |
| open                        | 제어되는 열기 상태입니다. 이 속성이 없으면 시트는 닫힐 때 자체적으로 닫히고 `onOpenChange`는 변경 사항만 보고합니다.                                                                                                                                                                                                                                           |   `boolean`   |   `undefined`   |
| swipeAreaClassName          | 스와이프 영역에 대한 `class` HTML 속성                                                                                                                                                                                                                                                                                                                   |   `string`    |   `undefined`   |
| title                       | 시트 창 제목입니다.                                                                                                                                                                                                                                                                                                                                          |   `string`    |   `undefined`   |

드래그 핸들( `draggable="true"` 속성을 가진 요소 또는 `@hello-pangea/dnd`의 핸들)에서 시작된 터치는 시트를 스와이프하지 않고 드래그됩니다.

## CSS API

| 이름                         | 설명                                                                                                                                                                                                                                                        |
| :--------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--g-sheet-content-padding`  | 콘텐츠 패딩. 기본값은 자동으로 하단에 `env(safe-area-inset-bottom)`을 포함하고, 측면에 `max(10px, env(safe-area-inset-left/right))`을 포함합니다. |
| `--g-sheet-background-color` | 배경색                                                                                                                                                                                                                                                      |