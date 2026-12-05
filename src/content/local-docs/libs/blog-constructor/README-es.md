# @gravity-ui/blog-constructor &middot; [![npm package](https://img.shields.io/npm/v/@gravity-ui/blog-constructor)](https://www.npmjs.com/package/@gravity-ui/blog-constructor) [![CI](https://img.shields.io/github/actions/workflow/status/gravity-ui/blog-constructor/ci.yml?branch=main&label=CI)](https://github.com/gravity-ui/blog-constructor/actions/workflows/ci.yml?query=branch:main) [![CI](https://img.shields.io/github/actions/workflow/status/gravity-ui/blog-constructor/release.yml?branch=main&label=Release)](https://github.com/gravity-ui/blog-constructor/actions/workflows/release.yml?query=branch:main) [![storybook](https://img.shields.io/badge/Storybook-deployed-ff4685)](https://preview.gravity-ui.com/blog-constructor/)

## Instalación

Requiere Node.js 24+, npm 11.5.1+, React 18 o 19, UIKit 8, Page Constructor 9 y Diplodoc Transform 5. Consulta [la guía de migración](./MIGRATION.md).

```shell
npm install @gravity-ui/blog-constructor
```

## Blog-constructor

`Blog-constructor` es una biblioteca basada en [Page-constructor](https://github.com/gravity-ui/page-constructor) para crear páginas web con formato de blog. Blog-constructor utiliza la propiedad [`custom`](https://github.com/gravity-ui/page-constructor#custom-blocks) de page-constructor para añadir los componentes necesarios para el blog.

### Documentación - [storybook](https://preview.gravity-ui.com/blog-constructor/)

### Primeros pasos

El blog-constructor tiene componentes tanto para el cliente como para el servidor para importar. Las páginas del blog se importan como un componente React. Para asegurarte de que funciona correctamente, envuélvelo en `BlogConstructorProvider`:

```jsx
import {Provider} from '@gravity-ui/uikit';
import {BlogPage, BlogConstructorProvider} from '@gravity-ui/blog-constructor';

// Página principal del blog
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

// Página de entrada del blog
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

Documentación sobre [providerProps](./src/constructor/README.md).

Además, blog-constructor tiene componentes de servidor para ayudarte a transformar tus datos si lo necesitas.

```jsx
import {
  transformPost,
  sanitizeMeta,
  createReadableContent,
  transformPageContent,
} from '@gravity-ui/blog-constructor/server';
```

El `blog-constructor` es una biblioteca basada en `uikit`, y utilizamos una instancia de `i18n` de uikit. Para configurar la internacionalización, solo necesitas usar `configure` de uikit:

```typescript
import {configure} from '@gravity-ui/uikit';

configure({
  lang: 'ru',
});
```

## Desarrollo

```bash
npm ci
npm run dev
```