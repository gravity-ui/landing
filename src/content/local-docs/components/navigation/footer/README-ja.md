# Footer と MobileFooter

ページフッターコンポーネント。デスクトップ版には `Footer` を、モバイル版には `MobileFooter` を使用します。
どちらのコンポーネントも同じプロパティを持っています。

## プロパティ

| プロパティ                                                                               | タイプ                             | 必須 | デフォルト | 説明                   |
| :--------------------------------------------------------------------------------------- | :------------------------------- | :--: | :------- | :--------------------- |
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
    moreButtonTitle="さらに表示"
    copyright={`@ ${new Date().getFullYear()} "マイサービス"`}
    logo={{
        icon: logoIcon,
        iconSize: 24,
        text: 'マイサービス'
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

<Footer
    className="page-footer"
    copyright={`@ ${new Date().getFullYear()} "マイサービス"`}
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

`MobileFooter` コンポーネントは、モバイルデバイス向けのフッターを提供します。

### Props

| Prop名 | 型 | 説明 | デフォルト値 |
|---|---|---|---|
| `className` | `String` | コンポーネントに適用されるCSSクラス名。 | - |
| `withDivider` | `Boolean` | フッターの上に区切り線を表示するかどうか。 | `true` |
| `moreButtonTitle` | `String` | 「もっと見る」ボタンのテキスト。 | `Show more` |
| `copyright` | `String` | コピーライトテキスト。 | - |
| `logo` | `Object` | ロゴオブジェクト。以下のプロパティを含みます：<br>- `icon`: ロゴアイコン。<br>- `iconSize`: アイコンのサイズ。<br>- `text`: ロゴのテキスト。 | - |
| `menuItems` | `Array<Object>` | メニューアイテムの配列。各アイテムは以下のプロパティを含みます：<br>- `text`: アイテムのテキスト。<br>- `href`: アイテムのリンク先。<br>- `target`: リンクのターゲット属性。 | - |
| `view` | `'normal' | 'clear'` | フッターの表示モード。`'clear'` は背景なしで表示します。 | `'normal'` |

### 例

```jsx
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