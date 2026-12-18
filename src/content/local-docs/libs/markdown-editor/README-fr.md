![Markdown Editor](https://github.com/user-attachments/assets/0b4e5f65-54cf-475f-9c68-557a4e9edb46)

# @gravity-ui/markdown-editor &middot; [![npm package](https://img.shields.io/npm/v/@gravity-ui/markdown-editor)](https://www.npmjs.com/package/@gravity-ui/markdown-editor) [![CI](https://img.shields.io/github/actions/workflow/status/gravity-ui/markdown-editor/ci.yml?branch=main&label=CI)](https://github.com/gravity-ui/markdown-editor/actions/workflows/ci.yml?query=branch:main) [![Release](https://img.shields.io/github/actions/workflow/status/gravity-ui/markdown-editor/release.yml?branch=main&label=Release)](https://github.com/gravity-ui/markdown-editor/actions/workflows/release.yml?query=branch:main) [![storybook](https://img.shields.io/badge/Storybook-deployed-ff4685)](https://preview.gravity-ui.com/md-editor/)

## Éditeur Markdown WYSIWYG et de balisage

MarkdownEditor est un outil puissant pour travailler avec Markdown, qui combine les modes WYSIWYG (What You See Is What You Get) et Markup. Cela signifie que vous pouvez créer et modifier du contenu dans un mode visuel pratique, tout en ayant un contrôle total sur le balisage.

### 🔧 Fonctionnalités principales

- Prise en charge de la syntaxe Markdown de base et de [YFM](https://ydocs.tech).
- Extensibilité grâce à l'utilisation des moteurs ProseMirror et CodeMirror.
- Possibilité de travailler en modes WYSIWYG et Markup pour une flexibilité maximale.

## Installation

```shell
npm install @gravity-ui/markdown-editor
```

### Dépendances requises

Veuillez noter que pour commencer à utiliser le package, votre projet doit également avoir installé les éléments suivants : `@diplodoc/transform`, `@diplodoc/color-extension@^2.0.0`, `@diplodoc/notes-extension@^1.0.0`, `react`, `react-dom`, `@gravity-ui/uikit`, `@gravity-ui/components`, `@hello-pangea/dnd`, `@tanstack/react-virtual`, `react-virtualized-auto-sizer`, `react-window` et quelques autres. Consultez la section `peerDependencies` de `package.json` pour des informations précises.

## Démarrage

L'éditeur Markdown est fourni sous forme de hook React pour créer une instance de l'éditeur et d'un composant pour le rendu de la vue.
Pour configurer le style et le thème, consultez la [documentation UIKit](https://github.com/gravity-ui/uikit?tab=readme-ov-file#styles).

```tsx
import React from 'react';
import {useMarkdownEditor, MarkdownEditorView} from '@gravity-ui/markdown-editor';

function Editor({onSubmit}) {
  const editor = useMarkdownEditor({allowHTML: false});

  React.useEffect(() => {
    function submitHandler() {
      // Sérialiser le contenu actuel en balisage markdown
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
En savoir plus :
- [Migration vers la v16](docs/migration-to-v16.md) — changements majeurs et comment mettre à jour votre application
- [Comment connecter l'éditeur dans Create React App](https://gravity-ui.github.io/markdown-editor/getting-started/create-react-app.html)
- [Comment ajouter un aperçu pour le mode balisage](https://gravity-ui.github.io/markdown-editor/getting-started/preview.html)
- [Comment ajouter une extension HTML](https://gravity-ui.github.io/markdown-editor/extensions/html-block.html)
- [Comment ajouter une extension LaTeX](https://gravity-ui.github.io/markdown-editor/extensions/latex-extension.html)
- [Comment ajouter une extension Mermaid](https://gravity-ui.github.io/markdown-editor/extensions/mermaid-extension.html)
- [Comment écrire une extension](https://gravity-ui.github.io/markdown-editor/develop/extension-creation.html)
- [Comment ajouter une extension GPT](https://gravity-ui.github.io/markdown-editor/extensions/gpt.html)
- [Comment ajouter une liaison de texte en markdown](https://gravity-ui.github.io/markdown-editor/develop/extension-with-popup.html)

### Développement

1. Installez l'environnement Node.js, la version est spécifiée dans le fichier `.nvmrc`. Nous recommandons d'utiliser [NVM](https://github.com/nvm-sh/nvm) ou un outil similaire.
2. Installez [pnpm](https://pnpm.io/installation), la version est spécifiée dans la propriété "packageManager" de `package.json`.
3. Installez les dépendances : `pnpm i`
4. Lancez le serveur de développement Storybook : `pnpm start`


### i18n

Les commandes et les plugins de l'éditeur utilisent la langue de l'application configurée dans UIKit. Les étiquettes de la barre d'outils et la recherche du menu slash partagent cette langue. Laissez le fournisseur UIKit hériter de `lang` et `fallbackLang`, ou passez les mêmes valeurs au fournisseur et à `configure`.

```ts
import {configure} from '@gravity-ui/uikit';

configure({lang: 'ru', fallbackLang: 'en'});
```

Utilisez l'espace de noms de l'éditeur lors de l'enregistrement d'un jeu de clés d'extension.

```ts
import {NAMESPACE} from '@gravity-ui/markdown-editor/common';
import {addComponentKeysets} from '@gravity-ui/uikit/i18n';

import en from './en.json';
import ru from './ru.json';

const KEYSET = `${NAMESPACE}diagram`;
const t = addComponentKeysets({en, ru}, KEYSET);
```

Dans les composants React, le hook `useTranslation()` du traducteur utilise la langue du fournisseur le plus proche.

### Contribution

- [Directives pour les contributeurs](https://gravity-ui.github.io/markdown-editor/contributing.html)

## Licence

Distribué sous la licence MIT. Voir [LICENSE](LICENSE.txt) pour les détails.

## Pour les agents IA

Un éditeur Markdown à double mode pour React qui combine un mode WYSIWYG (ProseMirror) et un mode balisage brut (CodeMirror), avec prise en charge de Markdown de base et de YFM.

### Quand l'utiliser

- Édition de contenu Markdown/YFM avec une vue visuelle (WYSIWYG) et source (balisage) commutable.
- Vous avez besoin d'un éditeur extensible : marques, nœuds, éléments de barre d'outils et extensions personnalisés (HTML, LaTeX, Mermaid, GPT) via les moteurs ProseMirror/CodeMirror.
- Rendu de l'interface utilisateur de l'éditeur : créez l'instance avec `useMarkdownEditor` et rendez-la avec `MarkdownEditorView`.

### Quand ne pas l'utiliser

- Rendu en lecture seule de Markdown vers HTML sans édition — transformez-le avec [`@diplodoc/transform`](https://github.com/diplodoc-platform/transform) et rendez la sortie à la place.
- Saisie de texte brut multiligne — utilisez `TextArea` de [`@gravity-ui/uikit`](https://github.com/gravity-ui/uikit).
- Texte riche qui n'est pas Markdown/YFM — cet éditeur est axé sur Markdown.

### Pièges courants

- **C'est un hook et une vue, pas un seul composant.** Créez l'instance avec `useMarkdownEditor(...)` et passez-la à `<MarkdownEditorView editor={editor} />` ; il n'y a pas de `<MarkdownEditor>` unique que vous rendriez directement.
- **Lisez la valeur via l'instance, pas une prop `value` contrôlée.** Appelez `editor.getValue()` (par exemple, lors de l'événement `submit`) pour sérialiser en Markdown ; l'éditeur gère son propre état.
- **Les dépendances pairées sont requises.** Votre projet doit fournir `@diplodoc/transform`, `@gravity-ui/uikit`, `@gravity-ui/components`, `react` et `react-dom` — vérifiez les `peerDependencies` dans `package.json`.
- **Les styles et l'i18n proviennent de uikit.** Configurez les styles et la langue de l'application dans UIKit.

## Documentation pour les agents IA

La documentation lisible par les agents pour la version installée se trouve dans `node_modules/@gravity-ui/markdown-editor/build/docs/INDEX.md`.