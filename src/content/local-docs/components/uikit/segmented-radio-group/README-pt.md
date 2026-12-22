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

| Nome     | Descrição                                         |    Tipo     | Padrão |
| :------- | :-------------------------------------------------- | :---------: | :-----: |
| children | O conteúdo do rádio (geralmente, um rótulo).        | `ReactNode` |         |
| content  | O conteúdo do rádio (alternativa a children). | `ReactNode` |         |
| disabled | Alterna o estado `disabled` do rádio.          |  `boolean`  | `false` |
| value    | Valor do controle                                       |  `string`   |         |

GRAVITY_TRANSLATION_BLOCK_1_END

O componente `Radio` é um elemento de formulário que permite ao usuário selecionar uma opção de um conjunto de opções mutuamente exclusivas.

GRAVITY_TRANSLATION_BLOCK_2_END

## Propriedades

O componente `Radio` aceita as seguintes propriedades:

GRAVITY_TRANSLATION_BLOCK_3_END

| Nome     | Descrição                                         |    Tipo     | Padrão |
| :------- | :-------------------------------------------------- | :---------: | :-----: |
| children | O conteúdo do rádio (geralmente, um rótulo).        | `ReactNode` |         |
| content  | O conteúdo do rádio (alternativa a children). | `ReactNode` |         |
| disabled | Alterna o estado `disabled` do rádio.          |  `boolean`  | `false` |
| value    | Valor do controle                                       |  `string`   |         |

GRAVITY_TRANSLATION_BLOCK_4_END

## Exemplos

### Uso Básico

```jsx
import { Radio } from 'your-ui-library';

function MyForm() {
  const [selectedValue, setSelectedValue] = React.useState('');

  const handleChange = (event) => {
    setSelectedValue(event.target.value);
  };

  return (
    <div>
      <Radio name="my-group" value="option1" checked={selectedValue === 'option1'} onChange={handleChange}>
        Opção 1
      </Radio>
      <Radio name="my-group" value="option2" checked={selectedValue === 'option2'} onChange={handleChange}>
        Opção 2
      </Radio>
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_5_END

### Rádio Desabilitado

```jsx
import { Radio } from 'your-ui-library';

function DisabledRadioExample() {
  return (
    <div>
      <Radio name="disabled-group" value="enabled">
        Habilitado
      </Radio>
      <Radio name="disabled-group" value="disabled" disabled>
        Desabilitado
      </Radio>
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_6_END

### Usando a propriedade `content`

```jsx
import { Radio } from 'your-ui-library';
import { Icon } from 'your-ui-library'; // Assumindo que você tenha um componente Icon

function ContentRadioExample() {
  return (
    <div>
      <Radio name="content-group" value="with-icon">
        <Icon name="star" /> Conteúdo com Ícone
      </Radio>
      <Radio name="content-group" value="plain-content" content={<span>Conteúdo Simples</span>}>
      </Radio>
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_7_END