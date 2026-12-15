`Select` é um controle que fornece uma lista de opções que um usuário pode selecionar.

```tsx
import {Select} from '@gravity-ui/uikit';
```

> [!NOTE]
> Na v8, as opções são desenhadas pela nova lista. O que mudou para o consumidor está coletado no
> [guia de migração](https://github.com/gravity-ui/uikit/blob/main/docs/migration-select-v8.md).

## Opções

Opções para selecionar.

### Definindo opções

Você pode definir opções como um array de objetos ou como filhos de um componente. A primeira abordagem é útil para casos em que as opções exigem preparação complexa e, possivelmente, memorização. A segunda é conveniente quando há poucas opções e sua configuração não requer cálculos complexos.

Em um React Server Component, `Select.Option` e `Select.OptionGroup` não são alcançáveis: use `SelectOption` e `SelectOptionGroup` nomeados em vez disso. Seus tipos de props são `SelectOptionProps` e `SelectOptionGroupProps`.

#### Lista plana

GRAVITY_TRANSLATION_BLOCK_1_END

GRAVITY_TRANSLATION_BLOCK_2_END

#### O texto de uma opção

O texto de uma opção é o que o gatilho mostra para uma opção selecionada, o que o filtro corresponde e
o que a busca pelas primeiras letras procura. Por padrão, é o conteúdo da opção quando esta é uma string ou um número, seus filhos quando estes são, e seu `value` caso contrário — então uma opção que renderiza qualquer coisa que não seja uma string simples precisa de
`getOptionText`, ou será procurada e nomeada por seu valor.

GRAVITY_TRANSLATION_BLOCK_3_END

`useSelectOptions` aceita a mesma propriedade: passe-a lá também quando as opções forem filtradas
fora do componente. Defina a função fora do componente ou memorize-a — ela participa da
memorização da lista, e uma nova função a cada renderização reconstrói as linhas.

`getOptionText` substitui a propriedade `text` de uma opção, que foi removida: o texto de uma opção é
solicitado em vez de armazenado, então uma função cobre todas as opções em vez de um campo repetido em cada uma delas.

O `value` de uma opção identifica sua linha, então os valores devem ser únicos em toda a lista,
incluindo grupos (para um [valor não string](#non-string-values) — sua chave). O `id` DOM da linha é
derivado dele, e esse id é o que `aria-activedescendant` do gatilho aponta — leia-o de lá em vez de construí-lo manualmente: o escape de um valor pertence à lista e não é um contrato.

#### Lista agrupada

Um cabeçalho de grupo é uma legenda em vez de uma opção: ele carrega `role="presentation"`, fica fora
da navegação por teclado e da contagem de linhas `role="option"`, e descreve as opções abaixo dele
através de `aria-describedby`. Um grupo cujo `label` está vazio desenha uma linha separadora em vez de um
cabeçalho — como a primeira linha da lista, ele não tem nada para separar e não ocupa espaço algum. Esse é
o desenho padrão de um grupo: `renderOptionGroup` e `getOptionGroupHeight` são chamados primeiro e
desenham e medem o que quiserem, com ou sem rótulo vazio.

GRAVITY_TRANSLATION_BLOCK_4_END

GRAVITY_TRANSLATION_BLOCK_5_END

### Armazenando dados em opções

Você pode definir e armazenar dados únicos em cada opção usando a propriedade `option.data`. Isso pode ser útil quando você precisa enriquecer os dados ao usar o callback `onUpdate` ou, por exemplo, ao desenhar suas opções com `renderOption`.

### Valores não string

O valor de uma opção pode ser de qualquer tipo: o tipo de `value`, `defaultValue` e `onUpdate` segue
as opções. O Select conhece um valor por uma chave de string — o id de sua linha, o campo de um formulário e a comparação de dois valores usam isso. Uma string é sua própria chave, outro primitivo é transformado em um com `String()`, e um objeto precisa de `getValueKey`. Valores com chaves iguais são um único valor: um objeto de uma nova resposta seleciona a opção que ele corresponde. Defina `getValueKey` fora do componente ou memorize-o, como `getOptionText`.

GRAVITY_TRANSLATION_BLOCK_6_END

Um valor de objeto não tem texto próprio: dê à opção um `content` string ou passe `getOptionText`.
Um filho `Select.Option` aceita uma string a menos que seu tipo seja nomeado: `<Select.Option<unknown, number>
value={1}>`; o próprio Select pega o tipo de `value` ou um `onUpdate` tipado `{(value: number[]) =>
…}`. Um valor selecionado sem opção é mostrado por sua chave; mantenha sua opção em `options` ou renderize-o com `renderSelectedOptions`. Um formulário envia chaves, não valores. Em um tipo de união, `1`
e `"1"` compartilham uma chave e são um único valor.

### Valores anuláveis

`''`, `null` e `undefined` significam nenhum valor, a menos que uma opção os declare. Sem uma opção, tal
valor não tem texto, botão de limpar ou contagem; um formulário o envia como `''`, enquanto `value` e `onUpdate` o mantêm como está. `0` e `false` são sempre valores.

GRAVITY_TRANSLATION_BLOCK_7_END

## Selecionando múltiplas opções

Para habilitar a seleção múltipla, use a propriedade `multiple`. Seu valor padrão é `false`.

GRAVITY_TRANSLATION_BLOCK_8_END

GRAVITY_TRANSLATION_BLOCK_9_END

Shift+clique, Shift+↑/↓ e Shift+Espaço selecionam um intervalo de opções, da opção escolhida por último ao destino.

### Contador

Você pode adicionar um contador de itens selecionados ao componente usando a propriedade `hasCounter`.

GRAVITY_TRANSLATION_BLOCK_10_END

GRAVITY_TRANSLATION_BLOCK_11_END

## Filtrando opções

Para habilitar a seção de filtro, use a propriedade `filterable`. Seu valor padrão é `false`.

GRAVITY_TRANSLATION_BLOCK_12_END

GRAVITY_TRANSLATION_BLOCK_13_END

## A busca pelas primeiras letras

Com o popup aberto e nenhum filtro no caminho, as teclas de caracteres procuram uma opção: a lista move a atividade para a primeira opção cujo texto **começa com** o que foi digitado, o buffer é resetado um segundo após a última tecla, e repetir um caractere cicla pelas opções que começam com ele. Um espaço pertence à consulta enquanto está sendo digitada, então uma legenda com um espaço nela é alcançável — e não seleciona nada até que o buffer esteja vazio novamente. Um caractere que a lista usou para sua busca não alcança os atalhos de teclado da aplicação ao redor.

Em um `Select` `filterable`, as teclas vão para o filtro em vez disso: digitar lá é filtrar.

## Tamanho

Para gerenciar o tamanho padrão do controle e das opções, use a propriedade `size`. Seu tamanho padrão é `m`.

GRAVITY_TRANSLATION_BLOCK_14_END

GRAVITY_TRANSLATION_BLOCK_15_END

## Largura do controle

Por padrão, a largura do controle se estende para corresponder à largura do conteúdo das opções selecionadas. Você pode gerenciá-la usando a propriedade `width`:

`'max'`: Estende para a largura total do pai.

`number`: Aplica a largura em pixels.

GRAVITY_TRANSLATION_BLOCK_16_END

## Largura do popup

Você pode gerenciar a largura do popup com a propriedade `popupWidth`. Os valores disponíveis são:

`'fit'`: Aplica a largura do controle.

`number`: Aplica a largura em pixels.

Pontos a serem observados sobre o comportamento padrão:

- A largura do popup é igual à largura da opção mais larga, mas não maior que `90vw`. Isso não se aplica a um `Select` [virtualizado](#virtualized-list).

- Opções estreitas são estendidas para se ajustar à largura do controle.

GRAVITY_TRANSLATION_BLOCK_17_END

## Lista virtualizada

Uma longa lista de opções é renderizada linha por linha, a menos que você solicite o contrário: cada opção é uma linha DOM. Para renderizar apenas as visíveis, envolva o `Select` em `ListVirtualizer` do ponto de entrada `@gravity-ui/uikit/virtualizer` — o wrapper não precisa de configuração e o popup continua funcionando através do portal. Algumas centenas de opções é onde começa a valer a pena; acima de 150, o `Select` informa isso em um aviso de desenvolvimento.

O ponto de entrada requer `@tanstack/react-virtual`: é uma dependência peer opcional do pacote e deve ser instalada junto com ele.

```tsx
import {Select} from '@gravity-ui/uikit';
import {ListVirtualizer} from '@gravity-ui/uikit/virtualizer';

<ListVirtualizer>
  <Select options={thousandsOfOptions} />
</ListVirtualizer>;
```

O wrapper não precisa ficar ao lado do `Select`: um wrapper com `minItemsCount` na raiz do aplicativo cobre todos os `Select` abaixo dele. Um `Select` com menos opções é renderizado como se não houvesse wrapper — cada opção uma linha DOM, o popup tão largo quanto a opção mais larga. O `Select` conta todas as suas opções, sem os cabeçalhos de grupo e sem o filtro, então digitar não muda a lista.

```tsx
import {Provider} from '@gravity-ui/uikit';
import {ListVirtualizer} from '@gravity-ui/uikit/virtualizer';

<Provider theme="light">
  <ListVirtualizer minItemsCount={50}>
    <App />
  </ListVirtualizer>
</Provider>;
```

Para alterar as configurações de um `Select`, coloque um segundo wrapper diretamente sobre ele. Ele muda apenas o que recebe e pega o restante do que está na raiz: `overscan={20}` mantém o limite, `minItemsCount={0}` virtualiza esse `Select` independentemente do número de suas opções, e `minItemsCount={Infinity}` o mantém simples.

```tsx
import {Select} from '@gravity-ui/uikit';
import {ListVirtualizer} from '@gravity-ui/uikit/virtualizer';

// Sob o wrapper na raiz: este Select é virtualizado independentemente do número de suas opções
<ListVirtualizer minItemsCount={0}>
  <Select options={options} />
</ListVirtualizer>;
```

O código do virtualizador é um bloco próprio e não é carregado para os `Select`s menores. Um `Select` que será virtualizado começa a carregá-lo ao montar; um popup aberto antes de ele chegar mostra suas primeiras opções até que a janela assuma o controle e role para o item selecionado.

Coisas a ter em mente sobre um `Select` virtualizado:

- A largura do popup não é mais ajustada ao comprimento da opção mais longa.

- A largura mínima do popup é igual à largura do controle, ou `100px` se o controle for mais curto.

- A altura de uma linha antes de ser renderizada é obtida de [getOptionHeight](#rendering-options-with-different-heights) e do `size` do `Select`; o `estimateItemSize` do wrapper não é usado, pois o tipo de uma linha de opção não sai do `Select` — passá-lo gera um aviso em desenvolvimento. As propriedades `measure` e `overscan` do wrapper funcionam como [descrito](https://github.com/gravity-ui/uikit/blob/main/src/components/List/README.md#virtualization) para o `List`.

- Um popup renderizado no servidor recebe suas primeiras opções em vez da janela — não há viewport para medi-lo — e a janela assume o controle após a hidratação.

- O wrapper cobre a lista deste `Select`, incluindo a que [renderPopup](#rendering-options-list) coloca na página. Uma lista dentro de uma linha dele, ou um `Select` colocado em tal linha, renderiza cada linha própria: a virtualização de uma lista não alcança o que suas linhas desenham.

- Defina `getOptionHeight` e `renderOption` fora do componente ou memoize-os: uma nova função a cada renderização faz o virtualizador reiniciar suas medições e as linhas serem re-renderizadas.

GRAVITY_TRANSLATION_BLOCK_18_END

## Nome acessível

O gatilho precisa de um nome: `label`, `aria-label`, `aria-labelledby` ou um `<label htmlFor>` apontando para o `id` do `Select`. `label` nomeia o gatilho e fica fora de seu valor; um placeholder não é um nome. Com `renderControl`, o label não é desenhado, então nomeie o controle personalizado você mesmo.

## Uso avançado

Existem muitas maneiras de personalizar seu `Select`.

### Renderizando controle personalizado

Para renderizar um controle personalizado, use a propriedade `renderControl`.

Passe `ref` para seu elemento e espalhe `triggerProps` sobre ele: eles abrem e fecham o popup, carregam o teclado da lista e o ARIA do combobox (`role`, `aria-expanded`, `aria-controls`, `aria-activedescendant`). Um controle que os mantém para si mesmo nem abre nem navega. `triggerProps` também contém `disabled`. Converta o `ref` genérico para um `ref` de botão ao usar `Button`.

GRAVITY_TRANSLATION_BLOCK_19_END

GRAVITY_TRANSLATION_BLOCK_20_END

### Renderizando seção de filtro personalizada

Para renderizar uma seção de filtro personalizada, use a propriedade `renderFilter` e defina a propriedade `filterable` como `true`.

`inputProps` carrega tudo o que o input de um combobox precisa: o valor, os manipuladores, o placeholder e a conexão ARIA — `role`, `aria-label`, `aria-controls`, `aria-activedescendant`, `aria-expanded`, `aria-autocomplete`. Ele também carrega `size: 1`, uma dica de largura em vez de ARIA: permite que o input encolha para o popup em vez de manter os vinte caracteres que um `input` solicita por padrão. Sem eles, o filtro não tem nome acessível e não nomeia nenhuma opção ativa para um leitor de tela. Espalhe-o sobre um `input` simples junto com `ref`. Um componente com sua própria API — `TextInput`, por exemplo — pega as props que possui (`value`, `placeholder`, `onChange`, `onKeyDown`) e passa o restante para o elemento através de `controlProps`, o que um linha de desestruturação faz; `onKeyDown` deve estar entre elas, ela carrega todo o teclado da lista.

GRAVITY_TRANSLATION_BLOCK_21_END

GRAVITY_TRANSLATION_BLOCK_22_END

### Renderizando opções personalizadas

Para renderizar opções personalizadas, use a propriedade `renderOption`. Ela é chamada com a opção e com o
estado de sua linha: `isItemActive`, se a linha é a ativa (aquela que `Enter` aplica);
`selected`, se a opção está selecionada; e `itemHeight`, a altura que a linha resulta — aquela que
[getOptionHeight](#rendering-options-with-different-heights) retornou ou o mínimo do
[size](#size). A própria linha mostra a seleção ao lado do que ela renderiza: um
marcador em um `Select` [múltiplo](#selecting-multiple-options) e um destaque em um único.
Uma opção que desenha sua própria indicação — um `Radio` ou um `Checkbox` de `selected` — desliga-o com `selectionStyle="none"`; sem uma própria, a seleção se torna invisível. Tal controle é decoração — a linha seleciona a opção, e um elemento interativo não é permitido dentro dela: envolva o controle em um elemento com `inert` (`inert=""` antes do React 19) e mantenha o texto da opção fora dele.

`renderOptionGroup` é o mesmo para o cabeçalho de um grupo: o grupo e `{isItemActive, itemHeight}`.

GRAVITY_TRANSLATION_BLOCK_23_END

GRAVITY_TRANSLATION_BLOCK_24_END

### Renderizando opções selecionadas personalizadas

Para renderizar a seleção no controle, use a propriedade `renderSelectedOptions`. Ela é chamada com todas as opções selecionadas na ordem de `value` — um array de um em um select único — e apenas quando há um valor. Um valor sem opção vem como `{value}`, sem `content`. Dê chaves aos elementos retornados quando eles mantiverem estado. O label, placeholder, contador e botão de limpar permanecem com o `Select`. Sem a propriedade, o controle mostra os textos das opções unidos por `, `.

GRAVITY_TRANSLATION_BLOCK_25_END

GRAVITY_TRANSLATION_BLOCK_26_END

### Opções de renderização com alturas diferentes

Uma linha tem a altura do seu conteúdo e não é menor que o mínimo de seu `size` (24, 28, 36 e 44 pixels, como o controle do mesmo tamanho; no celular, toda linha ocupa os 44 de `xl`) — a menos que você defina a altura manualmente. Se precisar renderizar opções com alturas diferentes, você pode usar a propriedade `option.data`. Ela armazenará informações sobre qual altura você precisa definir para as opções, bem como a propriedade `getOptionHeight` para definir esse valor: o número que ela retornar se tornará a altura da linha e a estimativa que o [virtualizador](#virtualized-list) usará para posicionar as linhas.

GRAVITY_TRANSLATION_BLOCK_27_END

GRAVITY_TRANSLATION_BLOCK_28_END

### Renderizando um contador personalizado

Para renderizar um contador personalizado, use a propriedade `renderCounter`. O contador só é exibido quando a seleção múltipla está habilitada (`multiple={true}`) e `hasCounter={true}`.

GRAVITY_TRANSLATION_BLOCK_29_END

GRAVITY_TRANSLATION_BLOCK_30_END

### Renderizando a lista de opções

A propriedade `renderPopup` permite controlar o conteúdo da lista de opções: alterar a ordem dos elementos padrão (filtro, lista), ocultá-los ou adicionar elementos personalizados entre, antes ou depois deles.

GRAVITY_TRANSLATION_BLOCK_31_END

GRAVITY_TRANSLATION_BLOCK_32_END

### Erro

Este estado do `Select` é para entrada incorreta do usuário. Para alterar a aparência do `Select`, use a propriedade `validationState` com o valor `"invalid"`. Opcionalmente, você pode fornecer uma mensagem de erro através da propriedade `errorMessage`. Por padrão, o texto da mensagem é renderizado fora do componente.
Você pode alterar isso com a propriedade `errorPlacement`.

GRAVITY_TRANSLATION_BLOCK_33_END

## Propriedades

| Nome                                                         | Descrição                                                                                                                        | Tipo                                     | Padrão                                                   |
| :----------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------- | :------------------------------------------------------- |
| className                                                    | Controla a classe CSS                                                                                                            | `string`                                 |                                                          |
| defaultValue                                                 | Valores padrão que representam opções selecionadas em caso de uso de estado não controlado                                      | `V[]`                                    |                                                          |
| disabled                                                     | Indica que o controle não pode ser utilizado pelo usuário                                                                        | `boolean`                                | `false`                                                  |
| [filterable](#filtering-options)                             | Indica que o popup de seleção possui uma seção de filtro                                                                       | `boolean`                                | `false`                                                  |
| filterOption                                                 | Usado para comparar a opção com o filtro                                                                                         | `function`                               |                                                          |
| filterPlaceholder                                            | Texto padrão do placeholder da entrada de filtro                                                                                 | `string`                                 |                                                          |
| [getOptionText](#the-text-of-an-option)                      | O texto de uma opção: o gatilho, o filtro e a busca pelas primeiras letras o utilizam                                           | `function`                               | conteúdo da string, caso contrário o valor               |
| [getValueKey](#non-string-values)                            | A chave de string de um valor: o id de sua linha, o campo do formulário, a igualdade de valores                                 | `(value: V) => string`                   | a própria string, `String()` para outro primitivo        |
| [getOptionHeight](#rendering-options-with-different-heights) | Usado para definir a altura de opções personalizadas pelo usuário                                                                | `function`                               |                                                          |
| getOptionGroupHeight                                         | Usado para definir a altura de grupos de opções personalizados pelo usuário                                                      | `function`                               |                                                          |
| hasClear                                                     | Habilita a exibição de um ícone para limpar as opções selecionadas                                                              | `boolean`                                | `false`                                                  |
| id                                                           | Atributo `id` do HTML                                                                                                            | `string`                                 |                                                          |
| label                                                        | Rótulo do controle; no celular, também é o título da folha                                                                       | `string`                                 |                                                          |
| loading                                                      | Adiciona o item de carregamento ao final da lista de opções. Funciona como um indicador de carregamento persistente enquanto a lista de opções está vazia. | `boolean`                                |                                                          |
| [multiple](#selecting-multiple-options)                      | Indica se várias opções podem ser selecionadas na lista                                                                          | `boolean`                                | `false`                                                  |
| name                                                         | Nome do controle                                                                                                                 | `string`                                 |                                                          |
| onBlur                                                       | Handler que é chamado quando o elemento perde o foco.                                                                            | `function`                               |                                                          |
| filter                                                       | Valor do filtro controlado                                                                                                       | `string`                                 | `''`                                                     |
| onFilterChange                                               | Dispara a cada vez após a alteração do filtro                                                                                    | `function`                               |                                                          |
| onFocus                                                      | Handler que é chamado quando o elemento ganha foco                                                                               | `function`                               |                                                          |
| onLoadMore                                                   | Dispara quando o indicador de carregamento fica visível                                                                          | `function`                               |                                                          |
| onOpenChange                                                 | Dispara a cada vez após a alteração da visibilidade do popup                                                                     | `function`                               |                                                          |
| onUpdate                                                     | Dispara quando uma alteração no valor do `Select` é confirmada pelo usuário                                                     | `function`                               |                                                          |
| [options](#options)                                          | Opções para selecionar                                                                                                           | `SelectOptions`                          |                                                          |
| pin                                                          | Vista da borda do controle                                                                                                       | `string`                                 | `'round-round'`                                          |
| placeholder                                                  | Texto do placeholder                                                                                                             | `string`                                 |                                                          |
| popupClassName                                               | Classe CSS do popup com a lista de opções                                                                                        | `string`                                 |                                                          |
| popupPlacement                                               | Posicionamento do popup                                                                                                          | `PopupPlacement` `Array<PopupPlacement>` | `['bottom-start', 'bottom-end', 'top-start', 'top-end']` |
| [popupWidth](#popup-width)                                   | Largura do popup                                                                                                                 | `number \| 'fit'`                        |                                                          |
| sheetClassName                                               | Classe CSS da folha                                                                                                              | `string`                                 |                                                          |
| qa                                                           | Atributo de ID de teste (`data-qa`)                                                                                              | `string`                                 |                                                          |
| [renderControl](#rendering-custom-control)                   | Usado para renderizar o controle do usuário                                                                                      | `function`                               |                                                          |
| [renderCounter](#rendering-custom-counter)                   | Usado para renderizar o contador do usuário. Funciona apenas com [hasCounter](#counter).                                         | `function`                               |                                                          |
| renderEmptyOptions                                           | Usado para renderizar um nó para uma lista de opções vazia                                                                       | `function`                               |                                                          |
| [renderFilter](#rendering-custom-filter-section)             | Usado para renderizar a seção de filtro do usuário                                                                               | `function`                               |                                                          |
| [renderOption](#rendering-custom-options)                    | Usado para renderizar as opções do usuário                                                                                       | `function`                               |                                                          |
| renderOptionGroup                                            | Usado para renderizar grupos de opções do usuário                                                                                | `function`                               |                                                          |
| [renderSelectedOptions](#rendering-custom-selected-options)  | Usado para renderizar a seleção no controle                                                                                      | `function`                               |                                                          |
| [renderPopup](#rendering-options-list)                       | Usado para renderizar o conteúdo da lista de opções                                                                              | `function`                               |                                                          |
| [selectionStyle](#rendering-custom-options)                  | Como uma linha mostra que sua opção está selecionada: a marca de seleção ou destaque (`auto`) ou nada (`none`)                  | `'auto' \| 'none'`                       | `'auto'`                                                 |
| [size](#size)                                                | Tamanho do controle / opções                                                                                                     | `string`                                 | `'m'`                                                    |
| value                                                        | Valores que representam opções selecionadas                                                                                      | `V[]`                                    |                                                          |
| view                                                         | Vista do controle                                                                                                                | `string`                                 | `'normal'`                                               |
| [width](#control-width)                                      | Largura do controle                                                                                                              | `string \| number`                       | `undefined`                                              |
| errorMessage                                                 | Texto do erro                                                                                                                    | `string`                                 |                                                          |
| errorPlacement                                               | Posição do erro                                                                                                                  | `outside` `inside`                       | `outside`                                                |
| validationState                                              | Estado de validação                                                                                                              | `"invalid"`                              |                                                          |
| [hasCounter](#counter)                                       | Mostra a contagem de opções selecionadas. O contador aparece apenas quando a seleção [múltipla](#selecting-multiple-options) está habilitada. | `boolean`                                |                                                          |
GRAVITY_TRANSLATION_BLOCK_1_END
GRAVITY_TRANSLATION_BLOCK_2_END
GRAVITY_TRANSLATION_BLOCK_3_END
GRAVITY_TRANSLATION_BLOCK_4_END
GRAVITY_TRANSLATION_BLOCK_5_END
GRAVITY_TRANSLATION_BLOCK_6_END
GRAVITY_TRANSLATION_BLOCK_7_END
GRAVITY_TRANSLATION_BLOCK_8_END
GRAVITY_TRANSLATION_BLOCK_9_END
GRAVITY_TRANSLATION_BLOCK_10_END
GRAVITY_TRANSLATION_BLOCK_11_END
GRAVITY_TRANSLATION_BLOCK_12_END
GRAVITY_TRANSLATION_BLOCK_13_END
GRAVITY_TRANSLATION_BLOCK_14_END
GRAVITY_TRANSLATION_BLOCK_15_END
GRAVITY_TRANSLATION_BLOCK_16_END
GRAVITY_TRANSLATION_BLOCK_17_END
GRAVITY_TRANSLATION_BLOCK_18_END
GRAVITY_TRANSLATION_BLOCK_19_END
GRAVITY_TRANSLATION_BLOCK_20_END
GRAVITY_TRANSLATION_BLOCK_21_END
GRAVITY_TRANSLATION_BLOCK_22_END
GRAVITY_TRANSLATION_BLOCK_23_END
GRAVITY_TRANSLATION_BLOCK_24_END
GRAVITY_TRANSLATION_BLOCK_25_END
GRAVITY_TRANSLATION_BLOCK_26_END
GRAVITY_TRANSLATION_BLOCK_27_END
GRAVITY_TRANSLATION_BLOCK_28_END
GRAVITY_TRANSLATION_BLOCK_29_END
GRAVITY_TRANSLATION_BLOCK_30_END
GRAVITY_TRANSLATION_BLOCK_31_END
GRAVITY_TRANSLATION_BLOCK_32_END
GRAVITY_TRANSLATION_BLOCK_33_END
GRAVITY_TRANSLATION_BLOCK_34_END
GRAVITY_TRANSLATION_BLOCK_35_END
GRAVITY_TRANSLATION_BLOCK_36_END
GRAVITY_TRANSLATION_BLOCK_37_END
GRAVITY_TRANSLATION_BLOCK_38_END
GRAVITY_TRANSLATION_BLOCK_39_END
GRAVITY_TRANSLATION_BLOCK_40_END
GRAVITY_TRANSLATION_BLOCK_41_END
GRAVITY_TRANSLATION_BLOCK_42_END
GRAVITY_TRANSLATION_BLOCK_43_END
GRAVITY_TRANSLATION_BLOCK_44_END
GRAVITY_TRANSLATION_BLOCK_45_END
GRAVITY_TRANSLATION_BLOCK_46_END
GRAVITY_TRANSLATION_BLOCK_47_END
GRAVITY_TRANSLATION_BLOCK_48_END
GRAVITY_TRANSLATION_BLOCK_49_END
GRAVITY_TRANSLATION_BLOCK_50_END
GRAVITY_TRANSLATION_BLOCK_51_END
GRAVITY_TRANSLATION_BLOCK_52_END
GRAVITY_TRANSLATION_BLOCK_53_END
GRAVITY_TRANSLATION_BLOCK_54_END
GRAVITY_TRANSLATION_BLOCK_55_END
GRAVITY_TRANSLATION_BLOCK_56_END
GRAVITY_TRANSLATION_BLOCK_57_END
GRAVITY_TRANSLATION_BLOCK_58_END
GRAVITY_TRANSLATION_BLOCK_59_END
GRAVITY_TRANSLATION_BLOCK_60_END
GRAVITY_TRANSLATION_BLOCK_61_END
GRAVITY_TRANSLATION_BLOCK_62_END
GRAVITY_TRANSLATION_BLOCK_63_END
GRAVITY_TRANSLATION_BLOCK_64_END
GRAVITY_TRANSLATION_BLOCK_65_END
GRAVITY_TRANSLATION_BLOCK_66_END
GRAVITY_TRANSLATION_BLOCK_67_END
GRAVITY_TRANSLATION_BLOCK_68_END
GRAVITY_TRANSLATION_BLOCK_69_END
GRAVITY_TRANSLATION_BLOCK_70_END
GRAVITY_TRANSLATION_BLOCK_71_END
GRAVITY_TRANSLATION_BLOCK_72_END
GRAVITY_TRANSLATION_BLOCK_73_END
GRAVITY_TRANSLATION_BLOCK_74_END
GRAVITY_TRANSLATION_BLOCK_75_END
GRAVITY_TRANSLATION_BLOCK_76_END
GRAVITY_TRANSLATION_BLOCK_77_END
GRAVITY_TRANSLATION_BLOCK_78_END
GRAVITY_TRANSLATION_BLOCK_79_END
GRAVITY_TRANSLATION_BLOCK_80_END
GRAVITY_TRANSLATION_BLOCK_81_END
GRAVITY_TRANSLATION_BLOCK_82_END
GRAVITY_TRANSLATION_BLOCK_83_END
GRAVITY_TRANSLATION_BLOCK_84_END
GRAVITY_TRANSLATION_BLOCK_85_END
GRAVITY_TRANSLATION_BLOCK_86_END
GRAVITY_TRANSLATION_BLOCK_87_END
GRAVITY_TRANSLATION_BLOCK_88_END
GRAVITY_TRANSLATION_BLOCK_89_END
GRAVITY_TRANSLATION_BLOCK_90_END
GRAVITY_TRANSLATION_BLOCK_91_END
GRAVITY_TRANSLATION_BLOCK_92_END
GRAVITY_TRANSLATION_BLOCK_93_END
GRAVITY_TRANSLATION_BLOCK_94_END
GRAVITY_TRANSLATION_BLOCK_95_END
GRAVITY_TRANSLATION_BLOCK_96_END
GRAVITY_TRANSLATION_BLOCK_97_END
GRAVITY_TRANSLATION_BLOCK_98_END
GRAVITY_TRANSLATION_BLOCK_99_END
GRAVITY_TRANSLATION_BLOCK_100_END
GRAVITY_TRANSLATION_BLOCK_101_END
GRAVITY_TRANSLATION_BLOCK_102_END
GRAVITY_TRANSLATION_BLOCK_103_END
GRAVITY_TRANSLATION_BLOCK_104_END
GRAVITY_TRANSLATION_BLOCK_105_END
GRAVITY_TRANSLATION_BLOCK_106_END
GRAVITY_TRANSLATION_BLOCK_107_END
GRAVITY_TRANSLATION_BLOCK_108_END
GRAVITY_TRANSLATION_BLOCK_109_END
GRAVITY_TRANSLATION_BLOCK_110_END
GRAVITY_TRANSLATION_BLOCK_111_END
GRAVITY_TRANSLATION_BLOCK_112_END
GRAVITY_TRANSLATION_BLOCK_113_END
GRAVITY_TRANSLATION_BLOCK_114_END
GRAVITY_TRANSLATION_BLOCK_115_END
GRAVITY_TRANSLATION_BLOCK_116_END
GRAVITY_TRANSLATION_BLOCK_117_END
GRAVITY_TRANSLATION_BLOCK_118_END
GRAVITY_TRANSLATION_BLOCK_119_END
GRAVITY_TRANSLATION_BLOCK_120_END
GRAVITY_TRANSLATION_BLOCK_121_END
GRAVITY_TRANSLATION_BLOCK_122_END
GRAVITY_TRANSLATION_BLOCK_123_END
GRAVITY_TRANSLATION_BLOCK_124_END
GRAVITY_TRANSLATION_BLOCK_125_END
GRAVITY_TRANSLATION_BLOCK_126_END
GRAVITY_TRANSLATION_BLOCK_127_END
GRAVITY_TRANSLATION_BLOCK_128_END
GRAVITY_TRANSLATION_BLOCK_129_END
GRAVITY_TRANSLATION_BLOCK_130_END
GRAVITY_TRANSLATION_BLOCK_131_END
GRAVITY_TRANSLATION_BLOCK_132_END
GRAVITY_TRANSLATION_BLOCK_133_END
GRAVITY_TRANSLATION_BLOCK_134_END
GRAVITY_TRANSLATION_BLOCK_135_END
GRAVITY_TRANSLATION_BLOCK_136_END
GRAVITY_TRANSLATION_BLOCK_137_END
GRAVITY_TRANSLATION_BLOCK_138_END
GRAVITY_TRANSLATION_BLOCK_139_END
GRAVITY_TRANSLATION_BLOCK_140_END
GRAVITY_TRANSLATION_BLOCK_141_END
GRAVITY_TRANSLATION_BLOCK_142_END
GRAVITY_TRANSLATION_BLOCK_143_END
GRAVITY_TRANSLATION_BLOCK_144_END
GRAVITY_TRANSLATION_BLOCK_145_END
GRAVITY_TRANSLATION_BLOCK_146_END
GRAVITY_TRANSLATION_BLOCK_147_END
GRAVITY_TRANSLATION_BLOCK_148_END
GRAVITY_TRANSLATION_BLOCK_149_END
GRAVITY_TRANSLATION_BLOCK_150_END
GRAVITY_TRANSLATION_BLOCK_151_END
GRAVITY_TRANSLATION_BLOCK_152_END
GRAVITY_TRANSLATION_BLOCK_153_END
GRAVITY_TRANSLATION_BLOCK_154_END
GRAVITY_TRANSLATION_BLOCK_155_END
GRAVITY_TRANSLATION_BLOCK_156_END
GRAVITY_TRANSLATION_BLOCK_157_END
GRAVITY_TRANSLATION_BLOCK_158_END
GRAVITY_TRANSLATION_BLOCK_159_END
GRAVITY_TRANSLATION_BLOCK_160_END
GRAVITY_TRANSLATION_BLOCK_161_END
GRAVITY_TRANSLATION_BLOCK_162_END
GRAVITY_TRANSLATION_BLOCK_163_END
GRAVITY_TRANSLATION_BLOCK_164_END
GRAVITY_TRANSLATION_BLOCK_165_END
GRAVITY_TRANSLATION_BLOCK_166_END
GRAVITY_TRANSLATION_BLOCK_167_END
GRAVITY_TRANSLATION_BLOCK_168_END
GRAVITY_TRANSLATION_BLOCK_169_END
GRAVITY_TRANSLATION_BLOCK_170_END
GRAVITY_TRANSLATION_BLOCK_171_END
GRAVITY_TRANSLATION_BLOCK_172_END
GRAVITY_TRANSLATION_BLOCK_173_END
GRAVITY_TRANSLATION_BLOCK_174_END
GRAVITY_TRANSLATION_BLOCK_175_END
GRAVITY_TRANSLATION_BLOCK_176_END
GRAVITY_TRANSLATION_BLOCK_177_END
GRAVITY_TRANSLATION_BLOCK_178_END
GRAVITY_TRANSLATION_BLOCK_179_END
GRAVITY_TRANSLATION_BLOCK_180_END
GRAVITY_TRANSLATION_BLOCK_181_END
GRAVITY_TRANSLATION_BLOCK_182_END
GRAVITY_TRANSLATION_BLOCK_183_END
GRAVITY_TRANSLATION_BLOCK_184_END
GRAVITY_TRANSLATION_BLOCK_185_END
GRAVITY_TRANSLATION_BLOCK_186_END
GRAVITY_TRANSLATION_BLOCK_187_END
GRAVITY_TRANSLATION_BLOCK_188_END
GRAVITY_TRANSLATION_BLOCK_189_END
GRAVITY_TRANSLATION_BLOCK_190_END
GRAVITY_TRANSLATION_BLOCK_191_END
GRAVITY_TRANSLATION_BLOCK_192_END
GRAVITY_TRANSLATION_BLOCK_193_END
GRAVITY_TRANSLATION_BLOCK_194_END
GRAVITY_TRANSLATION_BLOCK_195_END
GRAVITY_TRANSLATION_BLOCK_196_END
GRAVITY_TRANSLATION_BLOCK_197_END
GRAVITY_TRANSLATION_BLOCK_198_END
GRAVITY_TRANSLATION_BLOCK_199_END
GRAVITY_TRANSLATION_BLOCK_200_END
GRAVITY_TRANSLATION_BLOCK_201_END
GRAVITY_TRANSLATION_BLOCK_202_END
GRAVITY_TRANSLATION_BLOCK_203_END
GRAVITY_TRANSLATION_BLOCK_204_END
GRAVITY_TRANSLATION_BLOCK_205_END
GRAVITY_TRANSLATION_BLOCK_206_END
GRAVITY_TRANSLATION_BLOCK_207_END
GRAVITY_TRANSLATION_BLOCK_208_END
GRAVITY_TRANSLATION_BLOCK_209_END
GRAVITY_TRANSLATION_BLOCK_210_END
GRAVITY_TRANSLATION_BLOCK_211_END
GRAVITY_TRANSLATION_BLOCK_212_END
GRAVITY_TRANSLATION_BLOCK_213_END
GRAVITY_TRANSLATION_BLOCK_214_END
GRAVITY_TRANSLATION_BLOCK_215_END
GRAVITY_TRANSLATION_BLOCK_216_END
GRAVITY_TRANSLATION_BLOCK_217_END
GRAVITY_TRANSLATION_BLOCK_218_END
GRAVITY_TRANSLATION_BLOCK_219_END
GRAVITY_TRANSLATION_BLOCK_220_END
GRAVITY_TRANSLATION_BLOCK_221_END
GRAVITY_TRANSLATION_BLOCK_222_END
GRAVITY_TRANSLATION_BLOCK_223_END
GRAVITY_TRANSLATION_BLOCK_224_END
GRAVITY_TRANSLATION_BLOCK_225_END
GRAVITY_TRANSLATION_BLOCK_226_END
GRAVITY_TRANSLATION_BLOCK_227_END
GRAVITY_TRANSLATION_BLOCK_228_END
GRAVITY_TRANSLATION_BLOCK_229_END
GRAVITY_TRANSLATION_BLOCK_230_END
GRAVITY_TRANSLATION_BLOCK_231_END
GRAVITY_TRANSLATION_BLOCK_232_END
GRAVITY_TRANSLATION_BLOCK_233_END
GRAVITY_TRANSLATION_BLOCK_234_END
GRAVITY_TRANSLATION_BLOCK_235_END
GRAVITY_TRANSLATION_BLOCK_236_END
GRAVITY_TRANSLATION_BLOCK_237_END
GRAVITY_TRANSLATION_BLOCK_238_END
GRAVITY_TRANSLATION_BLOCK_239_END
GRAVITY_TRANSLATION_BLOCK_240_END
GRAVITY_TRANSLATION_BLOCK_241_END
GRAVITY_TRANSLATION_BLOCK_242_END
GRAVITY_TRANSLATION_BLOCK_243_END
GRAVITY_TRANSLATION_BLOCK_244_END
GRAVITY_TRANSLATION_BLOCK_245_END
GRAVITY_TRANSLATION_BLOCK_246_END
GRAVITY_TRANSLATION_BLOCK_247_END
GRAVITY_TRANSLATION_BLOCK_248_END
GRAVITY_TRANSLATION_BLOCK_249_END
GRAVITY_TRANSLATION_BLOCK_250_END
GRAVITY_TRANSLATION_BLOCK_251_END
GRAVITY_TRANSLATION_BLOCK_252_END
GRAVITY_TRANSLATION_BLOCK_253_END
GRAVITY_TRANSLATION_BLOCK_254_END
GRAVITY_TRANSLATION_BLOCK_255_END
GRAVITY_TRANSLATION_BLOCK_256_END
GRAVITY_TRANSLATION_BLOCK_257_END
GRAVITY_TRANSLATION_BLOCK_258_END
GRAVITY_TRANSLATION_BLOCK_259_END
GRAVITY_TRANSLATION_BLOCK_260_END
GRAVITY_TRANSLATION_BLOCK_261_END
GRAVITY_TRANSLATION_BLOCK_262_END
GRAVITY_TRANSLATION_BLOCK_263_END
GRAVITY_TRANSLATION_BLOCK_264_END
GRAVITY_TRANSLATION_BLOCK_265_END
GRAVITY_TRANSLATION_BLOCK_266_END
GRAVITY_TRANSLATION_BLOCK_267_END
GRAVITY_TRANSLATION_BLOCK_268_END
GRAVITY_TRANSLATION_BLOCK_269_END
GRAVITY_TRANSLATION_BLOCK_270_END
GRAVITY_TRANSLATION_BLOCK_271_END
GRAVITY_TRANSLATION_BLOCK_272_END
GRAVITY_TRANSLATION_BLOCK_273_END
GRAVITY_TRANSLATION_BLOCK_274_END
GRAVITY_TRANSLATION_BLOCK_275_END
GRAVITY_TRANSLATION_BLOCK_276_END
GRAVITY_TRANSLATION_BLOCK_277_END
GRAVITY_TRANSLATION_BLOCK_278_END
GRAVITY_TRANSLATION_BLOCK_279_END
GRAVITY_TRANSLATION_BLOCK_280_END
GRAVITY_TRANSLATION_BLOCK_281_END
GRAVITY_TRANSLATION_BLOCK_282_END
GRAVITY_TRANSLATION_BLOCK_283_END
GRAVITY_TRANSLATION_BLOCK_284_END
GRAVITY_TRANSLATION_BLOCK_285_END
GRAVITY_TRANSLATION_BLOCK_286_END
GRAVITY_TRANSLATION_BLOCK_287_END
GRAVITY_TRANSLATION_BLOCK_288_END
GRAVITY_TRANSLATION_BLOCK_289_END
GRAVITY_TRANSLATION_BLOCK_290_END
GRAVITY_TRANSLATION_BLOCK_291_END
GRAVITY_TRANSLATION_BLOCK_292_END
GRAVITY_TRANSLATION_BLOCK_293_END
GRAVITY_TRANSLATION_BLOCK_294_END
GRAVITY_TRANSLATION_BLOCK_295_END
GRAVITY_TRANSLATION_BLOCK_296_END
GRAVITY_TRANSLATION_BLOCK_297_END
GRAVITY_TRANSLATION_BLOCK_298_END
GRAVITY_TRANSLATION_BLOCK_299_END
GRAVITY_TRANSLATION_BLOCK_300_END
GRAVITY_TRANSLATION_BLOCK_301_END
GRAVITY_TRANSLATION_BLOCK_302_END
GRAVITY_TRANSLATION_BLOCK_303_END
GRAVITY_TRANSLATION_BLOCK_304_END
GRAVITY_TRANSLATION_BLOCK_305_END
GRAVITY_TRANSLATION_BLOCK_306_END
GRAVITY_TRANSLATION_BLOCK_307_END
GRAVITY_TRANSLATION_BLOCK_308_END
GRAVITY_TRANSLATION_BLOCK_309_END
GRAVITY_TRANSLATION_BLOCK_310_END
GRAVITY_TRANSLATION_BLOCK_311_END
GRAVITY_TRANSLATION_BLOCK_312_END
GRAVITY_TRANSLATION_BLOCK_313_END
GRAVITY_TRANSLATION_BLOCK_314_END
GRAVITY_TRANSLATION_BLOCK_315_END
GRAVITY_TRANSLATION_BLOCK_316_END
GRAVITY_TRANSLATION_BLOCK_317_END
GRAVITY_TRANSLATION_BLOCK_318_END
GRAVITY_TRANSLATION_BLOCK_319_END
GRAVITY_TRANSLATION_BLOCK_320_END
GRAVITY_TRANSLATION_BLOCK_321_END
GRAVITY_TRANSLATION_BLOCK_322_END
GRAVITY_TRANSLATION_BLOCK_323_END
GRAVITY_TRANSLATION_BLOCK_324_END
GRAVITY_TRANSLATION_BLOCK_325_END
GRAVITY_TRANSLATION_BLOCK_326_END
GRAVITY_TRANSLATION_BLOCK_327_END
GRAVITY_TRANSLATION_BLOCK_328_END
GRAVITY_TRANSLATION_BLOCK_329_END
GRAVITY_TRANSLATION_BLOCK_330_END
GRAVITY_TRANSLATION_BLOCK_331_END
GRAVITY_TRANSLATION_BLOCK_332_END
GRAVITY_TRANSLATION_BLOCK_333_END
GRAVITY_TRANSLATION_BLOCK_334_END
GRAVITY_TRANSLATION_BLOCK_335_END
GRAVITY_TRANSLATION_BLOCK_336_END
GRAVITY_TRANSLATION_BLOCK_337_END
GRAVITY_TRANSLATION_BLOCK_338_END
GRAVITY_TRANSLATION_BLOCK_339_END
GRAVITY_TRANSLATION_BLOCK_340_END
GRAVITY_TRANSLATION_BLOCK_341_END
GRAVITY_TRANSLATION_BLOCK_342_END
GRAVITY_TRANSLATION_BLOCK_343_END
GRAVITY_TRANSLATION_BLOCK_344_END
GRAVITY_TRANSLATION_BLOCK_345_END
GRAVITY_TRANSLATION_BLOCK_346_END
GRAVITY_TRANSLATION_BLOCK_347_END
GRAVITY_TRANSLATION_BLOCK_348_END
GRAVITY_TRANSLATION_BLOCK_349_END
GRAVITY_TRANSLATION_BLOCK_350_END
GRAVITY_TRANSLATION_BLOCK_351_END
GRAVITY_TRANSLATION_BLOCK_352_END
GRAVITY_TRANSLATION_BLOCK_353_END
GRAVITY_TRANSLATION_BLOCK_354_END
GRAVITY_TRANSLATION_BLOCK_355_END
GRAVITY_TRANSLATION_BLOCK_356_END
GRAVITY_TRANSLATION_BLOCK_357_END
GRAVITY_TRANSLATION_BLOCK_358_END
GRAVITY_TRANSLATION_BLOCK_359_END
GRAVITY_TRANSLATION_BLOCK_360_END
GRAVITY_TRANSLATION_BLOCK_361_END
GRAVITY_TRANSLATION_BLOCK_362_END
GRAVITY_TRANSLATION_BLOCK_363_END
GRAVITY_TRANSLATION_BLOCK_364_END
GRAVITY_TRANSLATION_BLOCK_365_END
GRAVITY_TRANSLATION_BLOCK_366_END
GRAVITY_TRANSLATION_BLOCK_367_END
GRAVITY_TRANSLATION_BLOCK_368_END
GRAVITY_TRANSLATION_BLOCK_369_END
GRAVITY_TRANSLATION_BLOCK_370_END
GRAVITY_TRANSLATION_BLOCK_371_END
GRAVITY_TRANSLATION_BLOCK_372_END
GRAVITY_TRANSLATION_BLOCK_373_END
GRAVITY_TRANSLATION_BLOCK_374_END
GRAVITY_TRANSLATION_BLOCK_375_END
GRAVITY_TRANSLATION_BLOCK_376_END
GRAVITY_TRANSLATION_BLOCK_377_END
GRAVITY_TRANSLATION_BLOCK_378_END
GRAVITY_TRANSLATION_BLOCK_379_END
GRAVITY_TRANSLATION_BLOCK_380_END
GRAVITY_TRANSLATION_BLOCK_381_END
GRAVITY_TRANSLATION_BLOCK_382_END
GRAVITY_TRANSLATION_BLOCK_383_END
GRAVITY_TRANSLATION_BLOCK_384_END
GRAVITY_TRANSLATION_BLOCK_385_END
GRAVITY_TRANSLATION_BLOCK_386_END
GRAVITY_TRANSLATION_BLOCK_387_END
GRAVITY_TRANSLATION_BLOCK_388_END
GRAVITY_TRANSLATION_BLOCK_389_END
GRAVITY_TRANSLATION_BLOCK_390_END
GRAVITY_TRANSLATION_BLOCK_391_END
GRAVITY_TRANSLATION_BLOCK_392_END
GRAVITY_TRANSLATION_BLOCK_393_END
GRAVITY_TRANSLATION_BLOCK_394_END
GRAVITY_TRANSLATION_BLOCK_395_END
GRAVITY_TRANSLATION_BLOCK_396_END
GRAVITY_TRANSLATION_BLOCK_397_END
GRAVITY_TRANSLATION_BLOCK_398_END
GRAVITY_TRANSLATION_BLOCK_399_END
GRAVITY_TRANSLATION_BLOCK_400_END
GRAVITY_TRANSLATION_BLOCK_401_END
GRAVITY_TRANSLATION_BLOCK_402_END
GRAVITY_TRANSLATION_BLOCK_403_END
GRAVITY_TRANSLATION_BLOCK_404_END
GRAVITY_TRANSLATION_BLOCK_405_END
GRAVITY_TRANSLATION_BLOCK_406_END
GRAVITY_TRANSLATION_BLOCK_407_END
GRAVITY_TRANSLATION_BLOCK_408_END
GRAVITY_TRANSLATION_BLOCK_409_END
GRAVITY_TRANSLATION_BLOCK_410_END
GRAVITY_TRANSLATION_BLOCK_411_END
GRAVITY_TRANSLATION_BLOCK_412_END
GRAVITY_TRANSLATION_BLOCK_413_END
GRAVITY_TRANSLATION_BLOCK_414_END
GRAVITY_TRANSLATION_BLOCK_415_END
GRAVITY_TRANSLATION_BLOCK_416_END
GRAVITY_TRANSLATION_BLOCK_417_END
GRAVITY_TRANSLATION_BLOCK_418_END
GRAVITY_TRANSLATION_BLOCK_419_END
GRAVITY_TRANSLATION_BLOCK_420_END
GRAVITY_TRANSLATION_BLOCK_421_END
GRAVITY_TRANSLATION_BLOCK_422_END
GRAVITY_TRANSLATION_BLOCK_423_END
GRAVITY_TRANSLATION_BLOCK_424_END
GRAVITY_TRANSLATION_BLOCK_425_END
GRAVITY_TRANSLATION_BLOCK_426_END
GRAVITY_TRANSLATION_BLOCK_427_END
GRAVITY_TRANSLATION_BLOCK_428_END
GRAVITY_TRANSLATION_BLOCK_429_END
GRAVITY_TRANSLATION_BLOCK_430_END
GRAVITY_TRANSLATION_BLOCK_431_END
GRAVITY_TRANSLATION_BLOCK_432_END
GRAVITY_TRANSLATION_BLOCK_433_END
GRAVITY_TRANSLATION_BLOCK_434_END
GRAVITY_TRANSLATION_BLOCK_435_END
GRAVITY_TRANSLATION_BLOCK_436_END
GRAVITY_TRANSLATION_BLOCK_437_END
GRAVITY_TRANSLATION_BLOCK_438_END
GRAVITY_TRANSLATION_BLOCK_439_END
GRAVITY_TRANSLATION_BLOCK_440_END
GRAVITY_TRANSLATION_BLOCK_441_END
GRAVITY_TRANSLATION_BLOCK_442_END
GRAVITY_TRANSLATION_BLOCK_443_END
GRAVITY_TRANSLATION_BLOCK_444_END
GRAVITY_TRANSLATION_BLOCK_445_END
GRAVITY_TRANSLATION_BLOCK_446_END
GRAVITY_TRANSLATION_BLOCK_447_END
GRAVITY_TRANSLATION_BLOCK_448_END
GRAVITY_TRANSLATION_BLOCK_449_END
GRAVITY_TRANSLATION_BLOCK_450_END
GRAVITY_TRANSLATION_BLOCK_451_END
GRAVITY_TRANSLATION_BLOCK_452_END
GRAVITY_TRANSLATION_BLOCK_453_END
GRAVITY_TRANSLATION_BLOCK_454_END
GRAVITY_TRANSLATION_BLOCK_455_END
GRAVITY_TRANSLATION_BLOCK_456_END
GRAVITY_TRANSLATION_BLOCK_457_END
GRAVITY_TRANSLATION_BLOCK_458_END
GRAVITY_TRANSLATION_BLOCK_459_END
GRAVITY_TRANSLATION_BLOCK_460_END
GRAVITY_TRANSLATION_BLOCK_461_END
GRAVITY_TRANSLATION_BLOCK_462_END
GRAVITY_TRANSLATION_BLOCK_463_END
GRAVITY_TRANSLATION_BLOCK_464_END
GRAVITY_TRANSLATION_BLOCK_465_END
GRAVITY_TRANSLATION_BLOCK_466_END
GRAVITY_TRANSLATION_BLOCK_467_END
GRAVITY_TRANSLATION_BLOCK_468_END
GRAVITY_TRANSLATION_BLOCK_469_END
GRAVITY_TRANSLATION_BLOCK_470_END
GRAVITY_TRANSLATION_BLOCK_471_END
GRAVITY_TRANSLATION_BLOCK_472_END
GRAVITY_TRANSLATION_BLOCK_473_END
GRAVITY_TRANSLATION_BLOCK_474_END
GRAVITY_TRANSLATION_BLOCK_475_END
GRAVITY_TRANSLATION_BLOCK_476_END
GRAVITY_TRANSLATION_BLOCK_477_END
GRAVITY_TRANSLATION_BLOCK_478_END
GRAVITY_TRANSLATION_BLOCK_479_END
GRAVITY_TRANSLATION_BLOCK_480_END
GRAVITY_TRANSLATION_BLOCK_481_END
GRAVITY_TRANSLATION_BLOCK_482_END
GRAVITY_TRANSLATION_BLOCK_483_END
GRAVITY_TRANSLATION_BLOCK_484_END
GRAVITY_TRANSLATION_BLOCK_485_END
GRAVITY_TRANSLATION_BLOCK_486_END
GRAVITY_TRANSLATION_BLOCK_487_END
GRAVITY_TRANSLATION_BLOCK_488_END
GRAVITY_TRANSLATION_BLOCK_489_END
GRAVITY_TRANSLATION_BLOCK_490_END
GRAVITY_TRANSLATION_BLOCK_491_END
GRAVITY_TRANSLATION_BLOCK_492_END
GRAVITY_TRANSLATION_BLOCK_493_END
GRAVITY_TRANSLATION_BLOCK_494_END
GRAVITY_TRANSLATION_BLOCK_495_END
GRAVITY_TRANSLATION_BLOCK_496_END
GRAVITY_TRANSLATION_BLOCK_497_END
GRAVITY_TRANSLATION_BLOCK_498_END
GRAVITY_TRANSLATION_BLOCK_499_END
GRAVITY_TRANSLATION_BLOCK_500_END
GRAVITY_TRANSLATION_BLOCK_501_END
GRAVITY_TRANSLATION_BLOCK_502_END
GRAVITY_TRANSLATION_BLOCK_503_END
GRAVITY_TRANSLATION_BLOCK_504_END
GRAVITY_TRANSLATION_BLOCK_505_END
GRAVITY_TRANSLATION_BLOCK_506_END
GRAVITY_TRANSLATION_BLOCK_507_END
GRAVITY_TRANSLATION_BLOCK_508_END
GRAVITY_TRANSLATION_BLOCK_509_END
GRAVITY_TRANSLATION_BLOCK_510_END
GRAVITY_TRANSLATION_BLOCK_511_END
GRAVITY_TRANSLATION_BLOCK_512_END
GRAVITY_TRANSLATION_BLOCK_513_END
GRAVITY_TRANSLATION_BLOCK_514_END
GRAVITY_TRANSLATION_BLOCK_515_END
GRAVITY_TRANSLATION_BLOCK_516_END
GRAVITY_TRANSLATION_BLOCK_517_END
GRAVITY_TRANSLATION_BLOCK_518_END
GRAVITY_TRANSLATION_BLOCK_519_END
GRAVITY_TRANSLATION_BLOCK_520_END
GRAVITY_TRANSLATION_BLOCK_521_END
GRAVITY_TRANSLATION_BLOCK_522_END
GRAVITY_TRANSLATION_BLOCK_523_END
GRAVITY_TRANSLATION_BLOCK_524_END
GRAVITY_TRANSLATION_BLOCK_525_END
GRAVITY_TRANSLATION_BLOCK_526_END
GRAVITY_TRANSLATION_BLOCK_527_END
GRAVITY_TRANSLATION_BLOCK_528_END
GRAVITY_TRANSLATION_BLOCK_529_END
GRAVITY_TRANSLATION_BLOCK_530_END
GRAVITY_TRANSLATION_BLOCK_531_END
GRAVITY_TRANSLATION_BLOCK_532_END
GRAVITY_TRANSLATION_BLOCK_533_END
GRAVITY_TRANSLATION_BLOCK_534_END
GRAVITY_TRANSLATION_BLOCK_535_END
GRAVITY_TRANSLATION_BLOCK_536_END
GRAVITY_TRANSLATION_BLOCK_537_END
GRAVITY_TRANSLATION_BLOCK_538_END
GRAVITY_TRANSLATION_BLOCK_539_END
GRAVITY_TRANSLATION_BLOCK_540_END
GRAVITY_TRANSLATION_BLOCK_541_END
GRAVITY_TRANSLATION_BLOCK_542_END
GRAVITY_TRANSLATION_BLOCK_543_END
GRAVITY_TRANSLATION_BLOCK_544_END
GRAVITY_TRANSLATION_BLOCK_545_END
GRAVITY_TRANSLATION_BLOCK_546_END
GRAVITY_TRANSLATION_BLOCK_547_END
GRAVITY_TRANSLATION_BLOCK_548_END
GRAVITY_TRANSLATION_BLOCK_549_END
GRAVITY_TRANSLATION_BLOCK_550_END
GRAVITY_TRANSLATION_BLOCK_551_END
GRAVITY_TRANSLATION_BLOCK_552_END
GRAVITY_TRANSLATION_BLOCK_553_END
GRAVITY_TRANSLATION_BLOCK_554_END
GRAVITY_TRANSLATION_BLOCK_555_END
GRAVITY_TRANSLATION_BLOCK_556_END
GRAVITY_TRANSLATION_BLOCK_557_END
GRAVITY_TRANSLATION_BLOCK_558_END
GRAVITY_TRANSLATION_BLOCK_559_END
GRAVITY_TRANSLATION_BLOCK_560_END
GRAVITY_TRANSLATION_BLOCK_561_END
GRAVITY_TRANSLATION_BLOCK_562_END
GRAVITY_TRANSLATION_BLOCK_563_END
GRAVITY_TRANSLATION_BLOCK_564_END
GRAVITY_TRANSLATION_BLOCK_565_END
GRAVITY_TRANSLATION_BLOCK_566_END
GRAVITY_TRANSLATION_BLOCK_567_END
GRAVITY_TRANSLATION_BLOCK_568_END
GRAVITY_TRANSLATION_BLOCK_569_END
GRAVITY_TRANSLATION_BLOCK_570_END
GRAVITY_TRANSLATION_BLOCK_571_END
GRAVITY_TRANSLATION_BLOCK_572_END
GRAVITY_TRANSLATION_BLOCK_573_END
GRAVITY_TRANSLATION_BLOCK_574_END
GRAVITY_TRANSLATION_BLOCK_575_END
GRAVITY_TRANSLATION_BLOCK_576_END
GRAVITY_TRANSLATION_BLOCK_577_END
GRAVITY_TRANSLATION_BLOCK_578_END
GRAVITY_TRANSLATION_BLOCK_579_END
GRAVITY_TRANSLATION_BLOCK_580_END
GRAVITY_TRANSLATION_BLOCK_581_END
GRAVITY_TRANSLATION_BLOCK_582_END
GRAVITY_TRANSLATION_BLOCK_583_END
GRAVITY_TRANSLATION_BLOCK_584_END
GRAVITY_TRANSLATION_BLOCK_585_END
GRAVITY_TRANSLATION_BLOCK_586_END
GRAVITY_TRANSLATION_BLOCK_587_END
GRAVITY_TRANSLATION_BLOCK_588_END
GRAVITY_TRANSLATION_BLOCK_589_END
GRAVITY_TRANSLATION_BLOCK_590_END
GRAVITY_TRANSLATION_BLOCK_591_END
GRAVITY_TRANSLATION_BLOCK_592_END
GRAVITY_TRANSLATION_BLOCK_593_END
GRAVITY_TRANSLATION_BLOCK_594_END
GRAVITY_TRANSLATION_BLOCK_595_END
GRAVITY_TRANSLATION_BLOCK_596_END
GRAVITY_TRANSLATION_BLOCK_597_END
GRAVITY_TRANSLATION_BLOCK_598_END
GRAVITY_TRANSLATION_BLOCK_599_END
GRAVITY_TRANSLATION_BLOCK_600_END
GRAVITY_TRANSLATION_BLOCK_601_END
GRAVITY_TRANSLATION_BLOCK_602_END
GRAVITY_TRANSLATION_BLOCK_603_END
GRAVITY_TRANSLATION_BLOCK_604_END
GRAVITY_TRANSLATION_BLOCK_605_END
GRAVITY_TRANSLATION_BLOCK_606_END
GRAVITY_TRANSLATION_BLOCK_607_END
GRAVITY_TRANSLATION_BLOCK_608_END
GRAVITY_TRANSLATION_BLOCK_609_END
GRAVITY_TRANSLATION_BLOCK_610_END
GRAVITY_TRANSLATION_BLOCK_611_END
GRAVITY_TRANSLATION_BLOCK_612_END
GRAVITY_TRANSLATION_BLOCK_613_END
GRAVITY_TRANSLATION_BLOCK_614_END
GRAVITY_TRANSLATION_BLOCK_615_END
GRAVITY_TRANSLATION_BLOCK_616_END
GRAVITY_TRANSLATION_BLOCK_617_END
GRAVITY_TRANSLATION_BLOCK_618_END
GRAVITY_TRANSLATION_BLOCK_619_END
GRAVITY_TRANSLATION_BLOCK_620_END
GRAVITY_TRANSLATION_BLOCK_621_END
GRAVITY_TRANSLATION_BLOCK_622_END
GRAVITY_TRANSLATION_BLOCK_623_END
GRAVITY_TRANSLATION_BLOCK_624_END
GRAVITY_TRANSLATION_BLOCK_625_END
GRAVITY_TRANSLATION_BLOCK_626_END
GRAVITY_TRANSLATION_BLOCK_627_END
GRAVITY_TRANSLATION_BLOCK_628_END
GRAVITY_TRANSLATION_BLOCK_629_END
GRAVITY_TRANSLATION_BLOCK_630_END
GRAVITY_TRANSLATION_BLOCK_631_END
GRAVITY_TRANSLATION_BLOCK_632_END
GRAVITY_TRANSLATION_BLOCK_633_END
GRAVITY_TRANSLATION_BLOCK_634_END
GRAVITY_TRANSLATION_BLOCK_635_END
GRAVITY_TRANSLATION_BLOCK_636_END
GRAVITY_TRANSLATION_BLOCK_637_END
GRAVITY_TRANSLATION_BLOCK_638_END
GRAVITY_TRANSLATION_BLOCK_639_END
GRAVITY_TRANSLATION_BLOCK_640_END
GRAVITY_TRANSLATION_BLOCK_641_END
GRAVITY_TRANSLATION_BLOCK_642_END
GRAVITY_TRANSLATION_BLOCK_643_END
GRAVITY_TRANSLATION_BLOCK_644_END
GRAVITY_TRANSLATION_BLOCK_645_END
GRAVITY_TRANSLATION_BLOCK_646_END
GRAVITY_TRANSLATION_BLOCK_647_END
GRAVITY_TRANSLATION_BLOCK_648_END
GRAVITY_TRANSLATION_BLOCK_649_END
GRAVITY_TRANSLATION_BLOCK_650_END
GRAVITY_TRANSLATION_BLOCK_651_END
GRAVITY_TRANSLATION_BLOCK_652_END
GRAVITY_TRANSLATION_BLOCK_653_END
GRAVITY_TRANSLATION_BLOCK_654_END
GRAVITY_TRANSLATION_BLOCK_655_END
GRAVITY_TRANSLATION_BLOCK_656_END
GRAVITY_TRANSLATION_BLOCK_657_END
GRAVITY_TRANSLATION_BLOCK_658_END
GRAVITY_TRANSLATION_BLOCK_659_END
GRAVITY_TRANSLATION_BLOCK_660_END
GRAVITY_TRANSLATION_BLOCK_661_END
GRAVITY_TRANSLATION_BLOCK_662_END
GRAVITY_TRANSLATION_BLOCK_663_END
GRAVITY_TRANSLATION_BLOCK_664_END
GRAVITY_TRANSLATION_BLOCK_665_END
GRAVITY_TRANSLATION_BLOCK_666_END
GRAVITY_TRANSLATION_BLOCK_667_END
GRAVITY_TRANSLATION_BLOCK_668_END
GRAVITY_TRANSLATION_BLOCK_669_END
GRAVITY_TRANSLATION_BLOCK_670_END
GRAVITY_TRANSLATION_BLOCK_671_END
GRAVITY_TRANSLATION_BLOCK_672_END
GRAVITY_TRANSLATION_BLOCK_673_END
GRAVITY_TRANSLATION_BLOCK_674_END
GRAVITY_TRANSLATION_BLOCK

## API CSS

Os nomes das classes do markup não são um contrato público — as linhas do popup são renderizadas pela
lista e sua visualização de linha, e seu markup muda com o kit. O que é suportado:

- as variáveis abaixo;
- a aparência de uma linha, através das variáveis `--g-list-item-view-*` da
  [visualização de linha](../ListItemView/README.md#css-api): suas cores, e sua altura, preenchimento e raio,
  que de outra forma seguem o [tamanho](#size) do `Select`. Defina-as em `popupClassName` ou
  `sheetClassName` — por exemplo, `--g-list-item-view-min-height: 48px` para linhas mais altas no celular.
  A estimativa do [virtualizador](#virtualized-list) e o `itemHeight` de `renderOption` ainda
  vêm do tamanho: quando o número exato importa, use `getOptionHeight`;
- o conteúdo de uma linha, através de `renderOption`, `renderOptionGroup` e `renderSelectedOptions`.

| Nome                             | Descrição                                   |
| :------------------------------- | :-------------------------------------------- |
| `--g-select-focus-outline-color` | Cor do contorno se focado (ausente por padrão) |