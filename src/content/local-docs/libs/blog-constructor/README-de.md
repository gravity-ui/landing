# @gravity-ui/blog-constructor &middot; [![npm package](https://img.shields.io/npm/v/@gravity-ui/blog-constructor)](https://www.npmjs.com/package/@gravity-ui/blog-constructor) [![CI](https://img.shields.io/github/actions/workflow/status/gravity-ui/blog-constructor/ci.yml?branch=main&label=CI)](https://github.com/gravity-ui/blog-constructor/actions/workflows/ci.yml?query=branch:main) [![CI](https://img.shields.io/github/actions/workflow/status/gravity-ui/blog-constructor/release.yml?branch=main&label=Release)](https://github.com/gravity-ui/blog-constructor/actions/workflows/release.yml?query=branch:main) [![storybook](https://img.shields.io/badge/Storybook-deployed-ff4685)](https://preview.gravity-ui.com/blog-constructor/)

## Installation

Benötigt Node.js 24+, npm 11.5.1+, React 18 oder 19, UIKit 8, Page Constructor 9 und Diplodoc Transform 5. Siehe [die Migrationsanleitung](./MIGRATION.md).

```shell
npm install @gravity-ui/blog-constructor
```

## Blog-Constructor

`Blog-constructor` ist eine Bibliothek, die auf der [Page-constructor](https://github.com/gravity-ui/page-constructor)-Bibliothek basiert und zur Erstellung von Webseiten im Blog-Format dient. Blog-constructor verwendet die [`custom`](https://github.com/gravity-ui/page-constructor#custom-blocks)-Prop von page-constructor, um die für den Blog benötigten Komponenten hinzuzufügen.

### Dokumentation - [Storybook](https://preview.gravity-ui.com/blog-constructor/)

### Erste Schritte

Der Blog-constructor verfügt sowohl über Client- als auch über Serverkomponenten zum Importieren. Die Blog-Seiten werden als React-Komponente importiert. Um sicherzustellen, dass sie ordnungsgemäß funktioniert, umschließen Sie sie mit `BlogConstructorProvider`:

```jsx
import {Provider} from '@gravity-ui/uikit';
import {BlogPage, BlogConstructorProvider} from '@gravity-ui/blog-constructor';

// Haupt-Blogseite
<Provider>
  <BlogConstructorProvider {...providerProps}>
    <BlogPage
      content={content}
      posts={posts}
      filters={filters}
      getPosts={handleGetPosts}
      settings={settings}
    />
  </BlogConstructorProvider>
</Provider>

---

import {Provider} from '@gravity-ui/uikit';
import {BlogPostPage, BlogConstructorProvider} from '@gravity-ui/blog-constructor';

// Beitragsseite
<Provider>
  <BlogConstructorProvider {...providerProps}>
    <BlogPostPage
      content={content}
      post={post}
      suggestedPosts={suggestedPosts}
      settings={settings}
      shareOptions={shareOptions}
    />
  </BlogConstructorProvider>
</Provider>

```

Dokumentation zu [providerProps](./src/constructor/README.md).

Außerdem verfügt der Blog-constructor über Serverkomponenten, die Ihnen bei der Transformation Ihrer Daten helfen, falls erforderlich:

```jsx
import {
  transformPost,
  sanitizeMeta,
  createReadableContent,
  transformPageContent,
} from '@gravity-ui/blog-constructor/server';
```

Der `blog-constructor` ist eine `uikit-basierte` Bibliothek, und wir verwenden eine Instanz von `i18n` aus uikit. Um die Internationalisierung einzurichten, müssen Sie lediglich `configure` von uikit verwenden:

```typescript
import {configure} from '@gravity-ui/uikit';

configure({
  lang: 'ru',
});
```

## Entwicklung

```bash
npm ci
npm run dev
```