```tsx
import {RangeCalendar} from '@gravity-ui/date-components';
```

`RangeCalendar` は、日付の範囲を選択するために設計された、強力で柔軟、かつユーザーフレンドリーな UI コンポーネントです。React で構築されており、カレンダーと日付範囲ピッカーの機能を組み合わせているため、ユーザーが開始日と終了日を入力する必要があるアプリケーションに最適です。`value` プロパティを設定すると、制御された状態にできます。または、値を設定しない場合は制御されていない状態になりますが、この場合、オプションの `defaultValue` プロパティで初期状態を管理できます。コンポーネントはデフォルトで制御されていない状態です。

### 便利な追加機能

日付を正しい形式で設定するには、[Date Utils ライブラリ](https://gravity-ui.com/libraries/date-utils)から追加のヘルパーを含める必要がある場合があります。

```tsx
import {dateTimeParse, dateTime} from '@gravity-ui/date-utils';
```

GRAVITY_TRANSLATION_BLOCK_0_END

## サイズ

`RangeCalendar` のサイズを制御するには、`size` プロパティを使用します。デフォルトのサイズは `m` です。

GRAVITY_TRANSLATION_BLOCK_1_END

GRAVITY_TRANSLATION_BLOCK_2_END

## 値

### 最小値と最大値

`minValue` プロパティを使用すると、ユーザーが入力できる最も早い日時を指定できます。逆に、`maxValue` プロパティは、入力できる最も遅い日時を指定します。それ以外の値はユーザーが無効になります。

GRAVITY_TRANSLATION_BLOCK_3_END

GRAVITY_TRANSLATION_BLOCK_4_END

## モード

`RangeCalendar` が表示すべき時間間隔を定義します。`mode` を使用すると、制御された方法で選択できます。制御されていない方法では、値を指定する必要はありません。また、`defaultMode` プロパティを使用して、制御されていない方法で初期モードを設定することもできます。

`days` - `RangeCalendar` のデフォルトモードです。月の日付を表示します。

`months` - 年の月を表示します。

`quarters` - 年ごとの四半期を表示します（`defaultMode` では値として利用できません）。

`years` - 選択のために数年を表示します。

`modes` プロパティを使用して、有効なモードを制限できます。

GRAVITY_TRANSLATION_BLOCK_5_END

GRAVITY_TRANSLATION_BLOCK_6_END

## ステート

### 無効

ユーザーがコンポーネントと対話できないようにしたい場合の `RangeCalendar` のステートです。

GRAVITY_TRANSLATION_BLOCK_7_END

GRAVITY_TRANSLATION_BLOCK_8_END

### 読み取り専用

`readOnly` はブール属性で、`true` に設定すると、`RangeCalendar` コンポーネントはユーザーにとって変更不可能になります。これは、入力に現在の値が表示されても、ユーザーはそれを変更できないことを意味します。

GRAVITY_TRANSLATION_BLOCK_9_END

GRAVITY_TRANSLATION_BLOCK_10_END

## フォーカスされた値

`RangeCalendar` のビューがフォーカスされている日付を選択できます。制御された状態にする場合は、`focusedValue` プロパティを使用する必要があります。オプションの `defaultFocusedValue` プロパティを使用して、制御されていないコンポーネントの初期フォーカス値を設定できます。

GRAVITY_TRANSLATION_BLOCK_11_END

GRAVITY_TRANSLATION_BLOCK_12_END

## タイムゾーン

`timeZone` は、入力内の値のタイムゾーンを設定するプロパティです。[タイムゾーンの詳細はこちら](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List)

## プロパティ

| 名前                                  | 説明                                                                                                         |                               タイプ                               |                           デフォルト                           |
| :------------------------------------ | :----------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------: | :---------------------------------------------------------: |
| aria-describedby                      | コントロールの `aria-describedby` 属性                                                                           |                             `string`                             |                                                             |
| aria-details                          | コントロールの `aria-details` 属性                                                                               |                             `string`                             |                                                             |
| aria-label                            | コントロールの `aria-label` 属性                                                                                 |                             `string`                             |                                                             |
| aria-labelledby                       | コントロールの `aria-labelledby` 属性                                                                            |                             `string`                             |                                                             |
| autoFocus                             | コントロールの `autofocus` 属性                                                                                  |                            `boolean`                             |                                                             |
| className                             | コントロールのラッパークラス名                                                                                     |                             `string`                             |                                                             |
| [defaultFocusedValue](#focused-value) | カレンダーが最初にマウントされたときにフォーカスされる日付（未制御）                                               |                            `DateTime`                            |                                                             |
| [defaultMode](#mode)                  | カレンダーに表示される初期モード                                                                                     |                `days` `months` `quarters` `years`                |                                                             |
| [defaultValue](#value)                | 未制御コンポーネントの初期値を設定します。                                                                   |                      `RangeValue<DateTime>`                      |                                                             |
| [disabled](#disabled)                 | ユーザーがコントロールを操作できないことを示します                                                                     |                            `boolean`                             |                           `false`                           |
| [focusedValue](#focused-value)        | この値を含む未制御コンポーネントのデフォルトビューを設定します                                                               |                        `DateTime` `null`                         |                                                             |
| id                                    | コントロールの `id` 属性                                                                                         |                             `string`                             |                                                             |
| isDateUnavailable                     | カレンダーの各日付に対して呼び出されるコールバック。true を返すと、その日付は利用不可になります。                                                                         |                 `((date: DateTime) => boolean)`                  |                                                             |
| isWeekend                             | カレンダーの各日付に対して呼び出されるコールバック。true を返すと、その日付は週末になります。                                                                         |                 `((date: DateTime) => boolean)`                  |                                                             |
| [maxValue](#min-and-max-value)        | ユーザーが選択できる最大許容日付。                                                                     |                            `DateTime`                            |                                                             |
| [minValue](#min-and-max-value)        | ユーザーが選択できる最小許容日付。                                                                     |                            `DateTime`                            |                                                             |
| [mode](#mode)                         | `RangeCalendar` が制御された方法で表示する時間間隔を定義します。                                                                   |                `days` `months` `quarters` `years`                |                                                             |
| modes                                 | ユーザーが利用可能なモード                                                                                              |         `Partial<Record<RangeCalendarLayout, boolean>>`          | `{days: true, months: true, quarters: false, years: true }` |
| onBlur                                | コントロールがフォーカスを失ったときに発生します。フォーカスイベントをコールバックの引数として提供します                                                                     |          `((e: FocusEvent<Element, Element>) => void)`           |                                                             |
| onFocus                               | コントロールがフォーカスを取得したときに発生します。フォーカスイベントをコールバックの引数として提供します                                                                     |          `((e: FocusEvent<Element, Element>) => void)`           |                                                             |
| onFocusUpdate                         | コントロールのフォーカスされた日付が変更されたときに発生します。                                                                       |                   `((date: DateTime) => void)`                   |                                                             |
| onUpdate                              | 値が変更されたときに発生します。                                                                                     |                   `((value: DateTime) => void`                   |                                                             |
| onUpdateMode                          | モードが変更されたときに発生します。                                                                                      | `((value: 'days' \| 'months' \| 'quarters' \| 'years' ) => void` |                                                             |
| [readOnly](#readonly)                 | カレンダーの値が不変かどうか。                                                                             |                            `boolean`                             |                           `false`                           |
| [size](#size)                         | コントロールのサイズ                                                                                              |                        `"m"` `"l"` `"xl"`                        |                            `"m"`                            |
| style                                 | 要素のインラインスタイルを設定します。                                                                                   |                         `CSSProperties`                          |                                                             |
| [timeZone](#time-zone)                | タイムゾーンを設定します。[タイムゾーンの詳細はこちら](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List) |                             `string`                             |                                                             |
| [value](#calendar)                    | コントロールの値                                                                                             |                  `RangeValue<DateTime>` `null`                   |                                                             |