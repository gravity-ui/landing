![Markdown Editor](https://github.com/user-attachments/assets/0b4e5f65-54cf-475f-9c68-557a4e9edb46)

# @gravity-ui/markdown-editor &middot; [![npm package](https://img.shields.io/npm/v/@gravity-ui/markdown-editor)](https://www.npmjs.com/package/@gravity-ui/markdown-editor) [![CI](https://img.shields.io/github/actions/workflow/status/gravity-ui/markdown-editor/ci.yml?branch=main&label=CI)](https://github.com/gravity-ui/markdown-editor/actions/workflows/ci.yml?query=branch:main) [![Release](https://img.shields.io/github/actions/workflow/status/gravity-ui/markdown-editor/release.yml?branch=main&label=Release)](https://github.com/gravity-ui/markdown-editor/actions/workflows/release.yml?query=branch:main) [![storybook](https://img.shields.io/badge/Storybook-deployed-ff4685)](https://preview.gravity-ui.com/md-editor/)

## Markdown wysiwyg and markup editor

MarkdownEditor 是一个强大的 Markdown 编辑工具，它结合了所见即所得 (WYSIWYG) 和标记 (Markup) 两种模式。这意味着您可以在便捷的可视化模式下创建和编辑内容，同时也能完全控制标记。

### 🔧 主要功能

- 支持基础 Markdown 和 [YFM](https://ydocs.tech) 语法。
- 通过 ProseMirror 和 CodeMirror 引擎实现可扩展性。
- 支持 WYSIWYG 和 Markup 模式，以实现最大的灵活性。

## 安装

```shell
npm install @gravity-ui/markdown-editor
```

### 所需依赖

请注意，要开始使用此包，您的项目还必须安装以下依赖：`@diplodoc/transform`, `@diplodoc/color-extension@^2.0.0`, `@diplodoc/notes-extension@^1.0.0`, `react`, `react-dom`, `@gravity-ui/uikit`, `@gravity-ui/components`, `@hello-pangea/dnd`, `@tanstack/react-virtual`, `react-virtualized-auto-sizer`, `react-window` 以及其他一些。请查看 `package.json` 的 `peerDependencies` 部分以获取准确信息。

## 入门

Markdown 编辑器提供了一个 React Hook 来创建编辑器实例，以及一个用于渲染视图的组件。
要设置样式和主题，请参阅 [UIKit 文档](https://github.com/gravity-ui/uikit?tab=readme-ov-file#styles)。

```tsx
import React from 'react';
import {useMarkdownEditor, MarkdownEditorView} from '@gravity-ui/markdown-editor';

function Editor({onSubmit}) {
  const editor = useMarkdownEditor({allowHTML: false});

  React.useEffect(() => {
    function submitHandler() {
      // 将当前内容序列化为 markdown 标记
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
了解更多：
- [迁移到 v16](docs/migration-to-v16.md) — 破坏性变更及如何更新您的应用程序
- [如何在 Create React App 中集成编辑器](https://gravity-ui.github.io/markdown-editor/getting-started/create-react-app.html)
- [如何为标记模式添加预览](https://gravity-ui.github.io/markdown-editor/getting-started/preview.html)
- [如何添加 HTML 扩展](https://gravity-ui.github.io/markdown-editor/extensions/html-block.html)
- [如何添加 Latex 扩展](https://gravity-ui.github.io/markdown-editor/extensions/latex-extension.html)
- [如何添加 Mermaid 扩展](https://gravity-ui.github.io/markdown-editor/extensions/mermaid-extension.html)
- [如何编写扩展](https://gravity-ui.github.io/markdown-editor/develop/extension-creation.html)
- [如何添加 GPT 扩展](https://gravity-ui.github.io/markdown-editor/extensions/gpt.html)
- [如何在 markdown 中添加文本绑定扩展](https://gravity-ui.github.io/markdown-editor/develop/extension-with-popup.html)

### 开发

1. 安装 Nodejs 环境，版本在 `.nvmrc` 文件中指定。我们推荐使用 [NVM](https://github.com/nvm-sh/nvm) 或类似工具。
2. 安装 [pnpm](https://pnpm.io/installation)，版本在 `package.json` 的 "packageManager" 属性中指定。
3. 安装依赖：`pnpm i`
4. 运行 storybook 开发服务器：`pnpm start`


### i18n

编辑器命令和插件使用 UIKit 中配置的应用程序语言。工具栏标签和斜杠菜单搜索共享此语言。让 UIKit provider 继承 `lang` 和 `fallbackLang`，或者将相同的值传递给 provider 和 `configure`。

```ts
import {configure} from '@gravity-ui/uikit';

configure({lang: 'ru', fallbackLang: 'en'});
```

在注册扩展词典时，请使用编辑器命名空间。

```ts
import {NAMESPACE} from '@gravity-ui/markdown-editor/common';
import {addComponentKeysets} from '@gravity-ui/uikit/i18n';

import en from './en.json';
import ru from './ru.json';

const KEYSET = `${NAMESPACE}diagram`;
const t = addComponentKeysets({en, ru}, KEYSET);
```

在 React 组件中，翻译器的 `useTranslation()` hook 使用最近的 provider 的语言。

### 贡献

- [贡献者指南](https://gravity-ui.github.io/markdown-editor/contributing.html)

## 许可证

在 MIT 许可证下分发。详情请参阅 [LICENSE](LICENSE.txt)。

## 致 AI 代理

一个用于 React 的双模式 Markdown 编辑器，它结合了所见即所得模式 (ProseMirror) 和原始标记模式 (CodeMirror)，并支持基础 Markdown 和 YFM。

### 何时使用

- 编辑具有可切换可视化 (WYSIWYG) 和源代码 (标记) 视图的 Markdown/YFM 内容。
- 您需要一个可扩展的编辑器：通过 ProseMirror/CodeMirror 引擎实现自定义标记、节点、工具栏项和扩展 (HTML, LaTeX, Mermaid, GPT)。
- 渲染编辑器 UI：使用 `useMarkdownEditor` 创建实例，并使用 `MarkdownEditorView` 进行渲染。

### 何时避免使用

- 只读渲染 Markdown 到 HTML 而无需编辑 — 使用 [`@diplodoc/transform`](https://github.com/diplodoc-platform/transform) 进行转换并渲染输出。
- 纯多行文本输入 — 使用 [`@gravity-ui/uikit`](https://github.com/gravity-ui/uikit) 中的 `TextArea`。
- 非 Markdown/YFM 的富文本 — 此编辑器以 Markdown 为主。

### 常见陷阱

- **这是一个 hook 加上一个视图，而不是一个组件。** 使用 `useMarkdownEditor(...)` 创建实例，然后将其传递给 `<MarkdownEditorView editor={editor} />`；没有可以直接渲染的单个 `<MarkdownEditor>` 组件。
- **通过实例读取值，而不是受控的 `value` prop。** 调用 `editor.getValue()`（例如在 `submit` 事件上）来序列化为 Markdown；编辑器管理自己的状态。
- **需要对等依赖。** 您的项目必须提供 `@diplodoc/transform`、`@gravity-ui/uikit`、`@gravity-ui/components`、`react` 和 `react-dom` — 请检查 `package.json` 中的 `peerDependencies`。
- **样式和国际化来自 uikit。** 在 UIKit 中配置样式和应用程序语言。

## AI 代理文档

已安装版本的面向 AI 代理的文档位于 `node_modules/@gravity-ui/markdown-editor/build/docs/INDEX.md`。