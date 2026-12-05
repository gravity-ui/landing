# Data Source &middot; [![npm version](https://img.shields.io/npm/v/@gravity-ui/data-source?logo=npm&label=version)](https://www.npmjs.com/package/@gravity-ui/data-source) [![ci](https://img.shields.io/github/actions/workflow/status/gravity-ui/data-source/ci.yml?branch=main&label=ci&logo=github)](https://github.com/gravity-ui/data-source/actions/workflows/ci.yml?query=branch:main)

**Data Source** は、データ取得処理をラップするシンプルなライブラリです。[クリーンアーキテクチャ](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)における「ポート」のような位置づけです。ユースケースに応じて、データ取得処理の周辺をラップするためのラッパーを作成できます。**Data Source** は内部で [react-query](https://tanstack.com/query/latest) を使用しています。

## インストール

```bash
npm install @gravity-ui/data-source @tanstack/react-query
```

`@tanstack/react-query` はピア依存関係です。

## クイックスタート

### 1. DataManager のセットアップ

まず、アプリケーションで `DataManager` を作成し、提供します。

```tsx
import React from 'react';
import {ClientDataManager, DataSourceProvider} from '@gravity-ui/data-source';

const dataManager = new ClientDataManager({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5分
      retry: 3,
    },
    // ... その他の react-query オプション
  },
});

function App() {
  return (
    <DataSourceProvider dataManager={dataManager}>
      <YourApplication />
    </DataSourceProvider>
  );
}
```

### 2. エラータイプとラッパーの定義

エラーの型を定義し、デフォルトコンストラクタに基づいてデータソースのコンストラクタを作成します。

```ts
import {makePlainQueryDataSource as makePlainQueryDataSourceBase} from '@gravity-ui/data-source';

export interface ApiError {
  code: number;
  title: string;
  description?: string;
}

export const makePlainQueryDataSource = <TParams, TRequest, TResponse, TData, TError = ApiError>(
  config: Omit<PlainQueryDataSource<TParams, TRequest, TResponse, TData, TError>, 'type'>,
): PlainQueryDataSource<TParams, TRequest, TResponse, TData, TError> => {
  return makePlainQueryDataSourceBase(config);
};
```

### 3. カスタム DataLoader コンポーネントの作成

デフォルトの `DataLoader` コンポーネントに基づいて、ローディング状態とエラーの表示を定義します。

```tsx
import {
  DataLoader as DataLoaderBase,
  DataLoaderProps as DataLoaderPropsBase,
  ErrorViewProps,
} from '@gravity-ui/data-source';

export interface DataLoaderProps
  extends Omit<DataLoaderPropsBase<ApiError>, 'LoadingView' | 'ErrorView'> {
  LoadingView?: ComponentType;
  ErrorView?: ComponentType<ErrorViewProps<ApiError>>;
}

export const DataLoader: React.FC<DataLoaderProps> = ({
  LoadingView = YourLoader, // 独自のローダーコンポーネントを使用できます
  ErrorView = YourError, // 独自のカスタムエラーコンポーネントを使用できます
  ...restProps
}) => {
  return <DataLoaderBase LoadingView={LoadingView} ErrorView={ErrorView} {...restProps} />;
};
```

### 4. 最初のデータソースの定義

```ts
import {skipContext} from '@gravity-ui/data-source';

// API 関数
import {fetchUser} from './api';

export const userDataSource = makePlainQueryDataSource({
  // キーは一意である必要があります。データソース名の作成ヘルパーを作成することを検討してください。
  name: 'user',
  // skipContext は、関数の最初の 2 つのパラメータ (context と fetchContext) をスキップするためのヘルパーです。
  fetch: skipContext(fetchUser),
  // オプション: 高度なキャッシュ無効化のためのタグを生成します。
  tags: (params) => [`user:${params.userId}`, 'users'],
});
```

### 5. コンポーネントでの使用

```tsx
import {useQueryData} from '@gravity-ui/data-source';

export const UserProfile: React.FC<{userId: number}> = ({userId}) => {
  const {data, status, error, refetch} = useQueryData(userDataSource, {userId});

  return (
    <DataLoader status={status} error={error} errorAction={refetch}>
      {data && <UserCard user={data} />}
    </DataLoader>
  );
};
```

## コアコンセプト

### データソースの種類

このライブラリは、主に 2 種類のデータソースを提供します。

#### Plain Query Data Source

シンプルなリクエスト/レスポンスパターン向けです。

```ts
const userDataSource = makePlainQueryDataSource({
  name: 'user',
  fetch: skipContext(async (params: {userId: number}) => {
    const response = await fetch(`/api/users/${params.userId}`);
    return response.json();
  }),
});
```

#### Infinite Query Data Source

ページネーションや無限スクロール向けです。

```ts
const postsDataSource = makeInfiniteQueryDataSource({
  name: 'posts',
  fetch: skipContext(async (params: {page: number; limit: number}) => {
    const response = await fetch(`/api/posts?page=${params.page}&limit=${params.limit}`);
    return response.json();
  }),
  next: (lastPage, allPages) => {
    if (lastPage.hasNext) {
      return {page: allPages.length + 1, limit: 20};
    }
    return undefined;
  },
});
```

### ステータス管理

このライブラリは、クエリの状態を 3 つのシンプルなステータスに正規化します。

- `loading` - データ取得中。React Query の `isLoading` と同じです。
- `success` - データが利用可能（アイドル状態によりスキップされる場合があります）。
- `error` - データ取得に失敗しました。

### アイドル (idle) コンセプト

このライブラリは、クエリの実行をスキップするための特別な `idle` シンボルを提供します。

```ts
import {idle} from '@gravity-ui/data-source';

const UserProfile: React.FC<{userId?: number}> = ({userId}) => {
  // userId が未定義の場合、クエリは実行されません。
  const {data, status} = useQueryData(userDataSource, userId ? {userId} : idle);

  return (
    <DataLoader status={status} error={null}>
      {data && <UserCard user={data} />}
    </DataLoader>
  );
};
```

パラメータが `idle` と等しい場合：

- クエリは実行されません。
- ステータスは `success` のままです。
- データは `undefined` のままです。
- コンポーネントはローディングなしで安全にレンダリングできます。

**`idle` の利点:**

1. **型安全性** - TypeScript は条件付きパラメータの型を正しく推論します。
2. **パフォーマンス** - 不要なサーバーリクエストを回避します。
3. **ロジックの簡潔さ** - 追加の `enabled` 状態を管理する必要がありません。
4. **一貫性** - すべての条件付きクエリに対して統一されたアプローチを提供します。

これは、型安全性を維持しながら特定の条件下でのみデータをロードしたい条件付きクエリに特に役立ちます。

## API リファレンス

### データソースの作成

#### `makePlainQueryDataSource(config)`

シンプルなリクエスト/レスポンスパターン用のプレーンクエリデータソースを作成します。

```ts
const dataSource = makePlainQueryDataSource({
  name: 'unique-name',
  fetch: skipContext(fetchFunction),
  transformParams: (params) => transformedRequest,
  transformResponse: (response) => transformedData,
  tags: (params) => ['tag1', 'tag2'],
  options: {
    staleTime: 60000,
    retry: 3,
    // ... その他の react-query オプション
  },
});
```

**パラメータ:**

- `name` - データソースの一意な識別子
- `fetch` - 実際のデータ取得を実行する関数
- `transformParams` (オプション) - リクエスト前に入力パラメータを変換
- `transformResponse` (オプション) - レスポンスデータを変換
- `tags` (オプション) - 無効化のためのキャッシュタグを生成
- `options` (オプション) - React Query オプション

#### `makeInfiniteQueryDataSource(config)`

ページネーションおよび無限スクロールパターン用の無限クエリデータソースを作成します。

```ts
const infiniteDataSource = makeInfiniteQueryDataSource({
  name: 'infinite-data',
  fetch: skipContext(fetchFunction),
  next: (lastPage, allPages) => nextPageParam || undefined,
  prev: (firstPage, allPages) => prevPageParam || undefined,
  // ... その他のオプションは plain と同じ
});
```

**追加パラメータ:**

- `next` - 次のページパラメータを決定する関数
- `prev` (オプション) - 前のページパラメータを決定する関数

### React Hooks

#### `useQueryData(dataSource, params, options?)`

データソースでデータを取得するためのメインフックです。

```ts
const {data, status, error, refetch, ...rest} = useQueryData(
  userDataSource,
  {userId: 123},
  {
    enabled: true,
    refetchInterval: 30000,
  },
);
```

**返り値:**

- `data` - 取得されたデータ
- `status` - 現在のステータス ('loading' | 'success' | 'error')
- `error` - リクエストが失敗した場合のエラーオブジェクト
- `refetch` - データを手動で再取得する関数
- その他の React Query プロパティ

**リトライ間でエラーを表示し続ける:**

一度も解決されていないクエリにはデータがないため、React Query はリトライごとに `pending` にリセットし、エラーを破棄します。リフェッチ間隔、ウィンドウフォーカス、または再接続がある場合、エラービューは各リクエストの期間中ローディングビューに置き換えられ、画面が点滅します。リトライが新しい結果をもたらすまでエラーを表示するには、`keepPreviousError` を渡します。

```ts
const {status, error} = useQueryData(
  userDataSource,
  {userId: 123},
  {
    refetchInterval: 15000,
    keepPreviousError: true,
  },
);
```

すでにデータがあるクエリは影響を受けません。React Query はその状態をそのまま保持します。明示的な `refetch` は依然としてローディング状態を表示するため、ユーザーが要求したリトライは表示されたままになります。

記憶されたエラーは、マウントされたフックインスタンスに属します。クエリキャッシュには保存されず、フックがアンマウントされると失われます。したがって、リトライ中に再マウントするとローディングが表示される可能性があります。クエリキーが変更された場合にもクリアされます。

#### `useQueryResponses(responses)`

複数のクエリレスポンスを単一の状態に結合します。

```ts
const user = useQueryData(userDataSource, {userId});
const posts = useQueryData(postsDataSource, {userId});

const {status, error, refetch, refetchErrored} = useQueryResponses([user, posts]);
```

**返り値:**

- `status` - すべてのクエリの結合されたステータス
- `error` - 最初に発生したエラー
- `refetch` - すべてのクエリを再取得する関数
- `refetchErrored` - エラーが発生したクエリのみを再取得する関数

#### `useRefetchAll(states)`

複数のクエリを再取得するコールバックを作成します。

```ts
const refetchAll = useRefetchAll([user, posts, comments]);
// refetchAll() はすべてのクエリの再取得をトリガーします
```

#### `useRefetchErrored(states)`

エラーが発生したクエリのみを再取得するコールバックを作成します。

```ts
const refetchErrored = useRefetchErrored([user, posts, comments]);
// refetchErrored() はエラーが発生したクエリのみを再取得します
```

#### `useDataManager()`

コンテキストから DataManager を返します。

```ts
const dataManager = useDataManager();
await dataManager.invalidateTag('users');
```

#### `useQueryContext()`

クエリコンテキストを返します (react-query に基づいたカスタムデータフックの構築用)。

### React Components

#### `<DataLoader />`

ローディング状態とエラーを処理するためのコンポーネントです。

```tsx
<DataLoader
  status={status}
  error={error}
  errorAction={refetch}
  LoadingView={SpinnerComponent}
  ErrorView={ErrorComponent}
  loadingViewProps={{size: 'large'}}
  errorViewProps={{showDetails: true}}
>
  {data && <YourContent data={data} />}
</DataLoader>
```

**Props:**

- `status` - 現在のローディングステータス
- `error` - エラーオブジェクト
- `errorAction` - エラーリトライのための関数またはアクション設定
- `LoadingView` - ローディング中に表示するコンポーネント
- `ErrorView` - エラー時に表示するコンポーネント
- `loadingViewProps` - LoadingView に渡される props
- `errorViewProps` - ErrorView に渡される props

#### `<DataInfiniteLoader />`

無限クエリ用の特殊化されたコンポーネントです。

```tsx
<DataInfiniteLoader
  status={status}
  error={error}
  hasNextPage={hasNextPage}
  fetchNextPage={fetchNextPage}
  isFetchingNextPage={isFetchingNextPage}
  LoadingView={SpinnerComponent}
  ErrorView={ErrorComponent}
  MoreView={LoadMoreButton}
>
  {data.map((item) => (
    <Item key={item.id} data={item} />
  ))}
</DataInfiniteLoader>
```

**追加 Props:**

- `hasNextPage` - 次のページが利用可能かどうか
- `fetchNextPage` - 次のページを取得する関数
- `isFetchingNextPage` - 次のページが取得中かどうか
- `MoreView` - 「もっと読み込む」ボタン用のコンポーネント

#### `withDataManager(Component)`

DataManager を prop として注入する HOC です。

```ts
const MyComponent = withDataManager<Props>(({dataManager, ...props}) => {
  // コンポーネントは dataManager にアクセスできます
  return <div>...</div>;
});
```

### Data Management

#### `ClientDataManager`

データ管理のメインクラスです。

```ts
const dataManager = new ClientDataManager({
  defaultOptions: {
    queries: {
      staleTime: 300000, // 5分
      retry: 3,
      refetchOnWindowFocus: false,
    },
  },
});
```

**メソッド:**

##### `invalidateTag(tag, options?)`

特定のタグを持つすべてのクエリを無効化します。

```ts
await dataManager.invalidateTag('users');
await dataManager.invalidateTag('posts', {
  repeat: {count: 3, interval: 1000}, // 無効化のリトライ
});
```

##### `invalidateTags(tags, options?)`

指定されたすべてのタグを持つクエリを無効化します。

```ts
await dataManager.invalidateTags(['user', 'profile']);
```

##### `invalidateSource(dataSource, options?)`

データソースのすべてのクエリを無効化します。

```ts
await dataManager.invalidateSource(userDataSource);
```

##### `invalidateParams(dataSource, params, options?)`

正確なパラメータを持つ特定のクエリを無効化します。

```ts
await dataManager.invalidateParams(userDataSource, {userId: 123});
```

##### `resetSource(dataSource)`

データソースのすべてのキャッシュデータをリセット (クリア) します。

```ts
await dataManager.resetSource(userDataSource);
```

##### `resetParams(dataSource, params)`

特定のパラメータのキャッシュデータをリセットします。

```ts
await dataManager.resetParams(userDataSource, {userId: 123});
```

##### `invalidateSourceTags(dataSource, params, options?)`

データソースによって生成されたタグに基づいてクエリを無効化します。

```ts
await dataManager.invalidateSourceTags(userDataSource, {userId: 123});
```

### ユーティリティ

#### `skipContext(fetchFunction)`

既存のfetch関数をデータソースインターフェースに適応させるユーティリティです。

```ts
// 既存の関数
async function fetchUser(params: {userId: number}) {
  // ...
}

// データソース用に適応
const dataSource = makePlainQueryDataSource({
  name: 'user',
  fetch: skipContext(fetchUser), // contextとfetchContextのパラメータをスキップします
});
```

#### `withCatch(fetchFunction, errorHandler)`

fetch関数に標準化されたエラーハンドリングを追加します。

```ts
const safeFetch = withCatch(fetchUser, (error) => ({error: true, message: error.message}));
```

#### `withCancellation(fetchFunction)`

fetch関数にキャンセルサポートを追加します。

```ts
const cancellableFetch = withCancellation(fetchFunction);
// React QueryからのAbortSignalを自動的に処理します
```

#### `getProgressiveRefetch(options)`

段階的なリフェッチ間隔関数を作成します。

```ts
const progressiveRefetch = getProgressiveRefetch({
  minInterval: 1000, // 1秒から開始
  maxInterval: 30000, // 最大30秒
  multiplier: 2, // その都度2倍にする
});

const dataSource = makePlainQueryDataSource({
  name: 'data',
  fetch: skipContext(fetchData),
  options: {
    refetchInterval: progressiveRefetch,
  },
});
```

#### `normalizeStatus(status, fetchStatus)`

React QueryのステータスをDataLoaderのステータスに変換します。

```ts
const status = normalizeStatus('pending', 'fetching'); // 'loading'
```

#### ステータスとエラーのユーティリティ

```ts
// 複数のステータスから結合されたステータスを取得
const status = getStatus([user, posts, comments]);

// 複数のステータスから最初のエラーを取得
const error = getError([user, posts, comments]);

// 複数のステータスをマージ
const combinedStatus = mergeStatuses(['loading', 'success', 'error']); // 'error'

// クエリキーにタグが含まれているか確認
const hasUserTag = hasTag(queryKey, 'users');
```

#### キーの合成ユーティリティ

```ts
// データソースのキャッシュキーを合成
const key = composeKey(userDataSource, {userId: 123});

// タグを含む完全なキーを合成
const fullKey = composeFullKey(userDataSource, {userId: 123});
```

#### 定数

```ts
import {idle} from '@gravity-ui/data-source';

// クエリ実行をスキップするための特別なシンボル
const params = shouldFetch ? {userId: 123} : idle;

// enabled: false の型安全な代替
// 以下のようにする代わりに:
const {data} = useQueryData(userDataSource, {userId: userId || ''}, {enabled: Boolean(userId)});

// 以下を使用します:
const {data} = useQueryData(userDataSource, userId ? {userId} : idle);
// TypeScript は両方の分岐で型を正しく推論します
```

#### クエリオプションの合成

```ts
// プレーンクエリのReact Queryオプションを合成
const plainOptions = composePlainQueryOptions(context, dataSource, params, options);

// 無限クエリのReact Queryオプションを合成
const infiniteOptions = composeInfiniteQueryOptions(context, dataSource, params, options);
```

**注意:** これらの関数は主に、カスタムデータソース実装を作成する際の内部使用を目的としています。

## 高度なパターン

### idle を使用した条件付きクエリ

`idle` を使用して条件付きクエリを作成します。

```ts
import {idle} from '@gravity-ui/data-source';

const ConditionalDataComponent: React.FC<{
  userId?: number;
  shouldLoadPosts: boolean;
}> = ({userId, shouldLoadPosts}) => {
  // userId が定義されている場合のみユーザーをロード
  const user = useQueryData(
    userDataSource,
    userId ? {userId} : idle
  );

  // ユーザーがロードされ、フラグが有効な場合のみ投稿をロード
  const posts = useQueryData(
    userPostsDataSource,
    user.data && shouldLoadPosts ? {userId: user.data.id} : idle
  );

  const combined = useQueryResponses([user, posts]);

  return (
    <DataLoader status={combined.status} error={combined.error}>
      <div>
        {user.data && <UserInfo user={user.data} />}
        {posts.data && <UserPosts posts={posts.data} />}
      </div>
    </DataLoader>
  );
};
```

### データ変換

リクエストパラメータとレスポンスデータを変換します。

```ts
const apiDataSource = makePlainQueryDataSource({
  name: 'api-data',
  transformParams: (params: {id: number}) => ({
    userId: params.id,
    apiVersion: 'v2',
    format: 'json',
  }),
  transformResponse: (response: ApiResponse) => ({
    user: response.data.user,
    metadata: response.meta,
  }),
  fetch: skipContext(apiFetch),
});
```

### タグベースのキャッシュ無効化

タグを使用して高度なキャッシュ管理を行います。

```ts
const userDataSource = makePlainQueryDataSource({
  name: 'user',
  tags: (params) => [`user:${params.userId}`, 'users', 'profiles'],
  fetch: skipContext(fetchUser),
});

const userPostsDataSource = makePlainQueryDataSource({
  name: 'user-posts',
  tags: (params) => [`user:${params.userId}`, 'posts'],
  fetch: skipContext(fetchUserPosts),
});

// 特定ユーザーのすべてのデータを無効化
await dataManager.invalidateTag('user:123');

// すべてのユーザー関連データを無効化
await dataManager.invalidateTag('users');
```

### 型によるエラーハンドリング

型安全なエラーハンドリングを作成します。

```ts
interface ApiError {
  code: number;
  message: string;
  details?: Record<string, unknown>;
}

const ErrorView: React.FC<ErrorViewProps<ApiError>> = ({error, action}) => (
  <div className="error">
    <h3>Error {error?.code}</h3>
    <p>{error?.message}</p>
    {action && (
      <button onClick={action.handler}>
        {action.children || 'Retry'}
      </button>
    )}
  </div>
);
```

### 複雑なページネーションを持つ無限クエリ

複雑なページネーションシナリオを処理します。

```ts
interface PaginationParams {
  cursor?: string;
  limit?: number;
  filters?: Record<string, unknown>;
}

interface PaginatedResponse<T> {
  data: T[];
  nextCursor?: string;
  hasMore: boolean;
}
```

```ts
const infiniteDataSource = makeInfiniteQueryDataSource({
  name: 'paginated-data',
  fetch: skipContext(async (params: PaginationParams) => {
    const response = await fetch(`/api/data?${new URLSearchParams(params)}`);
    return response.json() as PaginatedResponse<DataItem>;
  }),
  next: (lastPage) => {
    if (lastPage.hasMore && lastPage.nextCursor) {
      return {cursor: lastPage.nextCursor, limit: 20};
    }
    return undefined;
  },
});
```

### 複数のデータソースの組み合わせ

複数のデータソースからデータを組み合わせて取得します。

```ts
const UserProfile: React.FC<{userId: number}> = ({userId}) => {
  const user = useQueryData(userDataSource, {userId});
  const posts = useQueryData(userPostsDataSource, {userId});
  const followers = useQueryData(userFollowersDataSource, {userId});

  const combined = useQueryResponses([user, posts, followers]);

  return (
    <DataLoader
      status={combined.status}
      error={combined.error}
      errorAction={combined.refetchErrored} // エラーが発生したリクエストのみリトライ
      LoadingView={ProfileSkeleton}
      ErrorView={ProfileError}
    >
      {user && posts && followers && (
        <div>
          <UserInfo user={user.data} />
          <UserPosts posts={posts.data} />
          <UserFollowers followers={followers.data} />
        </div>
      )}
    </DataLoader>
  );
};
```

## TypeScript サポート

このライブラリは TypeScript ファーストのアプローチで構築されており、完全な型推論を提供します。

```ts
// 型は自動的に推論されます
const userDataSource = makePlainQueryDataSource({
  name: 'user',
  fetch: skipContext(async (params: {userId: number}): Promise<User> => {
    // 返り値の型は User として推論されます
  }),
});

// フックの返り値の型も自動的に型付けされます
const {data} = useQueryData(userDataSource, {userId: 123});
// data は User | undefined として型付けされます
```

### カスタムエラー型の定義

カスタムエラー型を定義して使用できます。

```ts
interface ValidationError {
  field: string;
  message: string;
}

interface ApiError {
  type: 'network' | 'validation' | 'server';
  message: string;
  validation?: ValidationError[];
}

const typedDataSource = makePlainQueryDataSource<
  {id: number}, // Params の型
  {id: number}, // Request の型
  ApiResponse, // Response の型
  User, // Data の型
  ApiError // Error の型
>({
  name: 'typed-user',
  fetch: skipContext(fetchUser),
});
```

## 貢献について

コードオブコンダクトやプルリクエストの送信プロセスに関する詳細は、[CONTRIBUTING.md](CONTRIBUTING.md) をお読みください。

## ライセンス

MIT License. 詳細については、[LICENSE](LICENSE) ファイルを参照してください。