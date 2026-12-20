O componente `SegmentedRadioGroup` é usado para criar um grupo de botões de rádio onde os usuários podem selecionar uma única opção entre várias escolhas.

```tsx
import {SegmentedRadioGroup} from '@gravity-ui/uikit';
```

### Estado desabilitado

GRAVITY_TRANSLATION_BLOCK_1_END

GRAVITY_TRANSLATION_BLOCK_2_END

### Tamanho

Use a propriedade `size` para gerenciar o tamanho do `SegmentedRadioGroup`. O tamanho padrão é `m`.

GRAVITY_TRANSLATION_BLOCK_3_END

GRAVITY_TRANSLATION_BLOCK_4_END

### Largura

Use a propriedade `width` para gerenciar a largura do `SegmentedRadioGroup`:

GRAVITY_TRANSLATION_BLOCK_5_END

GRAVITY_TRANSLATION_BLOCK_6_END

## Propriedades

| Nome         | Descrição                                                                                              |                Tipo                | Padrão |
| :----------- | :------------------------------------------------------------------------------------------------------- | :--------------------------------: | :----: |
| children     | Conteúdo do botão de rádio.                                                                              |            `ReactNode`             |        |
| disabled     | Alterna o estado `disabled` do botão de rádio.                                                           |             `boolean`              | `false` |
| options      | Opções para o botão de rádio.                                                                            | `SegmentedRadioGroupOptionProps[]` |        |
| defaultValue | Define o estado do valor inicial quando o componente é montado.                                          |              `string`              |        |
| onUpdate     | Dispara quando o usuário altera o estado do botão de rádio e fornece o novo valor como um argumento de callback. |     `(value: string) => void`      |        |
| onChange     | Dispara quando o usuário altera o estado do botão de rádio e fornece o evento de alteração como um argumento de callback. |             `Function`             |        |
| onFocus      | Manipulador de eventos para usar quando o elemento de entrada de rádio recebe foco.                      |             `Function`             |        |
| onBlur       | Manipulador de eventos para usar quando o elemento de entrada de rádio perde o foco.                     |             `Function`             |        |
| width        | Define a largura do botão de rádio.                                                                      |            `auto - max`            |        |
| size         | Define o tamanho do botão de rádio.                                                                      |          `s` `m` `l` `xl`          |   `m`   |
| name         | Atributo HTML `name` para o elemento de entrada.                                                         |              `string`              |        |
| qa           | Atributo HTML `data-qa`, usado para testes                                                               |              `string`              |        |
| style        | Atributo HTML `style`                                                                                    |       `React.CSSProperties`        |        |
| className    | Atributo HTML `class`                                                                                    |              `string`              |        |

## SegmentedRadioGroup.Option

O componente `SegmentedRadioGroup` também exporta um componente `Option` aninhado. Você pode usá-lo para criar opções de botões de rádio dentro de um `SegmentedRadioGroup`.

GRAVITY_TRANSLATION_BLOCK_7_END

GRAVITY_TRANSLATION_BLOCK_8_END

### Propriedades

| Nome     | Descrição                                             |    Tipo     | Padrão |
| :------- | :---------------------------------------------------- | :---------: | :----: |
| children | O conteúdo do rádio (geralmente, um rótulo).           | `ReactNode` |        |
| content  | O conteúdo do rádio (alternativa a `children`).       | `ReactNode` |        |
| disabled | Alterna o estado `disabled` do rádio.                 |  `boolean`  | `false` |
| value    | Valor de controle                                     |  `string`   |        |

GRAVITY_TRANSLATION_BLOCK_1_END

The `Radio` component is a simple wrapper for a native `<input type="radio">` element.

O componente `Radio` é um wrapper simples para um elemento nativo `<input type="radio">`.

GRAVITY_TRANSLATION_BLOCK_2_END

It accepts the following props:

Ele aceita as seguintes props:

GRAVITY_TRANSLATION_BLOCK_3_END

### Example

### Exemplo

GRAVITY_TRANSLATION_BLOCK_4_END

```jsx
import { Radio } from '@gravity-ui/uikit';

const MyComponent = () => {
  return (
    <Radio value="1" name="group1">
      Option 1
    </Radio>
  );
};
```

```jsx
import { Radio } from '@gravity-ui/uikit';

const MyComponent = () => {
  return (
    <Radio value="1" name="group1">
      Opção 1
    </Radio>
  );
};
```

GRAVITY_TRANSLATION_BLOCK_5_END