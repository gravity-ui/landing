`FilePreview`는 파일 이름과 선택적 작업을 포함하여 썸네일 또는 파일 형식 아이콘을 표시하는 단일 파일에 대한 컴팩트 미리보기 카드입니다.

```tsx
import {FilePreview} from '@gravity-ui/uikit';
```

GRAVITY_TRANSLATION_BLOCK_1_END

GRAVITY_TRANSLATION_BLOCK_2_END

GRAVITY_TRANSLATION_BLOCK_3_END

## 속성

| 이름                | 설명                                                                                                                             | 타입                  | 필수 | 기본값   |
| :------------------ | :------------------------------------------------------------------------------------------------------------------------------- | :-------------------- | :--: | :-------- |
| file                | File 인터페이스는 파일에 대한 정보를 제공하고 웹 페이지의 JavaScript가 해당 콘텐츠에 액세스할 수 있도록 합니다.                                                                 | `File`                |  ✓   |           |
| imageSrc            | 이미지 미리보기 소스                                                                                                             | `string`              |      |           |
| description         | 파일 이름 아래에 표시되는 설명                                                                                                   | `string`              |      |           |
| selected            | 선택된 스타일 활성화 또는 비활성화                                                                                               | `boolean`             |      | `false`   |
| className           | 파일 컨테이너의 클래스 이름                                                                                                      | `string`              |      |           |
| onClick             | 파일 컨테이너의 클릭 핸들러                                                                                                     | `function`            |      |           |
| [actions](#actions) | 대화형 작업 배열                                                                                                                 | `FilePreviewAction[]` |      | `[]`      |
| view                | 파일 미리보기 보기 모드 (`compact` 보기에서는 텍스트가 보이지 않습니다)                                                                                             | `default`, `compact`  |      | `default` |

#### 작업

파일에 대해 마우스를 올렸을 때 표시되는 작업을 지정할 수 있습니다.

| 이름              | 설명                     | 타입                                                                                                                                                       | 필수 | 기본값 |
| ----------------- | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | :------: | ------- |
| id                | 액션 ID                       | `String`                                                                                                                                                   |          |         |
| icon              | 액션 아이콘                     | `React.ReactNode`                                                                                                                                          |    ✓     |         |
| title             | 마우스 호버 시 액션 힌트            | `String`                                                                                                                                                   |    ✓     |         |
| onClick           | 액션 클릭 핸들러            | 기본 보기의 경우 `React.MouseEventHandler<HTMLElement>`, 컴팩트 보기의 경우 `(event: React.MouseEvent<HTMLElement, MouseEvent> or KeyboardEvent) => void` |          |         |
| href              | 액션 버튼 href              | `String`                                                                                                                                                   |          |         |
| disabled          | 액션 비활성화                 | `boolean`                                                                                                                                                  |          |         |
| extraProps        | 추가 액션 버튼 props  | `ButtonButtonProps or ButtonLinkProps` (기본 데스크톱 보기에서만 작동)                                                                           |          |         |
| tooltipExtraProps | 추가 액션 툴팁 props | `Omit<ActionTooltipProps, 'title' or 'children'>` (기본 데스크톱 보기에서만 작동)                                                                |          |         |