# @gravity-ui/blog-constructor &middot; [![npm package](https://img.shields.io/npm/v/@gravity-ui/blog-constructor)](https://www.npmjs.com/package/@gravity-ui/blog-constructor) [![CI](https://img.shields.io/github/actions/workflow/status/gravity-ui/blog-constructor/ci.yml?branch=main&label=CI)](https://github.com/gravity-ui/blog-constructor/actions/workflows/ci.yml?query=branch:main) [![CI](https://img.shields.io/github/actions/workflow/status/gravity-ui/blog-constructor/release.yml?branch=main&label=Release)](https://github.com/gravity-ui/blog-constructor/actions/workflows/release.yml?query=branch:main) [![storybook](https://img.shields.io/badge/Storybook-deployed-ff4685)](https://preview.gravity-ui.com/blog-constructor/)

## 安装

需要 Node.js 24+、npm 11.5.1+、React 18 或 19、UIKit 8、Page Constructor 9 和 Diplodoc Transform 5。请参阅[迁移指南](./MIGRATION.md)。

```shell
npm install @gravity-ui/blog-constructor
```

## Blog-constructor

`Blog-constructor` 是一个基于 [Page-constructor](https://github.com/gravity-ui/page-constructor) 库创建博客格式网页的库。Blog-constructor 使用 page-constructor 的 [`custom`](https://github.com/gravity-ui/page-constructor#custom-blocks) 属性来添加博客所需的组件。

### 文档 - [storybook](https://preview.gravity-ui.com/blog-constructor/)

### 入门

blog-constructor 同时提供客户端组件和服务器组件供导入。博客页面作为 React 组件导入。为了确保其正常运行，请将其包装在 `BlogConstructorProvider` 中：

```jsx
import {Provider} from '@gravity-ui/uikit';
import {BlogPage, BlogConstructorProvider} from '@gravity-ui/blog-constructor';

// 主博客页面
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

// 文章页面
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

关于 [providerProps](./src/constructor/README.md) 的文档。

此外，blog-constructor 还提供了服务器组件，以帮助您在需要时转换数据。

```jsx
import {
  transformPost,
  sanitizeMeta,
  createReadableContent,
  transformPageContent,
} from '@gravity-ui/blog-constructor/server';
```

`blog-constructor` 是一个 `uikit-based` 库，我们使用 uikit 的 `i18n` 实例。要设置国际化，只需使用 uikit 的 `configure` 函数即可：

```typescript
import {configure} from '@gravity-ui/uikit';

configure({
  lang: 'ru',
});
```

## 开发

```bash
npm ci
npm run dev
```