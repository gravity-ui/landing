`Alert` コンポーネントは、重要な情報をユーザーの注意を引くために表示します。

```tsx
import {Alert} from '@gravity-ui/uikit';
```

### Theme

`normal`: メインテーマ（デフォルトで使用）。

`info`: あらゆる種類の通常の情報に使用されます。

`success`: ポジティブな情報に使用されます。

`warning`: 注意が必要な情報に使用されます。

`danger`: 重大なエラーに使用されます。

`utility`: 役立つヒントに使用されます。

`clear`: スタイルなし。他のコンポーネント内での使用に適しています（例: `Popover` の `content` として）。

GRAVITY_TRANSLATION_BLOCK_0_END

GRAVITY_TRANSLATION_BLOCK_1_END

### View

`filled`: アラートの背景色を調整するために使用されます（デフォルトで使用）。

`outlined`: アラートの境界線の色を調整するために使用されます。

GRAVITY_TRANSLATION_BLOCK_2_END

GRAVITY_TRANSLATION_BLOCK_3_END

### Layout

`vertical`: `actions` プロパティにボタンがある場合に、ユーザーをコンテンツに誘導するために使用されます。テキストの下にボタンを表示できます（デフォルトで使用）。

`horizontal`: `actions` プロパティにボタンがある場合に、ユーザーをコンテンツに誘導するために使用されます。テキストの右側にボタンを表示できます。

GRAVITY_TRANSLATION_BLOCK_4_END

GRAVITY_TRANSLATION_BLOCK_5_END

### Corners

`rounded`: アラートウィンドウの角を丸くします（デフォルトで使用）。

`square`: アラートウィンドウの角を四角くします。

GRAVITY_TRANSLATION_BLOCK_6_END

GRAVITY_TRANSLATION_BLOCK_7_END

## Alert title

`title`: アラートのタイトル。`Alert.Title` よりも優先度が低いです。

GRAVITY_TRANSLATION_BLOCK_8_END

GRAVITY_TRANSLATION_BLOCK_9_END

## Alert message

`message`: アラートメッセージ。アラートの内容を完全に説明するのに十分な意味を持つ必要があります。

## `onClose`

`onClose`: ユーザーがアラートの閉じるボタンをクリックしたときに呼び出されるコールバック関数。このプロパティが定義されている場合、閉じるボタンが表示されます。

GRAVITY_TRANSLATION_BLOCK_10_END

GRAVITY_TRANSLATION_BLOCK_11_END

### Align

`Alert` コンポーネント内のコンテンツの垂直方向の配置を決定します。

`baseline`: デフォルトの配置。

`center`: コンテンツは `Alert` コンポーネント内で垂直方向に中央揃えされます。アクションがテキストよりも多くのスペースを占める場合や、アイコンをコンテンツの中央に配置したい場合に役立ちます。

GRAVITY_TRANSLATION_BLOCK_12_END

GRAVITY_TRANSLATION_BLOCK_13_END

## Properties

| 名前          | 説明                                                                 |                                     タイプ                                     |   デフォルト    |
| :------------ | :-------------------------------------------------------------------------- | :--------------------------------------------------------------------------: | :----------: |
| theme         | アラートの外観                                                            | `"normal"` `"info"` `"success"` `"warning"` `"danger"` `"utility"` `"clear"` |  `"normal"`  |
| size          | アラートのサイズ                                                                  |                              `"s"` `"m"` `"l"`                               |    `"m"`     |
| view          | アラートの背景色を有効/無効にする                                                               |                           `"filled"` `"outlined"`                            |  `"filled"`  |
| layout        | `actions` プロパティにボタンがある場合に、ユーザーをコンテンツに誘導するために使用されます                                                        |                         `"vertical"` `"horizontal"`                          | `"vertical"` |
| actionsLayout | アクションボタンの方向を制御するために使用されます。                        |                         `"vertical"` `"horizontal"`                          | `"vertical"` |
| corners       | アラートウィンドウの丸角/角に使用されます                                                          |                            `"rounded"` `"square"`                            | `"rounded"`  |
| title         | アラートのタイトル                                                                  |                                   `string`                                   |              |
| message       | アラートのメッセージ                                                                  |                              `React.ReactNode`                               |              |
| onClose       | ユーザーがアラートの閉じるボタンをクリックしたときに呼び出されるコールバック関数                                                               |                                  `Function`                                  |              |
| actions       | ボタンまたは完全なカスタムコンポーネントの配列                                                                 |                      `React.ReactNode` `"AlertAction"`                       |              |
| align         | Alert コンポーネント内のコンテンツの垂直方向の配置を決定します                                                                   |                           `"center"` `"baseline"`                            | `"baseline"` |
| style         | HTML の style 属性                                                        |                            `React.CSSProperties`                             |              |
| className     | アラートクラスの名前                                                                  |                                   `string`                                   |              |
| icon          | デフォルトのアイコンをオーバーライドする                                                                  |                              `React.ReactNode`                               |              |
| qa            | テストで使用される HTML の `data-qa` 属性。                                    |                                   `string`                                   |              |

## CSS API

| 名前                               | 説明                                                                                             |
| :--------------------------------- | :----------------------------------------------------------------------------------------------- |
| `--g-alert-padding`                | サイドパディング。                                                                               |
| `--g-alert-border-radius`          | ボーダーラディウス。                                                                             |
| `--g-alert-icon-margin-inline-end` | アイコンとコンテンツ部分（テキストコンテンツ + アクション）の間のインデント。                               |
| `--g-alert-close-btn-margin`       | コンテンツ部分（テキストコンテンツ + アクション）と閉じるボタンの間のインデント。                               |
| `--g-alert-actions-margin`         | テキストコンテンツとアクションの間のギャップ。                                                     |
| `--g-alert-message-title-indent`   | タイトルとメッセージの間のギャップ。                                                               |
| `--g-alert-actions-gap`            | アクションボタン間のギャップ。                                                                   |
| `--g-alert-title-text-color`       | タイトルの色。                                                                                   |
| `--g-alert-title-font-size`        | タイトルのフォントサイズ。                                                                       |
| `--g-alert-title-line-height`      | タイトルの行の高さ。                                                                             |
| `--g-alert-message-text-color`     | メッセージの色。                                                                                 |
| `--g-alert-message-font-size`      | メッセージのフォントサイズ。                                                                     |
| `--g-alert-message-font-weight`    | メッセージのフォントウェイト。                                                                   |
| `--g-alert-message-line-height`    | メッセージの行の高さ。                                                                           |