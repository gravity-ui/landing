# Footer e MobileFooter

Os componentes de rodapé da página. Use `Footer` para a versão desktop e `MobileFooter` para a versão mobile.
Ambos os componentes têm as mesmas propriedades.

## Propriedades

| Propriedade                                                                              | Tipo                             | Obrigatório | Padrão | Descrição                   |
| :--------------------------------------------------------------------------------------- | :------------------------------- | :---------: | :------ | :---------------------------- |
| className                                                                                | `String`                         |             |         | Nome da classe do rodapé             |
| [menuItems](https://github.com/gravity-ui/uikit/tree/main/src/components/Menu)           | `FooterMenuItem[]`               |             |         | Lista de itens do menu do rodapé     |
| withDivider                                                                              | `Boolean`                        |             |         | Mostrar borda superior no rodapé |
| moreButtonTitle                                                                          | `String`                         |             |         | O título do botão de mais itens   |
| onMoreButtonClick                                                                        | `MouseEventHandler<HTMLElement>` |             |         | O manipulador de clique do botão mais |
| [view](#view)                                                                            | `normal` ou `clear`              |             |         | A visualização do rodapé               |
| [logo](https://preview.gravity-ui.com/navigation/?path=/story/components-logo--showcase) | `LogoProps`                      |             |         | As propriedades do logo do serviço   |
| logoWrapperClassName                                                                     | `string`                         |             |         | O nome da classe do wrapper do logo   |
| copyright                                                                                | `string`                         |             |         | O copyright                 |

### view

- normal - fundo branco e todos os elementos configurados
- clear - fundo transparente e apenas o copyright

### Uso

Veja as demonstrações

- Desktop: `src/components/Footer/desktop/__stories__/FooterShowcase.tsx`,
- Mobile: `src/components/Footer/mobile/__stories__/MobileFooterShowcase.tsx`.

### Exemplos

#### Footer

```tsx
import { Footer } from '@gravity-ui/navigation';

<Footer
    className="page-footer"
    withDivider={false}
    moreButtonTitle="Mostrar mais"
    copyright={`@ ${new Date().getFullYear()} "Meu Serviço"`}
    logo={{
        icon: logoIcon,
        iconSize: 24,
        text: 'Meu Serviço'
    }}
    menuItems={[
        {
            text: 'Sobre o Serviço',
            href: 'https://gravity-ui.com/',
            target: 'blank',
        },
        {
            text: 'Documentação',
            href: 'https://gravity-ui.com/',
            target: 'blank',
        },
        {
            text: 'Confidencial',
            href: 'https://gravity-ui.com/',
            target: 'blank',
        },
    ]}
/>

<Footer
    className="page-footer"
    copyright={`@ ${new Date().getFullYear()} "Meu Serviço"`}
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
    moreButtonTitle="Mostrar mais"
    copyright={`@ ${new Date().getFullYear()} "Meu Serviço"`}
    logo={{
        icon: logoIcon,
        iconSize: 24,
        text: 'Meu Serviço'
    }}
    menuItems={[
        {
            text: 'Sobre o Serviço',
            href: 'https://gravity-ui.com/',
            target: 'blank',
        },
        {
            text: 'Documentação',
            href: 'https://gravity-ui.com/',
            target: 'blank',
        },
        {
            text: 'Confidencial',
            href: 'https://gravity-ui.com/',
            target: 'blank',
        },
    ]}
/>

<MobileFooter
    className="page-footer"
    copyright={`@ ${new Date().getFullYear()} "Meu Serviço"`}
    view="clear"
/>
```

O componente `MobileFooter` é um rodapé para dispositivos móveis.

GRAVITY_TRANSLATION_BLOCK_1_END

## Props

O componente `MobileFooter` aceita as seguintes props:

| Prop | Tipo | Descrição | Padrão |
|---|---|---|---|
| `className` | `String` | Classe CSS adicional para o componente. | - |
| `withDivider` | `Boolean` | Se `true`, exibe um divisor acima do rodapé. | `true` |
| `moreButtonTitle` | `String` | Título do botão "Mostrar mais". | `Show more` |
| `copyright` | `String` | Texto de copyright a ser exibido. | - |
| `logo` | `Object` | Objeto com informações do logo. | - |
| `logo.icon` | `ReactNode` | Ícone do logo. | - |
| `logo.iconSize` | `Number` | Tamanho do ícone do logo. | `24` |
| `logo.text` | `String` | Texto do logo. | - |
| `menuItems` | `Array<Object>` | Array de objetos para os itens do menu. | `[]` |
| `menuItems[].text` | `String` | Texto do item do menu. | - |
| `menuItems[].href` | `String` | URL do item do menu. | - |
| `menuItems[].target` | `String` | Atributo `target` para o link do item do menu. | `_self` |
| `view` | `'default' | 'clear'` | Estilo de visualização do rodapé. | `'default'` |

GRAVITY_TRANSLATION_BLOCK_2_END

### `className`

Classe CSS adicional para o componente.

GRAVITY_TRANSLATION_BLOCK_3_END

### `withDivider`

Se `true`, exibe um divisor acima do rodapé.

GRAVITY_TRANSLATION_BLOCK_4_END

### `moreButtonTitle`

Título do botão "Mostrar mais".

GRAVITY_TRANSLATION_BLOCK_5_END

### `copyright`

Texto de copyright a ser exibido.

GRAVITY_TRANSLATION_BLOCK_6_END

### `logo`

Objeto com informações do logo.

GRAVITY_TRANSLATION_BLOCK_7_END

#### `logo.icon`

Ícone do logo.

GRAVITY_TRANSLATION_BLOCK_8_END

#### `logo.iconSize`

Tamanho do ícone do logo.

GRAVITY_TRANSLATION_BLOCK_9_END

#### `logo.text`

Texto do logo.

GRAVITY_TRANSLATION_BLOCK_10_END

### `menuItems`

Array de objetos para os itens do menu.

GRAVITY_TRANSLATION_BLOCK_11_END

#### `menuItems[].text`

Texto do item do menu.

GRAVITY_TRANSLATION_BLOCK_12_END

#### `menuItems[].href`

URL do item do menu.

GRAVITY_TRANSLATION_BLOCK_13_END

#### `menuItems[].target`

Atributo `target` para o link do item do menu.

GRAVITY_TRANSLATION_BLOCK_14_END

### `view`

Estilo de visualização do rodapé. Pode ser `'default'` ou `'clear'`.

GRAVITY_TRANSLATION_BLOCK_15_END

## Exemplos

### Exemplo básico

```jsx
<MobileFooter
    className="page-footer"
    copyright={`@ ${new Date().getFullYear()} "My Service"`}
    logo={{
        icon: logoIcon,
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
    ]}
/>
```

GRAVITY_TRANSLATION_BLOCK_16_END

### Exemplo com divisor e botão "Mostrar mais"

```jsx
<MobileFooter
    className="page-footer"
    withDivider={true}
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

GRAVITY_TRANSLATION_BLOCK_17_END

### Exemplo com `view="clear"`

```jsx
<MobileFooter
    className="page-footer"
    copyright={`@ ${new Date().getFullYear()} "My Service"`}
    view="clear"
/>
```

GRAVITY_TRANSLATION_BLOCK_18_END