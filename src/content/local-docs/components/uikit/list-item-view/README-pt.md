`ListItemView` é a visualização de uma linha de lista: ela organiza o conteúdo de uma linha — o ícone, a
descrição, o conteúdo final — e desenha os estados que seu proprietário passa.

```tsx
import {ListItemView} from '@gravity-ui/uikit';
```

O [List](../List/README.md) desenha suas linhas com esta visualização e a expõe como `List.ItemView`, com
apenas as props do layout. Use `ListItemView` em si para construir uma linha fora de uma lista — uma
linha de um menu próprio, um item de uma árvore — ou quando uma linha precisa das props de aninhamento e
recolhimento que uma lista não passa.

- [Uso Básico](#uso-básico)
- [Tamanhos](#tamanhos)
- [Slots](#slots)
- [Estados](#estados)
- [Seleção](#seleção)
- [Aninhamento e Recolhimento](#aninhamento-e-recolhimento)
- [Alça de Arrastar](#alça-de-arrastar)
- [Outro Elemento](#outro-elemento)
- [API CSS](#api-css)
- [Propriedades](#propriedades)

## Uso Básico

A visualização é um elemento de bloco com a largura de seu contêiner: a largura de uma linha é a largura da
lista ao seu redor.

```tsx
import {Envelope} from '@gravity-ui/icons';
import {Icon, ListItemView} from '@gravity-ui/uikit';

function Mailbox() {
  return (
    <ListItemView startContent={<Icon data={Envelope} size={16} />} onClick={openMailbox}>
      Inbox
    </ListItemView>
  );
}
```

<ListItemViewExample />

A visualização não tem um papel ARIA próprio: uma linha obtém seu papel da lista à qual pertence (`option` em
um listbox, `row` em uma grade), e `role` junto com o restante das props DOM alcançam o elemento raiz conforme
são passadas. Dentro de um `<List>` as props vêm prontas de `getItemProps()`.

## Tamanhos

A prop `size` define a densidade de uma linha — `s`, `m`, `l` ou `xl`. Ela controla a altura mínima, os
preenchimentos, o raio do canto e o tamanho dos controles da linha; `xl` também muda o texto para `body-2`. As
alturas são as dos controles — 24, 28, 36 e 44px — e, assim como nos controles, os preenchimentos de bloco vêm da
altura: uma única linha preenche a linha exatamente, cada linha seguinte adiciona sua altura de linha. Os
preenchimentos inline crescem com o tamanho — 8, 12, 16 e 16px. Uma linha sem `size` tem a altura, os
preenchimentos e o raio de `m` com os controles da visualização base; dentro de um `<List>` cada linha recebe o
tamanho da lista.

<ListItemViewSizes />

## Slots

O conteúdo de uma linha são seus filhos, e o resto está nas props: `startContent` para um ícone inicial ou um
avatar, `description` para a segunda linha, `endContent` para o que fecha a linha — um rótulo, um atalho, uma
ação.

<ListItemViewSlots />

```tsx
<ListItemView
  startContent={<Icon data={Star} size={16} />}
  description="Flagged by you"
  endContent={<Label>3</Label>}
>
  Starred
</ListItemView>
```

## Estados

Uma linha exibe quatro estados, e cada um deles é uma prop — a visualização não mantém estado próprio:

- `active` — o cursor do teclado: uma lista o move com as teclas de seta;
- `hovered` — o destaque de hover, forçado pelas props. Sem a prop, a linha se destaca em `:hover`; `hovered={false}` suprime isso, que é o que uma lista faz enquanto um arrastar está em andamento;
- `disabled` — a linha é esmaecida e para de reagir ao ponteiro, incluindo seu próprio `onClick`;
- `selected` — veja [Seleção](#seleção).

<ListItemViewStates />

## Seleção

`selectionStyle` indica como uma linha selecionada é exibida: `highlight` tinge a linha, `check` reserva um slot
para uma marca de seleção na frente do conteúdo, `none` mostra a seleção por nada — para uma linha que a indica
em seu próprio conteúdo. A prop não tem padrão: uma linha `selected` sem ela se parece com qualquer outra. Dentro
de um `<List>` a lista escolhe o estilo — `check` para uma seleção múltipla, `highlight` para uma única.

<ListItemViewSelection />

O slot de verificação é reservado para cada linha de uma lista, selecionada ou não, para que o conteúdo das
linhas não salte à medida que a seleção muda.

## Aninhamento e Recolhimento

`nestedLevel` indenta uma linha pela profundidade de uma árvore, e `collapsible` dá à linha o alternador de seu
ramo: `collapsed` é seu estado e `onCollapseChange` seu manipulador. Um clique na própria linha também alterna o
ramo, a menos que a linha tenha um `onClick` próprio.

O alternador é decoração: ele carrega `aria-hidden` e está fora da ordem de tabulação, então a própria linha é a
única maneira de acessar o ramo. O `aria-expanded` da linha é seu para definir.

<ListItemViewNesting />

## Alça de Arrastar

`dragHandle` preenche o slot mais externo de uma linha, na frente da indentação, do alternador de recolhimento e da
marca de seleção, para que a alça de uma lista reordenável permaneça na borda da linha, independentemente do que
mais a linha exiba. A visualização não sabe nada sobre arrastar e soltar: as props da biblioteca vivem no elemento
que você passa.

<ListItemViewDragHandle />

```tsx
<ListItemView
  dragHandle={
    <span {...dragHandleProps} aria-label="Drag to reorder">
      <Icon data={Grip} size={12} />
    </span>
  }
>
  {track.title}
</ListItemView>
```

## Outro Elemento

`component` renderiza a linha como outro elemento — um link, um botão — e `componentProps` são as props desse
elemento: `href`, `type`, os manipuladores. Com `isContainer`, a visualização não organiza nada e deixa a marcação
da linha para você, mantendo os estados e o elemento.

<ListItemViewCustomElement />

## API CSS
GRAVITY_TRANSLATION_BLOCK_0_END

| Nome                                        | Descrição                          |
| :------------------------------------------ | :----------------------------------- |
| `--g-list-item-view-min-height`             | A altura mínima de uma linha         |
| `--g-list-item-view-border-radius`          | O raio do canto                      |
| `--g-list-item-view-padding-inline`         | O preenchimento inline               |
| `--g-list-item-view-padding-block`          | O preenchimento block                |
| `--g-list-item-view-line-height`            | A altura da linha do conteúdo        |
| `--g-list-item-view-controls-gap`           | O espaço entre os slots              |
| `--g-list-item-view-controls-size`          | O tamanho dos controles de uma linha |
| `--g-list-item-view-controls-border-radius` | O raio do canto dos controles        |
| `--g-list-item-view-controls-icon-size`     | O tamanho dos ícones do controle     |
| `--g-list-item-view-spacer-size`            | A indentação de um nível de aninhamento |
| `--g-list-item-view-background-color`       | O fundo de uma linha                 |
| `--g-list-item-view-background-color-hover` | O fundo de uma linha pairada         |
| `--g-list-item-view-text-color`             | A cor do conteúdo                    |
| `--g-list-item-view-description-color`      | A cor da descrição                   |

As variáveis aplicam-se a uma linha de qualquer tamanho: `size` apenas fornece a geometria padrão — a altura mínima, o raio, os preenchimentos e os controles — para uma variável que não está definida. O preenchimento block padrão segue a altura mínima e a altura da linha; `--g-list-item-view-padding-block` fixa-o. O cabeçalho da seção de uma lista (`List.SectionHeader`) segue a mesma altura mínima e preenchimento inline, as variáveis incluídas, para que as linhas e os cabeçalhos de uma lista mantenham uma borda.

## Propriedades

| Nome             | Descrição                                                                                 |                  Tipo                  | Padrão |
| :--------------- | :------------------------------------------------------------------------------------------ | :------------------------------------: | :-----: |
| children         | O conteúdo da linha                                                                      |           `React.ReactNode`            |         |
| size             | A densidade da linha                                                                      |        `'s'` `'m'` `'l'` `'xl'`        |         |
| startContent     | O conteúdo inicial: um ícone, um avatar                                                     |           `React.ReactNode`            |         |
| description      | A segunda linha da linha                                                                  |           `React.ReactNode`            |         |
| endContent       | O conteúdo final: um rótulo, um atalho, uma ação                                        |           `React.ReactNode`            |         |
| dragHandle       | O conteúdo do slot mais externo: a alça de arrastar de uma linha reorganizável                     |           `React.ReactNode`            |         |
| active           | O cursor do teclado na linha                                                       |               `boolean`                |         |
| hovered          | O destaque de hover, forçado pelas props (`false` suprime o `:hover` da linha)       |               `boolean`                |         |
| disabled         | Se a linha está desabilitada                                                                 |               `boolean`                |         |
| selected         | Se a linha está selecionada                                                                 |               `boolean`                |         |
| selectionStyle   | Como uma linha selecionada é exibida                                                                 |    `'highlight'` `'check'` `'none'`    |         |
| collapsible      | Se a linha tem o alternador de seu ramo                                                |               `boolean`                |         |
| collapsed        | Se o ramo da linha está colapsado                                                  |               `boolean`                |         |
| onCollapseChange | O manipulador do alternador (um clique na linha sem `onClick` alterna o ramo também) |     `(collapsed: boolean) => void`     |         |
| nestedLevel      | A profundidade da linha em uma árvore: a indentação à sua frente                                   |                `number`                |   `0`   |
| onClick          | O manipulador de um clique na linha (um clique em um descendente focável não é um)            | `React.MouseEventHandler<HTMLElement>` |         |
| component        | O elemento que a linha renderiza                                                          |          `React.ElementType`           | `'div'` |
| componentProps   | As props desse elemento                                                                   |   `React.ComponentProps<component>`    |         |
| isContainer      | Renderiza os filhos como estão, sem o layout dos slots                           |               `boolean`                | `false` |
| className        | A classe CSS da linha                                                                    |                `string`                |         |
| style            | O estilo inline da linha                                                                 |         `React.CSSProperties`          |         |

Os restantes props são passados para o elemento raiz da linha: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, os manipuladores do ponteiro e do teclado.
GRAVITY_TRANSLATION_BLOCK_1_END
## `DataGrid`

O `DataGrid` é um componente de tabela de dados que permite exibir dados em um formato de grade. Ele oferece recursos como ordenação, paginação, seleção e edição.

GRAVITY_TRANSLATION_BLOCK_2_END
### Props

| Nome do Prop | Tipo | Padrão | Descrição |
|---|---|---|---|
| `columns` | `GridColumn[]` | `[]` | Define as colunas da grade. Cada objeto `GridColumn` descreve uma coluna com suas propriedades. |
GRAVITY_TRANSLATION_BLOCK_3_END
| `rows` | `GridRow[]` | `[]` | Define as linhas da grade. Cada objeto `GridRow` representa uma linha de dados. |
GRAVITY_TRANSLATION_BLOCK_4_END
| `checkboxSelection` | `boolean` | `false` | Se `true`, habilita a seleção de linhas por meio de caixas de seleção. |
GRAVITY_TRANSLATION_BLOCK_5_END
| `disableRowSelectionOnClick` | `boolean` | `false` | Se `true`, impede a seleção de linhas ao clicar nelas. |
GRAVITY_TRANSLATION_BLOCK_6_END
| `hideFooter` | `boolean` | `false` | Se `true`, oculta o rodapé da grade (onde a paginação e o resumo de linhas são exibidos). |
GRAVITY_TRANSLATION_BLOCK_7_END
| `loading` | `boolean` | `false` | Se `true`, exibe um indicador de carregamento na grade. |
GRAVITY_TRANSLATION_BLOCK_8_END
| `pageSize` | `number` | `100` | O número de linhas a serem exibidas por página. |
GRAVITY_TRANSLATION_BLOCK_9_END
| `page` | `number` | `0` | A página atual a ser exibida. |
GRAVITY_TRANSLATION_BLOCK_10_END
| `rowsPerPageOptions` | `number[]` | `[100, 200, 500]` | As opções disponíveis para o número de linhas por página. |
GRAVITY_TRANSLATION_BLOCK_11_END
| `sortingMode` | `'client'` \| `'server'` | `'client'` | O modo de ordenação. `'client'` para ordenação no lado do cliente e `'server'` para ordenação no lado do servidor. |
GRAVITY_TRANSLATION_BLOCK_12_END
| `filterMode` | `'client'` \| `'server'` | `'client'` | O modo de filtragem. `'client'` para filtragem no lado do cliente e `'server'` para filtragem no lado do servidor. |
GRAVITY_TRANSLATION_BLOCK_13_END
| `editMode` | `'row'` \| `'cell'` | `'row'` | O modo de edição. `'row'` para edição de linha inteira e `'cell'` para edição de célula individual. |
GRAVITY_TRANSLATION_BLOCK_14_END
| `onRowClick` | `(params: GridRowParams) => void` | `undefined` | Callback disparado quando uma linha é clicada. |
GRAVITY_TRANSLATION_BLOCK_15_END
| `onRowSelectionModelChange` | `(newSelectionModel: GridRowSelectionModel) => void` | `undefined` | Callback disparado quando o modelo de seleção de linha é alterado. |
GRAVITY_TRANSLATION_BLOCK_16_END
| `onCellClick` | `(params: GridCellParams) => void` | `undefined` | Callback disparado quando uma célula é clicada. |
GRAVITY_TRANSLATION_BLOCK_17_END
| `onColumnHeaderClick` | `(params: GridColumnHeaderParams) => void` | `undefined` | Callback disparado quando um cabeçalho de coluna é clicado. |
GRAVITY_TRANSLATION_BLOCK_18_END
| `onSortModelChange` | `(model: GridSortModel) => void` | `undefined` | Callback disparado quando o modelo de ordenação é alterado. |
GRAVITY_TRANSLATION_BLOCK_19_END
| `onPageChange` | `(newPage: number) => void` | `undefined` | Callback disparado quando a página é alterada. |
GRAVITY_TRANSLATION_BLOCK_20_END
| `onPageSizeChange` | `(newPageSize: number) => void` | `undefined` | Callback disparado quando o tamanho da página é alterado. |
GRAVITY_TRANSLATION_BLOCK_21_END
| `onFilterModelChange` | `(model: GridFilterModel) => void` | `undefined` | Callback disparado quando o modelo de filtro é alterado. |
GRAVITY_TRANSLATION_BLOCK_22_END
| `onEditRowsModelChange` | `(model: GridEditRowsModel) => void` | `undefined` | Callback disparado quando o modelo de edição de linhas é alterado. |
GRAVITY_TRANSLATION_BLOCK_23_END
| `getRowId` | `(row: GridRow) => string \| number` | `(row) => row.id` | Uma função para obter o ID de uma linha. Útil quando as linhas não possuem uma propriedade `id`. |
GRAVITY_TRANSLATION_BLOCK_24_END
| `localeText` | `GridLocaleText` | `ptBR` | Objeto para personalizar os textos exibidos na grade (por exemplo, textos de paginação, ordenação, etc.). |
GRAVITY_TRANSLATION_BLOCK_25_END

### `GridColumn`

Um objeto `GridColumn` define as propriedades de uma coluna na grade.

GRAVITY_TRANSLATION_BLOCK_26_END
### Props

| Nome do Prop | Tipo | Padrão | Descrição |
|---|---|---|---|
| `field` | `string` | `undefined` | O identificador único da coluna. Deve ser único entre todas as colunas. |
GRAVITY_TRANSLATION_BLOCK_27_END
| `headerName` | `string` | `undefined` | O nome a ser exibido no cabeçalho da coluna. |
GRAVITY_TRANSLATION_BLOCK_28_END
| `width` | `number` | `100` | A largura da coluna em pixels. |
GRAVITY_TRANSLATION_BLOCK_29_END
| `maxWidth` | `number` | `undefined` | A largura máxima da coluna em pixels. |
GRAVITY_TRANSLATION_BLOCK_30_END
| `minWidth` | `number` | `50` | A largura mínima da coluna em pixels. |
GRAVITY_TRANSLATION_BLOCK_31_END
| `flex` | `number` | `undefined` | Um fator de flexibilidade para redimensionamento automático da coluna. |
GRAVITY_TRANSLATION_BLOCK_32_END
| `sortable` | `boolean` | `true` | Se `true`, a coluna pode ser ordenada. |
GRAVITY_TRANSLATION_BLOCK_33_END
| `filterable` | `boolean` | `true` | Se `true`, a coluna pode ser filtrada. |
GRAVITY_TRANSLATION_BLOCK_34_END
| `hide` | `boolean` | `false` | Se `true`, a coluna é ocultada. |
GRAVITY_TRANSLATION_BLOCK_35_END
| `renderCell` | `(params: GridCellParams) => React.ReactNode` | `undefined` | Uma função para renderizar o conteúdo de uma célula. |
GRAVITY_TRANSLATION_BLOCK_36_END
| `renderHeader` | `(params: GridColumnHeaderParams) => React.ReactNode` | `undefined` | Uma função para renderizar o conteúdo do cabeçalho de uma coluna. |
GRAVITY_TRANSLATION_BLOCK_37_END
| `editable` | `boolean` | `false` | Se `true`, a célula desta coluna pode ser editada. |
GRAVITY_TRANSLATION_BLOCK_38_END
| `type` | `'string'` \| `'number'` \| `'date'` \| `'boolean'` \| `'singleSelect'` | `'string'` | O tipo de dado da coluna, usado para formatação e filtragem. |
GRAVITY_TRANSLATION_BLOCK_39_END
| `valueOptions` | `string[] \| { value: string \| number; label: string }[]` | `undefined` | Opções de valor para colunas do tipo `'singleSelect'`. |
GRAVITY_TRANSLATION_BLOCK_40_END
| `align` | `'left'` \| `'center'` \| `'right'` | `'left'` | O alinhamento do conteúdo da célula. |
GRAVITY_TRANSLATION_BLOCK_41_END
| `headerAlign` | `'left'` \| `'center'` \| `'right'` | `undefined` | O alinhamento do conteúdo do cabeçalho da coluna. |
GRAVITY_TRANSLATION_BLOCK_42_END

### `GridRow`

Um objeto `GridRow` representa uma linha de dados na grade.

GRAVITY_TRANSLATION_BLOCK_43_END
### Props

| Nome do Prop | Tipo | Padrão | Descrição |
|---|---|---|---|
| `id` | `string \| number` | `undefined` | O identificador único da linha. Se não fornecido, a função `getRowId` será usada. |
GRAVITY_TRANSLATION_BLOCK_44_END
| `...rest` | `any` | `undefined` | Todas as outras propriedades da linha serão tratadas como dados da linha e estarão disponíveis através do `field` definido em `GridColumn`. |
GRAVITY_TRANSLATION_BLOCK_45_END

### `GridCellParams`

Um objeto `GridCellParams` contém informações sobre uma célula específica.

GRAVITY_TRANSLATION_BLOCK_46_END
### Props

| Nome do Prop | Tipo | Descrição |
|---|---|---|
| `id` | `string \| number` | O ID da linha à qual a célula pertence. |
GRAVITY_TRANSLATION_BLOCK_47_END
| `field` | `string` | O campo (nome da coluna) da célula. |
GRAVITY_TRANSLATION_BLOCK_48_END
| `value` | `any` | O valor da célula. |
GRAVITY_TRANSLATION_BLOCK_49_END
| `row` | `GridRow` | O objeto `GridRow` completo ao qual a célula pertence. |
GRAVITY_TRANSLATION_BLOCK_50_END
| `api` | `GridApi` | A API da grade para interagir com a grade. |
GRAVITY_TRANSLATION_BLOCK_51_END
| `formattedValue` | `any` | O valor da célula formatado (se aplicável). |
GRAVITY_TRANSLATION_BLOCK_52_END
| `isEditable` | `boolean` | Indica se a célula é editável. |
GRAVITY_TRANSLATION_BLOCK_53_END
| `colDef` | `GridColumn` | A definição da coluna à qual a célula pertence. |
GRAVITY_TRANSLATION_BLOCK_54_END

### `GridRowParams`

Um objeto `GridRowParams` contém informações sobre uma linha específica.

GRAVITY_TRANSLATION_BLOCK_55_END
### Props

| Nome do Prop | Tipo | Descrição |
|---|---|---|
| `id` | `string \| number` | O ID da linha. |
GRAVITY_TRANSLATION_BLOCK_56_END
| `row` | `GridRow` | O objeto `GridRow` completo. |
GRAVITY_TRANSLATION_BLOCK_57_END
| `api` | `GridApi` | A API da grade para interagir com a grade. |
GRAVITY_TRANSLATION_BLOCK_58_END

### `GridColumnHeaderParams`

Um objeto `GridColumnHeaderParams` contém informações sobre um cabeçalho de coluna específico.

GRAVITY_TRANSLATION_BLOCK_59_END
### Props

| Nome do Prop | Tipo | Descrição |
|---|---|---|
| `field` | `string` | O campo (nome da coluna) do cabeçalho. |
GRAVITY_TRANSLATION_BLOCK_60_END
| `colDef` | `GridColumn` | A definição da coluna à qual o cabeçalho pertence. |
GRAVITY_TRANSLATION_BLOCK_61_END
| `api` | `GridApi` | A API da grade para interagir com a grade. |
GRAVITY_TRANSLATION_BLOCK_62_END

### `GridApi`

A `GridApi` fornece métodos para interagir programaticamente com a grade.

GRAVITY_TRANSLATION_BLOCK_63_END
### Métodos

| Nome do Método | Descrição |
|---|---|
| `setRowSelectionModel(model: GridRowSelectionModel)` | Define o modelo de seleção de linha. |
GRAVITY_TRANSLATION_BLOCK_64_END
| `getRowId(row: GridRow): string \| number` | Obtém o ID de uma linha. |
GRAVITY_TRANSLATION_BLOCK_65_END
| `setSortModel(model: GridSortModel)` | Define o modelo de ordenação. |
GRAVITY_TRANSLATION_BLOCK_66_END
| `setFilterModel(model: GridFilterModel)` | Define o modelo de filtro. |
GRAVITY_TRANSLATION_BLOCK_67_END
| `setEditRowsModel(model: GridEditRowsModel)` | Define o modelo de edição de linhas. |
GRAVITY_TRANSLATION_BLOCK_68_END
| `startCellEditMode(cellId: GridCellId)` | Inicia o modo de edição para uma célula específica. |
GRAVITY_TRANSLATION_BLOCK_69_END
| `stopCellEditMode(cellId: GridCellId)` | Finaliza o modo de edição para uma célula específica. |
GRAVITY_TRANSLATION_BLOCK_70_END
| `setLoading(loading: boolean)` | Define o estado de carregamento da grade. |
GRAVITY_TRANSLATION_BLOCK_71_END
| `showColumn(field: string)` | Torna uma coluna visível. |
GRAVITY_TRANSLATION_BLOCK_72_END
| `hideColumn(field: string)` | Oculta uma coluna. |
GRAVITY_TRANSLATION_BLOCK_73_END

### Exemplos

```jsx
import * as React from 'react';
import { DataGrid, GridColDef, GridValueGetterParams } from '@mui/x-data-grid';

const columns: GridColDef[] = [
  { field: 'id', headerName: 'ID', width: 90 },
  {
    field: 'firstName',
    headerName: 'Nome',
    width: 150,
    editable: true,
  },
  {
    field: 'lastName',
    headerName: 'Sobrenome',
    width: 150,
    editable: true,
  },
  {
    field: 'age',
    headerName: 'Idade',
    type: 'number',
    width: 110,
    editable: true,
  },
  {
    field: 'fullName',
    headerName: 'Nome Completo',
    description: 'Esta coluna não é classificável',
    sortable: false,
    width: 160,
    valueGetter: (params: GridValueGetterParams) =>
      `${params.row.firstName || ''} ${params.row.lastName || ''}`,
  },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
  { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: null },
  { id: 6, lastName: 'Melisandre', firstName: null, age: 150 },
  { id: 7, lastName: 'Clifford', firstName: 'Ferrara', age: 44 },
  { id: 8, lastName: 'Frances', firstName: 'Rossini', age: 36 },
  { id: 9, lastName: 'Roxie', firstName: 'Harvey', age: 65 },
];

export default function DataGridDemo() {
  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSize={5}
        rowsPerPageOptions={[5]}
        checkboxSelection
        disableSelectionOnClick
      />
    </div>
  );
}
```
GRAVITY_TRANSLATION_BLOCK_74_END
Os restantes props alcançam o elemento raiz da linha: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, os manipuladores do ponteiro e do teclado.