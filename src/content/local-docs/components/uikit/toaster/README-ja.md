GRAVITY_TRANSLATION_BLOCK_0_END

これは、トーストとしても知られる調整可能な通知のコンポーネントです。

## Toaster の使用方法

アプリケーションでトーストを表示するには、アプリケーションを `ToasterProvider` でラップする必要があります。

```jsx
import {Toaster, ToasterComponent, ToasterProvider} from '@gravity-ui/uikit';

const toaster = new Toaster();

const root = ReactDOMClient.createRoot(document.getElementById('root'));
root.render(
  <ToasterProvider toaster={toaster}>
    <App />
    <ToasterComponent className="optional additional classes" />
  </ToasterProvider>,
);
```

ここで `toaster` は、すべてのトーストの状態を保持するクラスのインスタンスであり、`useToaster` フックおよび `withToaster` HOC の内部で使用されます。

ただし、React の外部のアプリケーションのさまざまな部分で `toaster` を直接使用することもできます。

```js
toaster.add({
  title: 'Toaster is here',
});
```

すべてのトーストを画面上の同じコンテナに表示するには、React 内外で同じ `Toaster` インスタンスを使用する必要があります。
このロジックは自分で実装することも、`toaster-singleton` モジュールからすぐに使用できるインスタンスをインポートすることもできます。

```js
import {toaster} from '@gravity-ui/uikit/toaster-singleton';
```

## `useToaster` の使用方法

アプリコンポーネントで `useToaster` フックを使用してトーストを表示できます。

```jsx
import {useToaster} from '@gravity-ui/uikit';
import {useEffect} from 'react';

export function FoobarComponent() {
  const {add} = useToaster();

  useEffect(() => {
    add({
      title: 'Toaster is here',
    });
  }, []);

  return null;
}
```

このフックは、`add`、`update`、`remove`、`removeAll` メソッドを返します（詳細は以下を参照）。

## HOC としての `Toaster` の使用方法

クラスコンポーネントの場合、`withToaster` HOC を使用して、コンポーネントに `toaster` プロパティを注入できます。

```jsx
import {Component} from 'react';
import {withToaster} from '@gravity-ui/uikit';

class FoobarComponent extends Component {
  render() {
    this.props.toaster.add({});
  }
}

const FoobarWithToaster = withToaster()(FoobarComponent);
```

## プロパティ

これらは `ToasterComponent` コンポーネントのプロパティです。

| 名前      | 説明                                         |   タイプ    | デフォルト |
| :-------- | :------------------------------------------- | :-------: | :-----: |
| className | コンポーネントコンテナに追加するカスタムクラス名 | `string`  |         |
| mobile    | モバイル/デスクトップビューを管理する設定      | `boolean` |         |
| hasPortal | 有効にすると、トースターを `Portal` 内にレンダリングします | `boolean` | `true`  |

## コンストラクタ引数

| パラメータ | タイプ     | デフォルト    | 説明                                         |
| :-------- | :--------- | :---------- | :------------------------------------------- |
| className | `string`   | `undefined` | コンポーネントコンテナに追加するカスタムクラス名 |
| mobile    | `boolean`  | `false`     | モバイル/デスクトップビューを管理する設定      |

## メソッド

| メソッド名                   | パラメータ             | 説明                                                                                                                             |
| :---------------------------- | :--------------------- | :------------------------------------------------------------------------------------------------------------------------------- |
| add(toastOptions)             | `Object`               | 新しい通知を作成します                                                                                                           |
| remove(name)                  | `string`               | 既存の通知を手動で削除します                                                                                                     |
| removeAll()                   |                        | すべての既存の通知を削除します                                                                                                   |
| update(name, overrideOptions) | `string`, `Object`     | 既にレンダリングされている通知の内容を変更します。`overrideOptions` では、`title`、`type`、`content`、`actions` フィールドはオプションです。 |
| has(name)                     | `string`               | 表示されている通知のリストで特定の名前のトーストを確認します                                                                       |

## `add` についての詳細

`toastOptions` 引数を受け取り、進行中の通知の詳細が含まれます。

| パラメータ | タイプ | 必須 | デフォルト | 説明 |
| :--------- | :-------------------------------------- | :------- | :---------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| name | `string` | はい | | ユニークな通知名。同じ名前の通知は1つにまとめられます。 |
| title | `string` |  | | 通知のタイトル。 |
| className | `string` |  | | CSSクラス。 |
| autoHiding | `number` または `false` |  | 5000 | 通知を非表示にするまでの遅延ミリ秒数。タイムアウト後にトーストを非表示にしない場合は `false` を使用します。 |
| content | `node` |  | `undefined` | 通知の内容。これは[レンダリング可能なものなら何でも](https://reactjs.org/docs/typechecking-with-proptypes.html#proptypes)（数値、文字列、要素、または配列）になります。 |
| theme | `string` |  | `"normal"` | 通知のテーマ。可能な値は `"normal"`, `"info"`, `"success"`, `"warning"`, `danger`, および `"utility"` です。`theme` が `"normal"` 以外の値に設定されている場合、アイコンが通知タイトルに追加されます。 _デフォルトではアイコンはありません_。 |
| isClosable | `boolean` |  | `true` | ユーザーが通知を閉じることができるXアイコンの表示を管理する設定。 |
| actions | `ToastAction[] \| () => ReactElement` |  | `undefined` | `content` の後に表示される[アクション](./types.ts#L9)の配列、または必要なアクションを返すコールバック。 |
| renderIcon | `(toastProps: ToastProps) => ReactNode` |  | `undefined` | トーストアイコンをカスタマイズするために使用されます。デフォルトではタイプベースの動作が使用されます。 |

GRAVITY_TRANSLATION_BLOCK_1_END

Every `action` is an object with following parameters:

| Parameter        | Type                                           | Required | Default    | Description                                                              |
| :--------------- | :--------------------------------------------- | :------- | :--------- | :----------------------------------------------------------------------- |
| label            | `string`                                       | yes      |            | アクションの説明                                                       |
| onClick          | `() => void`                                   | yes      |            | アクションクリック時のハンドラー                                                  |
| view             | [`ButtonView`](../Button/README.md#properties) |          | `outlined` | アクションの外観。`<Button/>` の `view` と同じです                        |
| removeAfterClick | `boolean`                                      |          | `true`     | アクションがクリックされた後に通知を閉じるかどうかを有効/無効にします |

## CSS API

| Name                       | Description     |
| :------------------------- | :-------------- |
| `--g-toaster-width`        | コンテナの幅 |
| `--g-toaster-item-padding` | アイテムのパディング    |
| `--g-toaster-item-gap`     | アイテムの間隔        |