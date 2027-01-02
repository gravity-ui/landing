# @gravity-ui/blog-constructor &middot; [![npm package](https://img.shields.io/npm/v/@gravity-ui/blog-constructor)](https://www.npmjs.com/package/@gravity-ui/blog-constructor) [![CI](https://img.shields.io/github/actions/workflow/status/gravity-ui/blog-constructor/ci.yml?branch=main&label=CI)](https://github.com/gravity-ui/blog-constructor/actions/workflows/ci.yml?query=branch:main) [![CI](https://img.shields.io/github/actions/workflow/status/gravity-ui/blog-constructor/release.yml?branch=main&label=Release)](https://github.com/gravity-ui/blog-constructor/actions/workflows/release.yml?query=branch:main) [![storybook](https://img.shields.io/badge/Storybook-deployed-ff4685)](https://preview.gravity-ui.com/blog-constructor/)

## Install

Requires Node.js 24+, npm 11.5.1+, React 18 or 19, UIKit 8, Page Constructor 9, and Diplodoc Transform 5. See [the migration guide](./MIGRATION.md).

```shell
npm install @gravity-ui/blog-constructor
```

## Blog-constructor

`Blog-constructor` is a library based on the [Page-constructor](https://github.com/gravity-ui/page-constructor) library for creating blog format web pages. Blog-constructor uses the [`custom`](https://github.com/gravity-ui/page-constructor#custom-blocks) prop from page-constructor to add the components needed for the blog.

### Documentation - [storybook](https://preview.gravity-ui.com/blog-constructor/)

### Getting started

The blog-constructor has both client components and server components for import. The blog pages is imported as a React component. To make sure it runs properly, wrap it in `BlogConstructorProvider`:

```jsx
import {Provider} from '@gravity-ui/uikit';
import {BlogPage, BlogConstructorProvider} from '@gravity-ui/blog-constructor';

// Main blog page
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

// Post page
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

Documentation about [providerProps](./src/constructor/README.md).

Also blog-constructor have server components to help you transform your data if you need

```jsx
import {
  transformPost,
  sanitizeMeta,
  createReadableContent,
  transformPageContent,
} from '@gravity-ui/blog-constructor/server';
```

The `blog-constructor` is a `uikit-based` library, and we use an instance of `i18n` from uikit. To set up internationalization, you just need to use the `configure` from uikit:

```typescript
import {configure} from '@gravity-ui/uikit';

configure({
  lang: 'ru',
});
```

## Collecting blog images for preloading

Pass `imagesPaths` to Page Constructor when collecting images from the final page content. The rules preserve the original `image` URLs for `blog-feed-block` and `blog-author-block`. Other blocks keep the default Page Constructor behavior.

```ts
import {imagesPaths} from '@gravity-ui/blog-constructor/server';
import {collectImages} from '@gravity-ui/page-constructor/server';

const images = collectImages(content, {
  limit: 3,
  customPaths: imagesPaths,
});
```

## Development

```bash
npm ci
npm run dev
```
