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

O componente `MobileFooter` é um rodapé responsivo para dispositivos móveis.

GRAVITY_TRANSLATION_BLOCK_1_END

### Propriedades

O componente `MobileFooter` aceita as seguintes propriedades:

| Propriedade | Tipo | Descrição | Valor padrão |
| :---------- | :--- | :-------- | :----------- |
| `className` | `String` | Classe CSS adicional para o componente. | - |
| `withDivider` | `Boolean` | Se `true`, exibe um divisor acima do rodapé. | `true` |
| `moreButtonTitle` | `String` | Título do botão "Mostrar mais". | `null` |
| `copyright` | `String` | Texto de direitos autorais a ser exibido. | `null` |
| `logo` | `Object` | Objeto contendo informações do logo: `icon` (ícone) e `text` (texto). | `null` |
| `menuItems` | `Array<Object>` | Array de objetos, onde cada objeto representa um item do menu com `text` (texto) e `href` (link). | `[]` |
| `view` | `String` | Define a aparência do rodapé. Valores possíveis: `'default'`, `'clear'`. | `'default'` |

GRAVITY_TRANSLATION_BLOCK_2_END

### Exemplos

#### Exemplo 1: Rodapé padrão com logo e itens de menu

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

GRAVITY_TRANSLATION_BLOCK_3_END

#### Exemplo 2: Rodapé com visual "clear" e apenas direitos autorais

```jsx
<MobileFooter
    className="page-footer"
    copyright={`@ ${new Date().getFullYear()} "My Service"`}
    view="clear"
/>
```

GRAVITY_TRANSLATION_BLOCK_4_END