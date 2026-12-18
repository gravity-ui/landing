![Markdown Editor](https://github.com/user-attachments/assets/0b4e5f65-54cf-475f-9c68-557a4e9edb46)

# @gravity-ui/markdown-editor &middot; [![npm package](https://img.shields.io/npm/v/@gravity-ui/markdown-editor)](https://www.npmjs.com/package/@gravity-ui/markdown-editor) [![CI](https://img.shields.io/github/actions/workflow/status/gravity-ui/markdown-editor/ci.yml?branch=main&label=CI)](https://github.com/gravity-ui/markdown-editor/actions/workflows/ci.yml?query=branch:main) [![Release](https://img.shields.io/github/actions/workflow/status/gravity-ui/markdown-editor/release.yml?branch=main&label=Release)](https://github.com/gravity-ui/markdown-editor/actions/workflows/release.yml?query=branch:main) [![storybook](https://img.shields.io/badge/Storybook-deployed-ff4685)](https://preview.gravity-ui.com/md-editor/)

## Markdown WYSIWYG およびマークアップエディター

MarkdownEditor は、WYSIWYG モードとマークアップモードを組み合わせた、Markdown を扱うための強力なツールです。これにより、便利なビジュアルモードでコンテンツを作成・編集できるだけでなく、マークアップを完全に制御することも可能です。

### 🔧 主な機能

- 基本的な Markdown および [YFM](https://ydocs.tech) 構文のサポート。
- ProseMirror および CodeMirror エンジンを使用した拡張性。
- 最大限の柔軟性を実現する WYSIWYG モードとマークアップモードでの作業能力。

## インストール

```shell
npm install @gravity-ui/markdown-editor
```

### 必須依存関係

パッケージの使用を開始するには、プロジェクトに以下のものがインストールされている必要があります: `@diplodoc/transform`, `@diplodoc/color-extension@^2.0.0`, `@diplodoc/notes-extension@^1.0.0`, `react`, `react-dom`, `@gravity-ui/uikit`, `@gravity-ui/components`, `@hello-pangea/dnd`, `@tanstack/react-virtual`, `react-virtualized-auto-sizer`, `react-window` など。正確な情報は `package.json` の `peerDependencies` セクションを参照してください。

## はじめに

Markdown エディターは、エディターインスタンスを作成するための React フックと、ビューをレンダリングするためのコンポーネントとして提供されます。
スタイリングとテーマの設定については、[UIKit ドキュメント](https://github.com/gravity-ui/uikit?tab=readme-ov-file#styles)を参照してください。

```tsx
import React from 'react';
import {useMarkdownEditor, MarkdownEditorView} from '@gravity-ui/markdown-editor';

function Editor({onSubmit}) {
  const editor = useMarkdownEditor({allowHTML: false});

  React.useEffect(() => {
    function submitHandler() {
      // 現在のコンテンツを Markdown マークアップにシリアライズ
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
さらに読む:
- [v16 への移行](docs/migration-to-v16.md) — 非互換な変更点とアプリケーションの更新方法
- [Create React App でのエディター接続方法](https://gravity-ui.github.io/markdown-editor/getting-started/create-react-app.html)
- [マークアップモードのプレビュー追加方法](https://gravity-ui.github.io/markdown-editor/getting-started/preview.html)
- [HTML 拡張機能の追加方法](https://gravity-ui.github.io/markdown-editor/extensions/html-block.html)
- [LaTeX 拡張機能の追加方法](https://gravity-ui.github.io/markdown-editor/extensions/latex-extension.html)
- [Mermaid 拡張機能の追加方法](https://gravity-ui.github.io/markdown-editor/extensions/mermaid-extension.html)
- [拡張機能の作成方法](https://gravity-ui.github.io/markdown-editor/develop/extension-creation.html)
- [GPT 拡張機能の追加方法](https://gravity-ui.github.io/markdown-editor/extensions/gpt.html)
- [Markdown でのテキストバインディング拡張機能の追加方法](https://gravity-ui.github.io/markdown-editor/develop/extension-with-popup.html)

### 開発

1. `.nvmrc` ファイルで指定されたバージョンの Node.js 環境をインストールします。[NVM](https://github.com/nvm-sh/nvm) または類似のツールを使用することをお勧めします。
2. `package.json` の "packageManager" プロパティで指定されたバージョンの [pnpm](https://pnpm.io/installation) をインストールします。
3. 依存関係のインストール: `pnpm i`
4. Storybook 開発サーバーの実行: `pnpm start`


### i18n

エディターのコマンドとプラグインは、UIKit で設定されたアプリケーション言語を使用します。ツールバーのラベルとスラッシュメニューの検索もこの言語を共有します。UIKit プロバイダーが `lang` と `fallbackLang` を継承するようにするか、プロバイダーと `configure` に同じ値を渡してください。

```ts
import {configure} from '@gravity-ui/uikit';

configure({lang: 'ru', fallbackLang: 'en'});
```

拡張機能辞書を登録する際に、エディターの名前空間を使用します。

```ts
import {NAMESPACE} from '@gravity-ui/markdown-editor/common';
import {addComponentKeysets} from '@gravity-ui/uikit/i18n';

import en from './en.json';
import ru from './ru.json';

const KEYSET = `${NAMESPACE}diagram`;
const t = addComponentKeysets({en, ru}, KEYSET);
```

React コンポーネントでは、翻訳者の `useTranslation()` フックは、最も近いプロバイダーの言語を使用します。

### 貢献

- [コントリビューターガイドライン](https://gravity-ui.github.io/markdown-editor/contributing.html)

## ライセンス

MIT ライセンスの下で配布されています。詳細については [LICENSE](LICENSE.txt) を参照してください。

## AI エージェント向け

WYSIWYG モード (ProseMirror) と生のマークアップモード (CodeMirror) を組み合わせた、React 用のデュアルモード Markdown エディターで、基本的な Markdown と YFM をサポートしています。

### 使用する場合

- 切り替え可能なビジュアル (WYSIWYG) およびソース (マークアップ) 表示で Markdown/YFM コンテンツを編集する場合。
- 拡張可能なエディターが必要な場合: ProseMirror/CodeMirror エンジンを介したカスタムマーク、ノード、ツールバーアイテム、および拡張機能 (HTML、LaTeX、Mermaid、GPT)。
- エディター UI のレンダリング: `useMarkdownEditor` でインスタンスを作成し、`MarkdownEditorView` でレンダリングします。

### 使用しない場合

- Markdown を HTML に読み取り専用でレンダリングする場合 — その場合は [`@diplodoc/transform`](https://github.com/diplodoc-platform/transform) で変換して出力をレンダリングしてください。
- 単純な複数行テキスト入力 — [`@gravity-ui/uikit`](https://github.com/gravity-ui/uikit) の `TextArea` を使用してください。
- Markdown/YFM ではないリッチテキスト — このエディターは Markdown ファーストです。

### よくある落とし穴

- **フックとビューの組み合わせであり、単一のコンポーネントではありません。** `useMarkdownEditor(...)` でインスタンスを作成し、それを `<MarkdownEditorView editor={editor} />` に渡して使用します。直接レンダリングする単一の `<MarkdownEditor>` コンポーネントはありません。
- **値はインスタンス経由で取得し、制御された `value` プロップは使用しません。** Markdown にシリアライズするには、`editor.getValue()` を呼び出します（例: `submit` イベント時）。エディターは自身の状態を管理します。
- **ピア依存関係が必要です。** プロジェクトには `@diplodoc/transform`, `@gravity-ui/uikit`, `@gravity-ui/components`, `react`, `react-dom` が必要です。`package.json` の `peerDependencies` を確認してください。
- **スタイルと i18n は uikit から提供されます。** UIKit でスタイルとアプリケーションの言語を設定してください。

## AI エージェント向けドキュメント

インストールされているバージョン向けの、AI エージェントが読み取れるドキュメントは `node_modules/@gravity-ui/markdown-editor/build/docs/INDEX.md` にあります。