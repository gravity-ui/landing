![Markdown Editor](https://github.com/user-attachments/assets/0b4e5f65-54cf-475f-9c68-557a4e9edb46)

# @gravity-ui/markdown-editor &middot; [![npm package](https://img.shields.io/npm/v/@gravity-ui/markdown-editor)](https://www.npmjs.com/package/@gravity-ui/markdown-editor) [![CI](https://img.shields.io/github/actions/workflow/status/gravity-ui/markdown-editor/ci.yml?branch=main&label=CI)](https://github.com/gravity-ui/markdown-editor/actions/workflows/ci.yml?query=branch:main) [![Release](https://img.shields.io/github/actions/workflow/status/gravity-ui/markdown-editor/release.yml?branch=main&label=Release)](https://github.com/gravity-ui/markdown-editor/actions/workflows/release.yml?query=branch:main) [![storybook](https://img.shields.io/badge/Storybook-deployed-ff4685)](https://preview.gravity-ui.com/md-editor/)

## Editor WYSIWYG e de marcação Markdown

O MarkdownEditor é uma ferramenta poderosa para trabalhar com Markdown, que combina os modos WYSIWYG (What You See Is What You Get) e de Marcação. Isso significa que você pode criar e editar conteúdo em um modo visual conveniente, além de ter controle total sobre a marcação.

### 🔧 Principais funcionalidades

- Suporte à sintaxe básica de Markdown e [YFM](https://ydocs.tech).
- Extensibilidade através do uso dos motores ProseMirror e CodeMirror.
- A capacidade de trabalhar nos modos WYSIWYG e de Marcação para máxima flexibilidade.

## Instalar

```shell
npm install @gravity-ui/markdown-editor
```

### Dependências necessárias

Por favor, note que para começar a usar o pacote, seu projeto também deve ter os seguintes itens instalados: `@diplodoc/transform`, `@diplodoc/color-extension@^2.0.0`, `@diplodoc/notes-extension@^1.0.0`, `react`, `react-dom`, `@gravity-ui/uikit`, `@gravity-ui/components`, `@hello-pangea/dnd`, `@tanstack/react-virtual`, `react-virtualized-auto-sizer`, `react-window` e alguns outros. Consulte a seção `peerDependencies` do `package.json` para obter informações precisas.

## Primeiros passos

O editor Markdown é fornecido como um hook React para criar uma instância do editor e um componente para renderizar a visualização. Para configurar estilos e temas, consulte a [documentação do UIKit](https://github.com/gravity-ui/uikit?tab=readme-ov-file#styles).

```tsx
import React from 'react';
import {useMarkdownEditor, MarkdownEditorView} from '@gravity-ui/markdown-editor';

function Editor({onSubmit}) {
  const editor = useMarkdownEditor({allowHTML: false});

  React.useEffect(() => {
    function submitHandler() {
      // Serializa o conteúdo atual para marcação markdown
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
Leia mais:
- [Migração para v16](docs/migration-to-v16.md) — alterações que quebram a compatibilidade e como atualizar sua aplicação
- [Como conectar o editor no Create React App](https://gravity-ui.github.io/markdown-editor/getting-started/create-react-app.html)
- [Como adicionar pré-visualização para o modo de marcação](https://gravity-ui.github.io/markdown-editor/getting-started/preview.html)
- [Como adicionar extensão HTML](https://gravity-ui.github.io/markdown-editor/extensions/html-block.html)
- [Como adicionar extensão LaTeX](https://gravity-ui.github.io/markdown-editor/extensions/latex-extension.html)
- [Como adicionar extensão Mermaid](https://gravity-ui.github.io/markdown-editor/extensions/mermaid-extension.html)
- [Como escrever uma extensão](https://gravity-ui.github.io/markdown-editor/develop/extension-creation.html)
- [Como adicionar extensão GPT](https://gravity-ui.github.io/markdown-editor/extensions/gpt.html)
- [Como adicionar extensão de vinculação de texto em markdown](https://gravity-ui.github.io/markdown-editor/develop/extension-with-popup.html)

### Desenvolvimento

1. Instale o ambiente Nodejs, a versão é especificada no arquivo `.nvmrc`. Recomendamos o uso de [NVM](https://github.com/nvm-sh/nvm) ou uma ferramenta similar.
2. Instale o [pnpm](https://pnpm.io/installation), a versão é especificada na propriedade "packageManager" do `package.json`.
3. Instale as dependências: `pnpm i`
4. Execute o servidor de desenvolvimento do storybook: `pnpm start`


### i18n

Os comandos e plugins do editor usam o idioma da aplicação configurado no UIKit. Os rótulos da barra de ferramentas e a pesquisa no menu de barra invertida compartilham este idioma. Deixe o provedor do UIKit herdar `lang` e `fallbackLang`, ou passe os mesmos valores para o provedor e para `configure`.

```ts
import {configure} from '@gravity-ui/uikit';

configure({lang: 'ru', fallbackLang: 'en'});
```

Use o namespace do editor ao registrar um dicionário de extensão.

```ts
import {NAMESPACE} from '@gravity-ui/markdown-editor/common';
import {addComponentKeysets} from '@gravity-ui/uikit/i18n';

import en from './en.json';
import ru from './ru.json';

const KEYSET = `${NAMESPACE}diagram`;
const t = addComponentKeysets({en, ru}, KEYSET);
```

Em componentes React, o hook `useTranslation()` do tradutor usa o idioma do provedor mais próximo.

### Contribuição

- [Diretrizes para Contribuidores](https://gravity-ui.github.io/markdown-editor/contributing.html)

## Licença

Distribuído sob a Licença MIT. Veja [LICENSE](LICENSE.txt) para detalhes.

## Para agentes de IA

Um editor Markdown de modo duplo para React que combina um modo WYSIWYG (ProseMirror) e um modo de marcação bruta (CodeMirror), com suporte para Markdown básico e YFM.

### Quando usar

- Edição de conteúdo Markdown/YFM com uma visualização alternável entre visual (WYSIWYG) e fonte (marcação).
- Você precisa de um editor extensível: marcas, nós, itens de barra de ferramentas e extensões personalizadas (HTML, LaTeX, Mermaid, GPT) através dos motores ProseMirror/CodeMirror.
- Renderização da interface do editor: crie a instância com `useMarkdownEditor` e renderize-a com `MarkdownEditorView`.

### Quando não usar

- Renderização somente leitura de Markdown para HTML sem edição — transforme-o com [`@diplodoc/transform`](https://github.com/diplodoc-platform/transform) e renderize a saída em vez disso.
- Entrada de texto simples com várias linhas — use `TextArea` de [`@gravity-ui/uikit`](https://github.com/gravity-ui/uikit).
- Texto rico que não é Markdown/YFM — este editor é focado em Markdown.

### Armadilhas comuns

- **É um hook mais uma view, não um único componente.** Crie a instância com `useMarkdownEditor(...)` e passe-a para `<MarkdownEditorView editor={editor} />`; não há um único `<MarkdownEditor>` que você renderiza diretamente.
- **Leia o valor através da instância, não de uma prop `value` controlada.** Chame `editor.getValue()` (por exemplo, no evento `submit`) para serializar para Markdown; o editor gerencia seu próprio estado.
- **Dependências de pares são obrigatórias.** Seu projeto deve fornecer `@diplodoc/transform`, `@gravity-ui/uikit`, `@gravity-ui/components`, `react` e `react-dom` — verifique as `peerDependencies` em `package.json`.
- **Estilos e i18n vêm do uikit.** Configure os estilos e o idioma do aplicativo no UIKit.

## Documentação para agentes de IA

A documentação legível por agente para a versão instalada está localizada em `node_modules/@gravity-ui/markdown-editor/build/docs/INDEX.md`.