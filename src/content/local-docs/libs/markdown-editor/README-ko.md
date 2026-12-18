![Markdown Editor](https://github.com/user-attachments/assets/0b4e5f65-54cf-475f-9c68-557a4e9edb46)

# @gravity-ui/markdown-editor &middot; [![npm package](https://img.shields.io/npm/v/@gravity-ui/markdown-editor)](https://www.npmjs.com/package/@gravity-ui/markdown-editor) [![CI](https://img.shields.io/github/actions/workflow/status/gravity-ui/markdown-editor/ci.yml?branch=main&label=CI)](https://github.com/gravity-ui/markdown-editor/actions/workflows/ci.yml?query=branch:main) [![Release](https://img.shields.io/github/actions/workflow/status/gravity-ui/markdown-editor/release.yml?branch=main&label=Release)](https://github.com/gravity-ui/markdown-editor/actions/workflows/release.yml?query=branch:main) [![storybook](https://img.shields.io/badge/Storybook-deployed-ff4685)](https://preview.gravity-ui.com/md-editor/)

## Markdown WYSIWYG 및 마크업 에디터

MarkdownEditor는 WYSIWYG와 마크업 모드를 결합한 강력한 Markdown 작업 도구입니다. 즉, 편리한 시각적 모드에서 콘텐츠를 생성하고 편집할 수 있을 뿐만 아니라 마크업을 완벽하게 제어할 수 있습니다.

### 🔧 주요 기능

- 기본 Markdown 및 [YFM](https://ydocs.tech) 구문 지원.
- ProseMirror 및 CodeMirror 엔진을 사용한 확장성.
- 최대 유연성을 위한 WYSIWYG 및 마크업 모드 작업 기능.

## 설치

```shell
npm install @gravity-ui/markdown-editor
```

### 필수 종속성

패키지 사용을 시작하려면 프로젝트에 다음이 설치되어 있어야 합니다: `@diplodoc/transform`, `@diplodoc/color-extension@^2.0.0`, `@diplodoc/notes-extension@^1.0.0`, `react`, `react-dom`, `@gravity-ui/uikit`, `@gravity-ui/components`, `@hello-pangea/dnd`, `@tanstack/react-virtual`, `react-virtualized-auto-sizer`, `react-window` 및 기타 몇 가지. 정확한 정보는 `package.json`의 `peerDependencies` 섹션을 확인하세요.

## 시작하기

markdown 에디터는 에디터 인스턴스를 생성하기 위한 React 훅과 뷰 렌더링을 위한 컴포넌트로 제공됩니다.\
스타일링 및 테마 설정은 [UIKit 문서](https://github.com/gravity-ui/uikit?tab=readme-ov-file#styles)를 참조하세요.

```tsx
import React from 'react';
import {useMarkdownEditor, MarkdownEditorView} from '@gravity-ui/markdown-editor';

function Editor({onSubmit}) {
  const editor = useMarkdownEditor({allowHTML: false});

  React.useEffect(() => {
    function submitHandler() {
      // 현재 콘텐츠를 markdown 마크업으로 직렬화
      const value = editor.getValue();
      onSubmit(value);
    }

    editor.on('submit', submitHandler);
    return () => {
      editor.off('submit', submitHandler);
    };
  }, [onSubmit]);

  return <MarkdownEditorView stickyToolbar autofocus editor={editor} />;
}
```
더 알아보기:
- [v16으로 마이그레이션](docs/migration-to-v16.md) — 주요 변경 사항 및 애플리케이션 업데이트 방법
- [Create React App에서 에디터 연결 방법](https://gravity-ui.github.io/markdown-editor/getting-started/create-react-app.html)
- [마크업 모드 미리보기 추가 방법](https://gravity-ui.github.io/markdown-editor/getting-started/preview.html)
- [HTML 확장 기능 추가 방법](https://gravity-ui.github.io/markdown-editor/extensions/html-block.html)
- [LaTeX 확장 기능 추가 방법](https://gravity-ui.github.io/markdown-editor/extensions/latex-extension.html)
- [Mermaid 확장 기능 추가 방법](https://gravity-ui.github.io/markdown-editor/extensions/mermaid-extension.html)
- [확장 기능 작성 방법](https://gravity-ui.github.io/markdown-editor/develop/extension-creation.html)
- [GPT 확장 기능 추가 방법](https://gravity-ui.github.io/markdown-editor/extensions/gpt.html)
- [Markdown에 텍스트 바인딩 확장 기능 추가 방법](https://gravity-ui.github.io/markdown-editor/develop/extension-with-popup.html)

### 개발

1. `.nvmrc` 파일에 지정된 버전의 Node.js 환경을 설치합니다. [NVM](https://github.com/nvm-sh/nvm) 또는 유사한 도구를 사용하는 것이 좋습니다.
2. `package.json`의 "packageManager" 속성에 지정된 버전의 [pnpm](https://pnpm.io/installation)을 설치합니다.
3. 종속성 설치: `pnpm i`
4. 스토리북 개발 서버 실행: `pnpm start`


### i18n

에디터 명령 및 플러그인은 UIKit에서 구성된 애플리케이션 언어를 사용합니다. 툴바 레이블과 슬래시 메뉴 검색도 이 언어를 공유합니다. UIKit 제공자가 `lang` 및 `fallbackLang`을 상속하도록 하거나, 제공자와 `configure`에 동일한 값을 전달하세요.

```ts
import {configure} from '@gravity-ui/uikit';

configure({lang: 'ru', fallbackLang: 'en'});
```

확장 기능 사전 등록 시 에디터 네임스페이스를 사용합니다.

```ts
import {NAMESPACE} from '@gravity-ui/markdown-editor/common';
import {addComponentKeysets} from '@gravity-ui/uikit/i18n';

import en from './en.json';
import ru from './ru.json';

const KEYSET = `${NAMESPACE}diagram`;
const t = addComponentKeysets({en, ru}, KEYSET);
```

React 컴포넌트에서 번역기의 `useTranslation()` 훅은 가장 가까운 제공자의 언어를 사용합니다.

### 기여

- [기여자 가이드라인](https://gravity-ui.github.io/markdown-editor/contributing.html)

## 라이선스

MIT 라이선스에 따라 배포됩니다. 자세한 내용은 [LICENSE](LICENSE.txt)를 참조하세요.

## AI 에이전트용

WYSIWYG 모드(ProseMirror)와 원시 마크업 모드(CodeMirror)를 결합한 React용 듀얼 모드 Markdown 에디터로, 기본 Markdown 및 YFM을 지원합니다.

### 언제 사용해야 할까요?

- 전환 가능한 시각적(WYSIWYG) 및 소스(마크업) 보기로 Markdown/YFM 콘텐츠 편집.
- 확장 가능한 에디터가 필요한 경우: ProseMirror/CodeMirror 엔진을 통한 사용자 지정 마크, 노드, 툴바 항목 및 확장 기능(HTML, LaTeX, Mermaid, GPT).
- 에디터 UI 렌더링: `useMarkdownEditor`로 인스턴스를 생성하고 `MarkdownEditorView`로 렌더링합니다.

### 언제 사용하지 않아야 할까요?

- 편집 없이 Markdown을 HTML로 읽기 전용 렌더링 — 대신 [`@diplodoc/transform`](https://github.com/diplodoc-platform/transform)으로 변환하고 출력을 렌더링합니다.
- 일반 여러 줄 텍스트 입력 — [`@gravity-ui/uikit`](https://github.com/gravity-ui/uikit)의 `TextArea`를 사용합니다.
- Markdown/YFM이 아닌 일반 텍스트 — 이 에디터는 Markdown 우선입니다.

### 일반적인 함정

- **훅과 뷰의 조합이며, 단일 컴포넌트가 아닙니다.** `useMarkdownEditor(...)`로 인스턴스를 생성하고, 이를 `<MarkdownEditorView editor={editor} />`에 전달하여 사용하세요. 직접 렌더링하는 `<MarkdownEditor>` 컴포넌트는 존재하지 않습니다.
- **제어된 `value` prop이 아닌, 인스턴스를 통해 값을 읽으세요.** Markdown으로 직렬화하려면 `editor.getValue()`를 호출하세요 (예: `submit` 이벤트 시). 에디터는 자체 상태를 관리합니다.
- **Peer dependencies가 필수입니다.** 프로젝트는 `@diplodoc/transform`, `@gravity-ui/uikit`, `@gravity-ui/components`, `react`, `react-dom`을 제공해야 합니다. `package.json`의 `peerDependencies`를 확인하세요.
- **스타일과 i18n은 uikit에서 가져옵니다.** UIKit에서 스타일과 애플리케이션 언어를 설정하세요.

## AI 에이전트용 문서

설치된 버전에 대한 에이전트가 읽을 수 있는 문서는 `node_modules/@gravity-ui/markdown-editor/build/docs/INDEX.md`에 있습니다.