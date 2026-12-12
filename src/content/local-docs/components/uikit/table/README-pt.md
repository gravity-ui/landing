Uma `Table` permite selecionar e ordenar linhas, bem como executar ações em uma linha.

```jsx
import {Table} from '@gravity-ui/uikit/legacy';
```

Este componente é legado: novas funcionalidades vão para [`@gravity-ui/table`](https://github.com/gravity-ui/table), veja o
[guia de migração para v8](../../../../docs/migration-to-v8.md#table-and-tablecolumnsetup). Como tudo em `@gravity-ui/uikit/legacy`, ele precisa das dependências opcionais
`@hello-pangea/dnd`, `react-window` e `react-virtualized-auto-sizer` instaladas junto com o pacote: o ponto de entrada
carrega todas elas, o que quer que você importe dele.

GRAVITY_TRANSLATION_BLOCK_1_END

## Propriedades

| Nome                             | Descrição                                                                                                                                                                            |                                        Tipo                                        |   Padrão   |
| :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------: | :--------: |
| data                             | Dados                                                                                                                                                                                  |                                      `any[]`                                       |            |
| columns                          | Configurações de coluna                                                                                                                                                                |                               `TableColumnConfig[]`                                |            |
| verticalAlign                    | Alinhamento vertical do conteúdo                                                                                                                                                       |                                 `"top"` `"middle"`                                 |            |
| getRowDescriptor                 | Manipulador para obter o descritor da linha                                                                                                                                          |                   `(item: any, index: number) => DescriptorType`                   |            |
| getRowId                         | ID da linha usado ao selecionar e classificar linhas. Se você pular uma linha, seu ID será o valor do campo nos dados da linha com o mesmo nome do ID da coluna.                             |                 `string` `((item: any, index: number) => string)`                  |            |
| getRowClassNames                 | Classes CSS da linha                                                                                                                                                                   |                      `(item: any, index: number) => string[]`                      |            |
| isRowDisabled                    | Condição para desabilitar colunas                                                                                                                                                      |                      `(item: any, index: number) => boolean`                       |            |
| onRowClick                       | Manipulador de clique na linha                                                                                                                                                         | `(item: any, index: number, event: React.MouseEvent<HTMLTableRowElement>) => void` |            |
| onRowMouseEnter                  | Manipulador de mouseenter na linha                                                                                                                                                     | `(item: any, index: number, event: React.MouseEvent<HTMLTableRowElement>) => void` |            |
| onRowMouseLeave                  | Manipulador de mouseleave na linha                                                                                                                                                     | `(item: any, index: number, event: React.MouseEvent<HTMLTableRowElement>) => void` |            |
| emptyMessage                     | Retornando uma mensagem se os dados estiverem ausentes                                                                                                                                 |                                      `string`                                      | `"No data"` |
| className                        | Classe CSS da tabela                                                                                                                                                                   |                                      `string`                                      |            |
| edgePadding                      | Adiciona preenchimento horizontal para células de borda                                                                                                                                |                                     `boolean`                                      |            |
| stickyHorizontalScroll           | Adiciona uma rolagem horizontal fixa em uma tabela. Nota: Uma tabela não pode ter uma altura fixa e uma rolagem fixa ao mesmo tempo. Uma rolagem fixa não funcionará se a tabela tiver overflow. |                                     `boolean`                                      |   `false`   |
| stickyHorizontalScrollBreakpoint | Limiar que o bloco pai deve atingir antes de tornar uma rolagem fixa. Isso é útil no console, como quando a barra `groupActions` se sobrepõe à rolagem.                         |                                      `number`                                      |     `0`     |

### DescriptorType

| Nome        | Descrição                                 |    Tipo    | Padrão |
| :---------- | :------------------------------------------ | :--------: | :-----: |
| id          | ID da linha usado ao selecionar e ordenar linhas |  `string`  |         |
| disabled    | Condição para desabilitar colunas             | `boolean`  |         |
| interactive | Mostrar hover da linha                              | `boolean`  |         |
| classNames  | Classes CSS da linha                             | `string[]` |         |

### TableColumnConfig

| Nome        | Descrição                                                                                                          |                            Tipo                            |                         Padrão                         |
| :---------- | :----------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------: | :------------------------------------------------------: |
| id          | ID da coluna                                                                                                       |                          `string`                          |                                                          |
| name        | Nome da coluna (cabeçalho)                                                                                         |             `string` `(() => React.ReactNode)`             |                        ID da coluna                        |
| className   | Classe CSS que será adicionada a todas as células da coluna                                                        |                          `string`                          |                                                          |
| placeholder | Stub quando não há dados em uma célula                                                                             | `string` `((item: any, index: number) => React.ReactNode)` |                      `— (&mdash;)`                      |
| template    | Conteúdo da célula. Se você pular uma linha, o conteúdo da célula será o valor do campo com o mesmo nome desta linha. | `string` `((item: any, index: number) => React.ReactNode)` | Valor do campo com o nome igual ao ID da coluna |
| align       | Alinhamento do conteúdo                                                                                            |                `"start"` `"center"` `"end"`                |                                                          |
| sticky      | Coluna fixa                                                                                                        |                     `"start"` `"end"`                      |                                                          |
| primary     | Identifica uma coluna como primária em oposição a outras                                                          |                         `boolean`                          |                                                          |
| width       | Largura do conteúdo da coluna em pixels                                                                            |                     `number` `string`                      |                                                          |
| meta        | _displayName_: nome a ser exibido no widget de Configurações da Tabela; outros dados diversos, incluindo as configurações do HOC |                   `Record<string, any>`                    |                                                          |

## Usando `Table` com o HOC `withTableActions`

Este HOC adiciona uma coluna especial com ações às colunas da tabela.

### Propriedades

| Nome             | Descrição                                    |                           Tipo                           |
| :--------------- | :--------------------------------------------- | :------------------------------------------------------: |
| getRowActions    | Array de configurações de ação para cada linha           |   `(item: any, index: number) => TableActionConfig[]`    |
| renderRowActions | Função de renderização para a Célula de Ações               | `(props: {item: any; index: number}) => React.ReactNode` |
| rowActionsSize   | Tamanho do botão de ação e dos itens do menu popup |                 `"s"` `"m"` `"l"` `"xl"`                 |
| rowActionsIcon   | Ícone personalizado para a Célula de Ações                   |                    `React.ReactNode`                     |

### API CSS

| Nome                                     | Descrição                                                                             |
| :--------------------------------------- | :-------------------------------------------------------------------------------------- |
| `--g-table-action-popup-menu-max-height` | Altura máxima do menu popup de ações. Padrão: `200px`. Use `none` para remover o limite. |

### TableActionConfig

```ts
type TableActionConfig = TableAction | TableActionGroup;
```

#### TableAction

| Nome     | Descrição                                                              |                 Type                 |  Padrão   |
| :------- | :----------------------------------------------------------------------- | :----------------------------------: | :--------: |
| text     | Texto                                                                     |               `string`               |            |
| handler  | Manipulador de clique                                                            | `(item: any, index: number) => void` |            |
| disabled | Ação desabilitada                                                          |              `boolean`               |            |
| href     | Um item de menu com esta propriedade se torna um link para o local especificado. |               `string`               |            |
| target   | Igual ao atributo `target` da tag `<a>`.                         |               `string`               |            |
| rel      | Igual ao atributo `rel` da tag `<a>`.                            |               `string`               |            |
| theme    | Tema                                                                    |        `"normal"` `"danger"`         | `"normal"` |
| icon     | Ícone para exibir ao lado do texto                                         |          `React.ReactNode`           |            |

#### TableActionGroup

| Nome  | Descrição         |         Type          |
| :---- | :------------------ | :-------------------: |
| title | Cabeçalho do grupo de ações |       `string`        |
| items | Itens do grupo de ações  | `TableActionConfig[]` |

### Exemplo

```jsx
import {Table, withTableActions} from '@gravity-ui/uikit/legacy';

const MyTable = withTableActions(Table);
const data = [
  {id: 1, text: 'Hello'},
  {id: 2, text: 'World'},
];
const columns = [{id: 'id'}, {id: 'text'}];
const getRowActions = () => {
  return [
    {
      text: 'Print',
      handler: () => {},
    },
    {
      text: 'Remove',
      handler: () => {},
      theme: 'danger',
    },
  ];
};

const table = <MyTable data={data} columns={columns} getRowActions={getRowActions} />;
```

```jsx
import {Table, withTableActions, RenderRowActionsProps} from '@gravity-ui/uikit/legacy';

const MyTable = withTableActions(Table);
type Item = {id: number; text: string};

const data: Item[] = [
  {id: 1, text: 'Hello'},
  {id: 2, text: 'World'},
];
const columns = [{id: 'id'}, {id: 'text'}];

const RowAction = ({item}: RenderRowActionsProps<Item>) => {
    return <React.Fragment>{`Action for - ${item.text}`}</React.Fragment>;
};
```

const table = (
  <MyTable
    data={data}
    columns={columns}
    renderRowActions={RowAction}
  />
);
```

## Usando `Table` com o HOC `withTableCopy`

Este HOC permite copiar o conteúdo de uma célula ou qualquer outro texto.

### ColumnMeta

| Nome | Descrição                                                           |                                            Tipo                                             |
| :--- | :-------------------------------------------------------------------- | :-----------------------------------------------------------------------------------------: |
| copy | Texto para copiar. Se o valor for true, a cópia do conteúdo da célula é permitida. | `boolean` `((item: any, index: number) => string)` `((item: any, index: number) => number)` |

### Exemplo

```jsx
import {Table, withTableCopy} from '@gravity-ui/uikit/legacy';

const MyTable = withTableCopy(Table);
const data = [
  {id: 1, text: 'Hello'},
  {id: 2, text: 'World'},
];
const columns = [
  {id: 'id', meta: {copy: ({id}) => `ID #${id}`}},
  {id: 'text', meta: {copy: true}},
];

const table = <MyTable data={data} columns={columns} />;
```

GRAVITY_TRANSLATION_BLOCK_1_END

## Usando `Table` com o HOC `withTableSelection`

Este HOC permite selecionar linhas da tabela.

### Propriedades

| Nome              | Descrição                 |           Type            |
| :---------------- | :-------------------------- | :-----------------------: |
| selectedIds       | Linhas selecionadas               |        `string[]`         |
| onSelectionChange | Manipulador de alteração de linha selecionada | `(ids: string[]) => void` |

### Exemplo

```jsx
import {Table, withTableSelection} from '@gravity-ui/uikit/legacy';

const MyTable = withTableSelection(Table);
const data = [
  {id: 1, text: 'Hello'},
  {id: 2, text: 'World'},
];
const columns = [{id: 'id'}, {id: 'text'}];
const getRowId = 'id';

function SelectionTable() {
  const [selectedIds, setSelectedIds] = React.useState([1]);

  return (
    <MyTable
      data={data}
      columns={columns}
      getRowId={getRowId}
      selectedIds={selectedIds}
      onSelectionChange={setSelectedIds}
    />
  );
}
```

GRAVITY_TRANSLATION_BLOCK_2_END

## Usando `Table` com o HOC `withTableSettings`

Este HOC habilita recursos para configurações de colunas da tabela. Você pode usá-lo de duas maneiras:

```jsx
import {Table, withTableSettings} from '@gravity-ui/uikit/legacy';

// Nenhuma opção passada
const MyTable1 = withTableSettings(Table);
// ou com opções
const MyTable1 = withTableSettings({sortable: false})(Table);
```

### Opções

| Nome       | Descrição                                  |       Type       | Padrão |
| :--------- | :------------------------------------------- | :--------------: | :-----: |
| width      | Largura do popup de configurações                         | `number` `"fit"` |         |
| sortable   | Habilita ou desabilita itens de configuração de ordenação   |    `boolean`     | `true`  |
| filterable | Habilita ou desabilita itens de configuração de filtragem |    `boolean`     | `false` |

### ColumnMeta

| Nome              | Descrição                                                               |   Type    | Padrão |
| :---------------- | :------------------------------------------------------------------------ | :-------: | :-----: |
| selectedByDefault | Habilita ou desabilita a seleção de uma coluna se ela estiver ausente nas configurações | `boolean` | `true`  |
| selectedAlways    | Torna a coluna sempre selecionada. Você não pode alterar sua visibilidade.       | `boolean` | `false` |

### Propriedades

| Nome                       | Descrição                                                              |                           Tipo                           |
| :------------------------- | :--------------------------------------------------------------------- | :------------------------------------------------------: |
| settingsPopupWidth         | Largura do pop-up `TableColumnSetup`                                   |                     `number` `"fit"`                     |
| settings                   | Configurações atuais                                                   |                   `TableSettingsData`                    |
| updateSettings             | Manipulador de atualização de configurações                            |       `(data: TableSettingsData) => Promise<void>`       |
| renderControls             | Habilita a renderização de ações personalizadas                        |                     `RenderControls`                     |
| settingsFilterPlaceholder  | Texto que aparece no controle quando nenhum valor de pesquisa é definido |                         `string`                         |
| settingsFilterEmptyMessage | Texto que aparece quando nenhum item é encontrado                      |                         `string`                         |
| filterSettings             | Função para filtrar itens                                              | `(value: string, item: TableColumnSetupItem) => boolean` |

### TableSettingsData

```ts
type TableSettingsData = Array<{
  id: string;
  isSelected?: boolean;
}>;
```

GRAVITY_TRANSLATION_BLOCK_1_END

### RenderControls

```ts
type RenderControls = (params: {
  DefaultApplyButton: React.ComponentType;
  onApply: () => void;
}) => React.ReactNode;
```

GRAVITY_TRANSLATION_BLOCK_2_END

### Exemplo

```jsx
import {Table, withTableSettings} from '@gravity-ui/uikit/legacy';

const MyTable = withTableSettings({width: 100, sortable: false})(Table);
const data = [
  {id: 1, text: 'Hello'},
  {id: 2, text: 'World'},
];
const columns = [{id: 'id'}, {id: 'text'}];
const initialSettings = [
  {id: 'id', isSelected: false},
  {id: 'text', isSelected: true},
];

function SelectionTable() {
  const [settings, setSettings] = React.useState(initialSettings);

  return (
    <MyTable
      data={data}
      columns={columns}
      settings={settings}
      updateSettings={(settings) => {
        setSettings(settings);
        return Promise.resolve();
      }}
      renderControls={({DefaultApplyButton, onApply}) => (
        <Flex rowGap="spacing-1" direction="column">
          <Button
            view="outlined-warning"
            onClick={() => {
              onApply();
              setSettings(initialSettings);
            }}
          >
            Reset
          </Button>
          <DefaultApplyButton />
        </Flex>
      )}
    />
  );
}
```

GRAVITY_TRANSLATION_BLOCK_3_END

## Usando `Table` com o HOC `withTableSorting`

Este HOC habilita a ordenação de colunas.

### ColumnMeta

| Nome             | Descrição                                                                                                                                                    |                       Type                       | Padrão |
| :--------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------: | :----: |
| defaultSortOrder | Define a ordem de classificação primária                                                                                                                     |                 `"asc"` `"desc"`                 | `asc`  |
| sort             | Função de ordenação. Deve retornar um valor para ordenação em ordem crescente. Se definido como `true`, os valores das células são comparados e ordenados em ordem crescente. | `boolean` `((itemA: any, itemB: any) => number)` |        |

GRAVITY_TRANSLATION_BLOCK_4_END

### Propriedades

| Nome               | Descrição                                                                                |                 Tipo                  |
| :----------------- | :----------------------------------------------------------------------------------------- | :-----------------------------------: |
| defaultSortState   | Estado de ordenação padrão para um componente não controlado                               |           `TableSortState`            |
| sortState          | Estado de ordenação                                                                        |           `TableSortState`            |
| onSortStateChange  | Manipulador de alteração do estado de ordenação                                            | `(sortState: TableSortState) => void` |
| disableDataSorting | Desabilita a ordenação de dados. O padrão é `true` se `sortState` e `onSortStateChange` forem passados |               `boolean`               |

GRAVITY_TRANSLATION_BLOCK_1_END

Se as propriedades `sortState` e `onSortStateChange` estiverem ausentes, o estado de ordenação é armazenado no próprio componente.

### TableSortState

```ts
type TableSortState = Array<{
  column: string;
  order: 'asc' | 'desc';
}>;
```

### Exemplo

```jsx
import {Table, withTableSorting} from '@gravity-ui/uikit/legacy';

const MyTable = withTableSorting(Table);
const data = [
  {id: 1, text: 'Olá', date: '2016-10-25'},
  {id: 2, text: 'Mundo', date: '2020-08-15'},
];
const columns = [
  {id: 'id', meta: {sort: true}},
  {
    id: 'text',
    meta: {defaultSortOrder: 'desc', sort: (a, b) => Date.parse(a.date) - Date.parse(b.date)},
  },
];

const table = <MyTable data={data} columns={columns} />;
```