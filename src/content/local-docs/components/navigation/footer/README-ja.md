# FooterとMobileFooter

ページフッターコンポーネントです。デスクトップ版には`Footer`を、モバイル版には`MobileFooter`を使用してください。
どちらのコンポーネントも同じプロパティを持っています。

## プロパティ

| プロパティ                                                                               | タイプ                             | 必須 | デフォルト | 説明                   |
| :--------------------------------------------------------------------------------------- | :------------------------------- | :--: | :------: | :--------------------- |
| className                                                                                | `String`                         |      |          | フッターのクラス名     |
| [menuItems](https://github.com/gravity-ui/uikit/tree/main/src/components/Menu)           | `FooterMenuItem[]`               |      |          | フッターメニュー項目のリスト |
| withDivider                                                                              | `Boolean`                        |      |          | フッターのトップボーダーを表示 |
| moreButtonTitle                                                                          | `String`                         |      |          | その他の項目ボタンのタイトル |
| onMoreButtonClick                                                                        | `MouseEventHandler<HTMLElement>` |      |          | その他のボタンのクリックハンドラ |
| [view](#view)                                                                            | `normal` または `clear`          |      |          | フッターのビュー       |
| [logo](https://preview.gravity-ui.com/navigation/?path=/story/components-logo--showcase) | `LogoProps`                      |      |          | サービスロゴのプロパティ |
| logoWrapperClassName                                                                     | `string`                         |      |          | ロゴラッパーのクラス名 |
| copyright                                                                                | `string`                         |      |          | コピーライト           |

### view

- normal - 白い背景と設定されたすべての要素
- clear - 透明な背景とコピーライトのみ

### 使用方法

デモを参照してください

- デスクトップ: `src/components/Footer/desktop/__stories__/FooterShowcase.tsx`
- モバイル: `src/components/Footer/mobile/__stories__/MobileFooterShowcase.tsx`

### 例

#### Footer

```tsx
import { Footer } from '@gravity-ui/navigation';

<Footer
    className="page-footer"
    withDivider={false}
    moreButtonTitle="Show more"
    copyright={`@ ${new Date().getFullYear()} "My Service"`}
    logo={{
        icon: logoIcon,
        iconSize: 24,
        text: 'My Service'
    }}
    menuItems={[
        {
            text: 'About Service',
            href: 'https://gravity-ui.com/',
            target: 'blank',
        },
        {
            text: 'Documentation',
            href: 'https://gravity-ui.com/',
            target: 'blank',
        },
        {
            text: 'Confidential',
            href: 'https://gravity-ui.com/',
            target: 'blank',
        },
    ]}
/>

<Footer
    className="page-footer"
    copyright={`@ ${new Date().getFullYear()} "My Service"`}
    view="clear"
/>
```

#### MobileFooter

```tsx
import { MobileFooter } from '@gravity-ui/navigation';
```

<MobileFooter
    className="page-footer"
    withDivider={false}
    moreButtonTitle="もっと表示"
    copyright={`@ ${new Date().getFullYear()} "My Service"`}
    logo={{
        icon: logoIcon,
        iconSize: 24,
        text: 'My Service'
    }}
    menuItems={[
        {
            text: 'サービスについて',
            href: 'https://gravity-ui.com/',
            target: 'blank',
        },
        {
            text: 'ドキュメント',
            href: 'https://gravity-ui.com/',
            target: 'blank',
        },
        {
            text: '機密情報',
            href: 'https://gravity-ui.com/',
            target: 'blank',
        },
    ]}
/>

<MobileFooter
    className="page-footer"
    copyright={`@ ${new Date().getFullYear()} "My Service"`}
    view="clear"
/>
```

## MobileFooter

モバイルデバイス向けのフッターコンポーネント。

### Props

| Имя пропса | Тип | Описание | Значение по умолчанию |
| :---------- | :-- | :-------- | :-------------------- |
| `className` | `String` | Дополнительный CSS-класс для корневого элемента. | - |
| `withDivider` | `Boolean` | Показывать разделительную линию над футером. | `true` |
| `moreButtonTitle` | `String` | Текст кнопки "Показать больше". | - |
| `copyright` | `String` | Текст авторских прав. | - |
| `logo` | `Object` | Объект с данными для логотипа. | - |
| `logo.icon` | `ReactNode` | Иконка логотипа. | - |
| `logo.iconSize` | `Number` | Размер иконки логотипа. | - |
| `logo.text` | `String` | Текст логотипа. | - |
| `menuItems` | `Array<Object>` | Массив элементов меню. | - |
| `menuItems.text` | `String` | Текст элемента меню. | - |
| `menuItems.href` | `String` | URL элемента меню. | - |
| `menuItems.target` | `String` | Атрибут `target` для ссылки. | `blank` |
| `view` | `String` | Режим отображения футера. Возможные значения: `default`, `clear`. | `default` |

### Примеры

#### Базовый пример

```jsx
<MobileFooter
    className="page-footer"
    moreButtonTitle="Show more"
    copyright={`@ ${new Date().getFullYear()} "My Service"`}
    logo={{
        icon: logoIcon,
        iconSize: 24,
        text: 'My Service'
    }}
    menuItems={[
        {
            text: 'About Service',
            href: 'https://gravity-ui.com/',
            target: 'blank',
        },
        {
            text: 'Documentation',
            href: 'https://gravity-ui.com/',
            target: 'blank',
        },
        {
            text: 'Confidential',
            href: 'https://gravity-ui.com/',
            target: 'blank',
        },
    ]}
/>
```

#### Пример с режимом `clear`

```jsx
<MobileFooter
    className="page-footer"
    copyright={`@ ${new Date().getFullYear()} "My Service"`}
    view="clear"
/>
```