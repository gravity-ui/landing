`Radio` コンポーネントを使用すると、ユーザーは選択肢のリストから 1 つのオプションを選択できます。

```tsx
import {Radio} from '@gravity-ui/uikit';
```

## 状態

`Radio` には次の状態があります。

- チェック済み: Radio が選択されています。
- 無効: Radio は選択できません。

GRAVITY_TRANSLATION_BLOCK_1_END

GRAVITY_TRANSLATION_BLOCK_2_END

## サイズ

`Radio` のサイズを管理するには、`size` プロパティを使用します。デフォルトのサイズは `m` です。

GRAVITY_TRANSLATION_BLOCK_3_END

GRAVITY_TRANSLATION_BLOCK_4_END

## ラベル

`content` プロパティを使用して `Radio` にラベルを割り当てるか、子プロパティとして提供できます。

GRAVITY_TRANSLATION_BLOCK_5_END

GRAVITY_TRANSLATION_BLOCK_6_END

## プロパティ

| 名前           | 説明                                                                                                 |                     タイプ                      | デフォルト |
| :------------- | :--------------------------------------------------------------------------------------------------- | :-------------------------------------------: | :-----: |
| children       | ラジオのコンテンツ（通常はラベル）。                                                                   |                  `ReactNode`                  |         |
| content        | ラジオのコンテンツ（children の代替）。                                                                |                  `ReactNode`                  |         |
| disabled       | ラジオの `disabled` 状態を切り替えます。                                                               |                   `boolean`                   | `false` |
| checked        | ラジオの `checked` 状態を切り替えます。                                                                |                   `boolean`                   | `false` |
| defaultChecked | コンポーネントがマウントされたときの初期のチェック状態を設定します。                                         |                   `boolean`                   | `false` |
| onUpdate       | ユーザーによってラジオの状態が変更されたときに発生し、チェックされた値をコールバック引数として提供します。 |         `(checked: boolean) => void`          |         |
| onChange       | ユーザーによってラジオの状態が変更されたときに発生し、変更イベントをコールバック引数として提供します。     |                  `Function`                   |         |
| onFocus        | ラジオ入力要素がフォーカスを受け取ったときに使用するイベントハンドラ。                                     |                  `Function`                   |         |
| onBlur         | ラジオ入力要素がフォーカスを失ったときに使用するイベントハンドラ。                                       |                  `Function`                   |         |
| size           | ラジオのサイズを設定します。                                                                           |                    `m` `l`                    |   `m`   |
| id             | `id` HTML 属性                                                                                       |                   `string`                    |         |
| qa             | テストに使用される `data-qa` HTML 属性。                                                               |                   `string`                    |         |
| style          | `style` HTML 属性                                                                                    |             `React.CSSProperties`             |         |
| className      | `class` HTML 属性                                                                                    |                   `string`                    |         |
| title          | `title` HTML 属性                                                                                    |                   `string`                    |         |
| name           | 入力要素の `name` HTML 属性                                                                          |                   `string`                    |         |
| value          | コントロールの値                                                                                     |                   `string`                    |         |
| indeterminate  | ラジオの不確定状態を切り替えます。                                                                     |                   `boolean`                   | `false` |
| controlProps   | 下層の入力要素に追加のプロパティ                                                                       | `React.InputHTMLAttributes<HTMLInputElement>` |         |
| controlRef     | 下層の入力要素への参照                                                                                 |         `React.Ref<HTMLInputElement>`         |         |