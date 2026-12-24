`ListItemView` é a visualização de uma linha de lista: ela organiza o conteúdo de uma linha — o ícone, a
descrição, o conteúdo final — e desenha os estados que seu proprietário passa.

```tsx
import {ListItemView} from '@gravity-ui/uikit';
```

O [List](../List/README.md) desenha suas linhas com esta visualização e a expõe como `List.ItemView`, com
apenas as props do layout. Use `ListItemView` em si para construir uma linha fora de uma lista — uma
linha de um menu próprio, um item de uma árvore — ou quando uma linha precisa das props de aninhamento e
colapso que uma lista não passa.

- [Uso Básico](#uso-básico)
- [Tamanhos](#tamanhos)
- [Slots](#slots)
- [Estados](#estados)
- [Seleção](#seleção)
- [Aninhamento e Colapso](#aninhamento-e-colapso)
- [Alça de Arrastar](#alça-de-arrastar)
- [Outro Elemento](#outro-elemento)
- [API CSS](#api-css)
- [Propriedades](#propriedades)

## Uso Básico

A visualização é um elemento de bloco com a largura de seu contêiner: a largura de uma linha é a largura da lista
ao seu redor.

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

A prop `size` define a densidade de uma linha — `s`, `m`, `l` ou `xl`. Ela controla a altura mínima,
os preenchimentos, o raio do canto e o tamanho dos controles da linha; `xl` também muda o texto para
`body-2`. As alturas são as dos controles — 24, 28, 36 e 44px — e, assim como nos controles, os preenchimentos
de bloco vêm da altura: uma única linha preenche a linha exatamente, cada linha seguinte adiciona sua altura de
linha. Os preenchimentos inline crescem com o tamanho — 8, 12, 16 e 16px. Uma linha sem `size` tem a altura,
os preenchimentos e o raio de `m` com os controles da visualização base; dentro de um `<List>` cada linha
recebe o tamanho da lista.

<ListItemViewSizes />

## Slots

O conteúdo de uma linha são seus filhos, e o resto está nas props: `startContent` para um ícone inicial ou
um avatar, `description` para a segunda linha, `endContent` para o que fecha a linha — um rótulo, um atalho,
uma ação.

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
- `hovered` — o destaque de hover, forçado pelas props. Sem a prop, a linha se destaca em `:hover`;
  `hovered={false}` suprime isso, que é o que uma lista faz enquanto um arrastar está em andamento;
- `disabled` — a linha é esmaecida e para de reagir ao ponteiro, incluindo seu próprio `onClick`;
- `selected` — veja [Seleção](#seleção).

<ListItemViewStates />

## Seleção

`selectionStyle` indica como uma linha selecionada é exibida: `highlight` tinge a linha, `check` mantém um
slot para uma marca de seleção na frente do conteúdo, `none` mostra a seleção por nada — para uma linha que
a indica em seu próprio conteúdo. A prop não tem padrão: uma linha `selected` sem ela se parece com qualquer
outra. Dentro de um `<List>` a lista escolhe o estilo — `check` para uma seleção múltipla, `highlight` para
uma única.

<ListItemViewSelection />

O slot de marca de seleção é mantido para cada linha de uma lista, selecionada ou não, para que o conteúdo das
linhas não salte à medida que a seleção muda.

## Aninhamento e Colapso

`nestedLevel` indenta uma linha pela profundidade de uma árvore, e `collapsible` dá à linha o alternador de
seu ramo: `collapsed` é seu estado e `onCollapseChange` seu manipulador. Um clique na própria linha também
alterna o ramo, a menos que a linha tenha um `onClick` próprio.

O alternador é decoração: ele carrega `aria-hidden` e está fora da ordem de tabulação, então a própria linha
é a única maneira de acessar o ramo. O `aria-expanded` da linha é seu para definir.

<ListItemViewNesting />

## Alça de Arrastar

`dragHandle` preenche o slot mais externo de uma linha, na frente do recuo, do alternador de colapso e da
marca de seleção, para que a alça de uma lista reordenável permaneça na borda da linha, independentemente
do que mais a linha exiba. A visualização não sabe nada sobre arrastar e soltar: as props da biblioteca
residem no elemento que você passa.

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

`component` renderiza a linha como outro elemento — um link, um botão — e `componentProps` são as props
desse elemento: `href`, `type`, os manipuladores. Com `isContainer`, a visualização não organiza nada e deixa
a marcação da linha para você, mantendo os estados e o elemento.

<ListItemViewCustomElement />

## API CSS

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

As variáveis aplicam-se a uma linha de qualquer tamanho: `size` apenas fornece a geometria padrão — a altura mínima, o raio, os preenchimentos e os controles — para uma variável que não está definida. O preenchimento block padrão segue a altura mínima e a altura da linha; `--g-list-item-view-padding-block` o fixa. O cabeçalho da seção de uma lista (`List.SectionHeader`) segue a mesma altura mínima e preenchimento inline, as variáveis incluídas, para que as linhas e os cabeçalhos de uma lista mantenham uma borda.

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

O `DataGrid` é um componente de tabela de dados que permite exibir dados em um formato de grade. Ele oferece recursos como paginação, ordenação, filtragem e seleção de linhas.

GRAVITY_TRANSLATION_BLOCK_2_END
### Props

| Nome do Prop | Tipo | Padrão | Descrição |
|---|---|---|---|
| `rows` | `Array<GridRowData>` | `[]` | Um array de objetos que representam as linhas dos dados. Cada objeto deve ter uma propriedade `id` única. |
GRAVITY_TRANSLATION_BLOCK_3_END
| `columns` | `Array<GridColumnDefinition>` | `[]` | Um array de objetos que definem as colunas da grade. Cada objeto deve ter pelo menos as propriedades `field` e `headerName`. |
GRAVITY_TRANSLATION_BLOCK_4_END
| `pageSize` | `number` | `5` | O número de linhas a serem exibidas por página. |
GRAVITY_TRANSLATION_BLOCK_5_END
| `rowCount` | `number` | `0` | O número total de linhas disponíveis. Necessário para a paginação. |
GRAVITY_TRANSLATION_BLOCK_6_END
| `paginationMode` | `'client' | 'server'` | `'client'` | Define se a paginação é tratada no cliente ou no servidor. |
GRAVITY_TRANSLATION_BLOCK_7_END
| `sortingMode` | `'client' | 'server'` | `'client'` | Define se a ordenação é tratada no cliente ou no servidor. |
GRAVITY_TRANSLATION_BLOCK_8_END
| `filterMode` | `'client' | 'server'` | `'client'` | Define se a filtragem é tratada no cliente ou no servidor. |
GRAVITY_TRANSLATION_BLOCK_9_END
| `onRowClick` | `(params: GridRowParams) => void` | `undefined` | Callback disparado quando uma linha é clicada. |
GRAVITY_TRANSLATION_BLOCK_10_END
| `onCellClick` | `(params: GridCellParams) => void` | `undefined` | Callback disparado quando uma célula é clicada. |
GRAVITY_TRANSLATION_BLOCK_11_END
| `checkboxSelection` | `boolean` | `false` | Se `true`, exibe uma caixa de seleção em cada linha para seleção múltipla. |
GRAVITY_TRANSLATION_BLOCK_12_END
| `disableSelectionOnClick` | `boolean` | `false` | Se `true`, impede a seleção de linhas ao clicar em uma célula. |
GRAVITY_TRANSLATION_BLOCK_13_END
| `getRowId` | `(row: GridRowData) => GridRowId` | `undefined` | Uma função para obter o ID de uma linha. Se não for fornecida, a propriedade `id` da linha será usada. |
GRAVITY_TRANSLATION_BLOCK_14_END
| `localeText` | `Partial<GridLocaleText>` | `undefined` | Permite personalizar os textos exibidos na grade (por exemplo, textos de paginação, rótulos de ordenação). |
GRAVITY_TRANSLATION_BLOCK_15_END
| `density` | `'standard' | 'compact' | 'comfortable'` | `'standard'` | Define a densidade da grade para ajustar o espaçamento vertical das linhas. |
GRAVITY_TRANSLATION_BLOCK_16_END
| `sx` | `SxProps<Theme>` | `undefined` | Permite estilizar o componente `DataGrid` usando o sistema de temas do Material UI. |
GRAVITY_TRANSLATION_BLOCK_17_END

### `GridRowData`

Um tipo que representa os dados de uma única linha na grade.

```typescript
interface GridRowData {
  id: GridRowId;
  // Outras propriedades de dados da linha
  [key: string]: any;
}
```

GRAVITY_TRANSLATION_BLOCK_18_END
### `GridColumnDefinition`

Um tipo que define a configuração de uma coluna na grade.

```typescript
interface GridColumnDefinition<
  TValueGetter extends GridValueGetter = GridValueGetter,
  TValueFormatter extends GridValueFormatter = GridValueFormatter,
> {
  field: string; // O nome da propriedade nos dados da linha a ser exibida nesta coluna.
  headerName: string; // O texto a ser exibido no cabeçalho da coluna.
  width?: number; // A largura da coluna em pixels.
  maxWidth?: number; // A largura máxima da coluna em pixels.
  minWidth?: number; // A largura mínima da coluna em pixels.
  flex?: number; // Fator de flexibilidade para redimensionamento automático da coluna.
  sortable?: boolean; // Se a coluna pode ser ordenada.
  filterable?: boolean; // Se a coluna pode ser filtrada.
  hide?: boolean; // Se a coluna deve ser ocultada.
  renderCell?: (params: GridCellParams) => React.ReactNode; // Uma função para renderizar o conteúdo de uma célula.
  renderHeader?: (params: GridHeaderParams) => React.ReactNode; // Uma função para renderizar o cabeçalho da coluna.
  valueGetter?: TValueGetter; // Uma função para obter o valor da célula.
  valueFormatter?: TValueFormatter; // Uma função para formatar o valor da célula.
  type?: GridColTypeDef; // O tipo da coluna (por exemplo, 'string', 'number', 'date').
  editable?: boolean; // Se a célula desta coluna é editável.
  // ... outras propriedades de configuração da coluna
}
```

GRAVITY_TRANSLATION_BLOCK_19_END
### `GridRowParams`

Um tipo que contém informações sobre uma linha quando um evento relacionado à linha ocorre.

```typescript
interface GridRowParams {
  id: GridRowId; // O ID da linha.
  row: GridRowData; // Os dados da linha.
  api: GridApi; // A API da grade para interagir com a grade.
  event?: React.MouseEvent<HTMLElement>; // O evento do mouse que disparou o callback.
}
```

GRAVITY_TRANSLATION_BLOCK_20_END
### `GridCellParams`

Um tipo que contém informações sobre uma célula quando um evento relacionado à célula ocorre.

```typescript
interface GridCellParams<
  TValue = any,
  TDataRow = GridRowData,
> {
  id: GridRowId; // O ID da linha à qual a célula pertence.
  field: string; // O campo (nome da coluna) da célula.
  value: TValue; // O valor da célula.
  row: TDataRow; // Os dados da linha à qual a célula pertence.
  api: GridApi; // A API da grade para interagir com a grade.
  formattedValue: TValue; // O valor da célula formatado.
  colDef: GridColumnDefinition; // A definição da coluna à qual a célula pertence.
  isEditable: boolean; // Se a célula é editável.
  hasFocus: boolean; // Se a célula tem foco.
  error: boolean; // Se a célula contém um erro.
  event?: React.MouseEvent<HTMLElement> | React.KeyboardEvent<HTMLElement>; // O evento que disparou o callback.
}
```

GRAVITY_TRANSLATION_BLOCK_21_END
### `GridApi`

A API da grade fornece métodos para interagir programaticamente com o componente `DataGrid`.

```typescript
interface GridApi {
  // Métodos para obter dados
  getRow<TDataRow = GridRowData>(rowId: GridRowId): TDataRow | undefined;
  getCellValue(rowId: GridRowId, field: string): any;

  // Métodos para manipulação de linhas
  selectRow(rowId: GridRowId, newSelection?: boolean, allowMultiSelect?: boolean): void;
  selectAllRows(allowMultiSelect?: boolean): void;
  deselectRow(rowId: GridRowId): void;
  deselectAllRows(): void;
  getRowIndex(rowId: GridRowId): number | undefined;

  // Métodos para manipulação de colunas
  setColumnVisibility(field: string, visible: boolean): void;
  getColumn(field: string): GridColumnDefinition | undefined;

  // Métodos de paginação
  setPage(page: number): void;
  setPageSize(pageSize: number): void;

  // Métodos de ordenação
  setSortModel(model: GridSortModel): void;

  // Métodos de filtragem
  setFilterModel(model: GridFilterModel): void;

  // Métodos de edição
  setEditCell(rowId: GridRowId, field: string): void;
  stopEditing(rowId: GridRowId, field: string): void;
  setRowMode(rowId: GridRowId, mode: 'edit' | 'view'): void;

  // Outros métodos úteis
  updateRows(rows: GridRowData[]): void;
  applyFiltersRow(rowId: GridRowId): void;
  hideColumn(field: string): void;
  showColumn(field: string): void;
  setDensity(density: GridDensity): void;
  // ... muitos outros métodos
}
```

GRAVITY_TRANSLATION_BLOCK_22_END
### `GridLocaleText`

Um tipo para personalizar os textos exibidos na grade.

```typescript
interface GridLocaleText {
  // Textos de paginação
  nextIconButtonLabel: string;
  previousIconButtonLabel: string;
  firstButtonLabel: string;
  lastButtonLabel: string;
  page: string;
  of: string;
  rowsPerPage: string;

  // Textos de ordenação
  sortAscendingText: string;
  sortDescendingText: string;
  cancelSortText: string;

  // Textos de filtragem
  filterOperatorContains: string;
  filterOperatorEquals: string;
  filterOperatorStartsWith: string;
  filterOperatorEndsWith: string;
  filterOperatorIs: string;
  filterOperatorNot: string;
  filterOperatorAfter: string;
  filterOperatorOnOrAfter: string;
  filterOperatorBefore: string;
  filterOperatorOnOrBefore: string;
  filterOperatorIsEmpty: string;
  filterOperatorIsNotEmpty: string;
  filterOperatorIsAnyOf: string;
  filterButtonLabel: string;
  filterPanelTitle: string;
  filterDialogTitle: string;
  filterColumnInputLabel: string;
  filterColumnInputPlaceholder: string;
  filterOperatorInputLabel: string;
  filterValueInputLabel: string;
  filterValueAnyOptionsLabel: string;
  filterValueNestedOperators: string;
  filterValueDateOperators: string;
  filterValueBooleanOperators: string;
  filterValueTextOperators: string;
  filterValueNumberOperators: string;
  filterValueArrayOperators: string;
  filterValueAutocompletePlaceholder: string;
  filterValueDatePlaceholder: string;
  filterValueTimePlaceholder: string;
  filterValueNumberPlaceholder: string;
  filterValueAutocompleteOption: (option: string) => string;
  filterValueValidation: string;
  filterValuePreview: string;
  filterValueApplyButton: string;
  filterValueCancelButton: string;
  filterValueRemoveButton: string;
  filterValueShowSearchButton: string;
  filterValueHideSearchButton: string;
  filterValueSearchPlaceholder: string;
  filterValueSearchNoResult: string;
  filterValueApplyFilterButton: string;
  filterValueClearFilterButton: string;
  filterValueApplyFiltersButton: string;
  filterValueClearFiltersButton: string;
  filterValueApplyAllFiltersButton: string;
  filterValueClearAllFiltersButton: string;
  filterValueApplySelectedFiltersButton: string;
  filterValueClearSelectedFiltersButton: string;
  filterValueApplySelectedFiltersButtonLabel: string;
  filterValueClearSelectedFiltersButtonLabel: string;
  filterValueApplyAllFiltersButtonLabel: string;
  filterValueClearAllFiltersButtonLabel: string;
  filterValueApplyFiltersButtonLabel: string;
  filterValueClearFiltersButtonLabel: string;
  filterValueApplyFilterButtonLabel: string;
  filterValueClearFilterButtonLabel: string;
  filterValueRemoveButtonLabel: string;
  filterValueShowSearchButtonLabel: string;
  filterValueHideSearchButtonLabel: string;
  filterValueSearchPlaceholderLabel: string;
  filterValueSearchNoResultLabel: string;
  filterValueDateOperatorsLabel: string;
  filterValueTimeOperatorsLabel: string;
  filterValueNumberOperatorsLabel: string;
  filterValueTextOperatorsLabel: string;
  filterValueBooleanOperatorsLabel: string;
  filterValueArrayOperatorsLabel: string;
  filterValueAutocompletePlaceholderLabel: string;
  filterValueDatePlaceholderLabel: string;
  filterValueTimePlaceholderLabel: string;
  filterValueNumberPlaceholderLabel: string;
  filterValueAutocompleteOptionLabel: (option: string) => string;
  filterValueValidationLabel: string;
  filterValuePreviewLabel: string;

  // Textos de seleção
  selectedRows: (count: number) => string;
  rowsSelected: string;
  noRowsLabel: string;
  noResultsOverlayLabel: string;
  noResultsOverlayTitle: string;
  noResultsOverlayDescription: string;

  // Textos de edição
  saveButtonLabel: string;
  cancelButtonLabel: string;
  editButtonLabel: string;
  deleteButtonLabel: string;
  saveChanges: string;
  cancelChanges: string;
  editRow: string;
  deleteRow: string;
  saveRow: string;
  cancelRow: string;
  editCell: string;
  deleteCell: string;
  saveCell: string;
  cancelCell: string;

  // Textos de cabeçalho
  columnMenuLabel: string;
  columnMenuShowColumns: string;
  columnMenuFilter: string;
  columnMenuHideAll: string;
  columnMenuShowAll: string;
  columnMenuLock: string;
  columnMenuUnlock: string;
  columnMenuSortAscending: string;
  columnMenuSortDescending: string;
  columnMenuClearSort: string;
  columnMenuFilterValues: string;
  columnMenuFilterOperators: string;
  columnMenuFilterValue: string;
  columnMenuFilterOperator: string;
  columnMenuFilterApply: string;
  columnMenuFilterCancel: string;
  columnMenuFilterClear: string;
  columnMenuFilterApplyButton: string;
  columnMenuFilterCancelButton: string;
  columnMenuFilterClearButton: string;
  columnMenuFilterApplyButtonLabel: string;
  columnMenuFilterCancelButtonLabel: string;
  columnMenuFilterClearButtonLabel: string;
  columnMenuFilterApplyAllButton: string;
  columnMenuFilterClearAllButton: string;
  columnMenuFilterApplyAllButtonLabel: string;
  columnMenuFilterClearAllButtonLabel: string;
  columnMenuFilterApplySelectedButton: string;
  columnMenuFilterClearSelectedButton: string;
  columnMenuFilterApplySelectedButtonLabel: string;
  columnMenuFilterClearSelectedButtonLabel: string;
  columnMenuFilterValuesLabel: string;
  columnMenuFilterOperatorsLabel: string;
  columnMenuFilterValueLabel: string;
  columnMenuFilterOperatorLabel: string;

  // Outros textos
  toolbarDensity: string;
  toolbarDensityLabel: string;
  toolbarDensityCompact: string;
  toolbarDensityStandard: string;
  toolbarDensityComfortable: string;
  toolbarColumns: string;
  toolbarColumnsLabel: string;
  toolbarFilters: string;
  toolbarFiltersLabel: string;
  toolbarExport: string;
  toolbarExportLabel: string;
  toolbarExportCSV: string;
  toolbarExportPrint: string;
  toolbarExportPDF: string;
  toolbarExportExcel: string;
  toolbarExportAll: string;
  toolbarExportSelected: string;
  toolbarExportAllLabel: string;
  toolbarExportSelectedLabel: string;
  toolbarExportCSVLabel: string;
  toolbarExportPrintLabel: string;
  toolbarExportPDFLabel: string;
  toolbarExportExcelLabel: string;
  toolbarRefresh: string;
  toolbarRefreshLabel: string;
  toolbarColumnsButton: string;
  toolbarColumnsButtonLabel: string;
  toolbarFiltersButton: string;
  toolbarFiltersButtonLabel: string;
  toolbarExportButton: string;
  toolbarExportButtonLabel: string;
  toolbarRefreshButton: string;
  toolbarRefreshButtonLabel: string;
  toolbarColumnsPanelTitle: string;
  toolbarFiltersPanelTitle: string;
  toolbarExportPanelTitle: string;
  toolbarRefreshPanelTitle: string;
  toolbarColumnsPanelShow: string;
  toolbarColumnsPanelHide: string;
  toolbarColumnsPanelShowAll: string;
  toolbarColumnsPanelHideAll: string;
  toolbarColumnsPanelLock: string;
  toolbarColumnsPanelUnlock: string;
  toolbarColumnsPanelSortAscending: string;
  toolbarColumnsPanelSortDescending: string;
  toolbarColumnsPanelClearSort: string;
  toolbarColumnsPanelFilterValues: string;
  toolbarColumnsPanelFilterOperators: string;
  toolbarColumnsPanelFilterValue: string;
  toolbarColumnsPanelFilterOperator: string;
  toolbarColumnsPanelFilterApply: string;
  toolbarColumnsPanelFilterCancel: string;
  toolbarColumnsPanelFilterClear: string;
  toolbarColumnsPanelFilterApplyButton: string;
  toolbarColumnsPanelFilterCancelButton: string;
  toolbarColumnsPanelFilterClearButton: string;
  toolbarColumnsPanelFilterApplyButtonLabel: string;
  toolbarColumnsPanelFilterCancelButtonLabel: string;
  toolbarColumnsPanelFilterClearButtonLabel: string;
  toolbarColumnsPanelFilterApplyAllButton: string;
  toolbarColumnsPanelFilterClearAllButton: string;
  toolbarColumnsPanelFilterApplyAllButtonLabel: string;
  toolbarColumnsPanelFilterClearAllButtonLabel: string;
  toolbarColumnsPanelFilterApplySelectedButton: string;
  toolbarColumnsPanelFilterClearSelectedButton: string;
  toolbarColumnsPanelFilterApplySelectedButtonLabel: string;
  toolbarColumnsPanelFilterClearSelectedButtonLabel: string;
  toolbarColumnsPanelFilterValuesLabel: string;
  toolbarColumnsPanelFilterOperatorsLabel: string;
  toolbarColumnsPanelFilterValueLabel: string;
  toolbarColumnsPanelFilterOperatorLabel: string;
  toolbarColumnsPanelShowLabel: string;
  toolbarColumnsPanelHideLabel: string;
  toolbarColumnsPanelShowAllLabel: string;
  toolbarColumnsPanelHideAllLabel: string;
  toolbarColumnsPanelLockLabel: string;
  toolbarColumnsPanelUnlockLabel: string;
  toolbarColumnsPanelSortAscendingLabel: string;
  toolbarColumnsPanelSortDescendingLabel: string;
  toolbarColumnsPanelClearSortLabel: string;
  toolbarColumnsPanelFilterValuesLabel: string;
  toolbarColumnsPanelFilterOperatorsLabel: string;
  toolbarColumnsPanelFilterValueLabel: string;
  toolbarColumnsPanelFilterOperatorLabel: string;
  toolbarColumnsPanelFilterApplyLabel: string;
  toolbarColumnsPanelFilterCancelLabel: string;
  toolbarColumnsPanelFilterClearLabel: string;
  toolbarColumnsPanelFilterApplyButtonLabel: string;
  toolbarColumnsPanelFilterCancelButtonLabel: string;
  toolbarColumnsPanelFilterClearButtonLabel: string;
  toolbarColumnsPanelFilterApplyAllButtonLabel: string;
  toolbarColumnsPanelFilterClearAllButtonLabel: string;
  toolbarColumnsPanelFilterApplySelectedButtonLabel: string;
  toolbarColumnsPanelFilterClearSelectedButtonLabel: string;
  toolbarFiltersPanelShow: string;
  toolbarFiltersPanelHide: string;
  toolbarFiltersPanelShowAll: string;
  toolbarFiltersPanelHideAll: string;
  toolbarFiltersPanelLock: string;
  toolbarFiltersPanelUnlock: string;
  toolbarFiltersPanelSortAscending: string;
  toolbarFiltersPanelSortDescending: string;
  toolbarFiltersPanelClearSort: string;
  toolbarFiltersPanelFilterValues: string;
  toolbarFiltersPanelFilterOperators: string;
  toolbarFiltersPanelFilterValue: string;
  toolbarFiltersPanelFilterOperator: string;
  toolbarFiltersPanelFilterApply: string;
  toolbarFiltersPanelFilterCancel: string;
  toolbarFiltersPanelFilterClear: string;
  toolbarFiltersPanelFilterApplyButton: string;
  toolbarFiltersPanelFilterCancelButton: string;
  toolbarFiltersPanelFilterClearButton: string;
  toolbarFiltersPanelFilterApplyButtonLabel: string;
  toolbarFiltersPanelFilterCancelButtonLabel: string;
  toolbarFiltersPanelFilterClearButtonLabel: string;
  toolbarFiltersPanelFilterApplyAllButton: string;
  toolbarFiltersPanelFilterClearAllButton: string;
  toolbarFiltersPanelFilterApplyAllButtonLabel: string;
  toolbarFiltersPanelFilterClearAllButtonLabel: string;
  toolbarFiltersPanelFilterApplySelectedButton: string;
  toolbarFiltersPanelFilterClearSelectedButton: string;
  toolbarFiltersPanelFilterApplySelectedButtonLabel: string;
  toolbarFiltersPanelFilterClearSelectedButtonLabel: string;
  toolbarFiltersPanelFilterValuesLabel: string;
  toolbarFiltersPanelFilterOperatorsLabel: string;
  toolbarFiltersPanelFilterValueLabel: string;
  toolbarFiltersPanelFilterOperatorLabel: string;
  toolbarFiltersPanelShowLabel: string;
  toolbarFiltersPanelHideLabel: string;
  toolbarFiltersPanelShowAllLabel: string;
  toolbarFiltersPanelHideAllLabel: string;
  toolbarFiltersPanelLockLabel: string;
  toolbarFiltersPanelUnlockLabel: string;
  toolbarFiltersPanelSortAscendingLabel: string;
  toolbarFiltersPanelSortDescendingLabel: string;
  toolbarFiltersPanelClearSortLabel: string;
  toolbarFiltersPanelFilterValuesLabel: string;
  toolbarFiltersPanelFilterOperatorsLabel: string;
  toolbarFiltersPanelFilterValueLabel: string;
  toolbarFiltersPanelFilterOperatorLabel: string;
  toolbarFiltersPanelFilterApplyLabel: string;
  toolbarFiltersPanelFilterCancelLabel: string;
  toolbarFiltersPanelFilterClearLabel: string;
  toolbarFiltersPanelFilterApplyButtonLabel: string;
  toolbarFiltersPanelFilterCancelButtonLabel: string;
  toolbarFiltersPanelFilterClearButtonLabel: string;
  toolbarFiltersPanelFilterApplyAllButtonLabel: string;
  toolbarFiltersPanelFilterClearAllButtonLabel: string;
  toolbarFiltersPanelFilterApplySelectedButtonLabel: string;
  toolbarFiltersPanelFilterClearSelectedButtonLabel: string;
  toolbarExportPanelShow: string;
  toolbarExportPanelHide: string;
  toolbarExportPanelShowAll: string;
  toolbarExportPanelHideAll: string;
  toolbarExportPanelLock: string;
  toolbarExportPanelUnlock: string;
  toolbarExportPanelSortAscending: string;
  toolbarExportPanelSortDescending: string;
  toolbarExportPanelClearSort: string;
  toolbarExportPanelFilterValues: string;
  toolbarExportPanelFilterOperators: string;
  toolbarExportPanelFilterValue: string;
  toolbarExportPanelFilterOperator: string;
  toolbarExportPanelFilterApply: string;
  toolbarExportPanelFilterCancel: string;
  toolbarExportPanelFilterClear: string;
  toolbarExportPanelFilterApplyButton: string;
  toolbarExportPanelFilterCancelButton: string;
  toolbarExportPanelFilterClearButton: string;
  toolbarExportPanelFilterApplyButtonLabel: string;
  toolbarExportPanelFilterCancelButtonLabel: string;
  toolbarExportPanelFilterClearButtonLabel: string;
  toolbarExportPanelFilterApplyAllButton: string;
  toolbarExportPanelFilterClearAllButton: string;
  toolbarExportPanelFilterApplyAllButtonLabel: string;
  toolbarExportPanelFilterClearAllButtonLabel: string;
  toolbarExportPanelFilterApplySelectedButton: string;
  toolbarExportPanelFilterClearSelectedButton: string;
  toolbarExportPanelFilterApplySelectedButtonLabel: string;
  toolbarExportPanelFilterClearSelectedButtonLabel: string;
  toolbarExportPanelFilterValuesLabel: string;
  toolbarExportPanelFilterOperatorsLabel: string;
  toolbarExportPanelFilterValueLabel: string;
  toolbarExportPanelFilterOperatorLabel: string;
  toolbarExportPanelShowLabel: string;
  toolbarExportPanelHideLabel: string;
  toolbarExportPanelShowAllLabel: string;
  toolbarExportPanelHideAllLabel: string;
  toolbarExportPanelLockLabel: string;
  toolbarExportPanelUnlockLabel: string;
  toolbarExportPanelSortAscendingLabel: string;
  toolbarExportPanelSortDescendingLabel: string;
  toolbarExportPanelClearSortLabel: string;
  toolbarExportPanelFilterValuesLabel: string;
  toolbarExportPanelFilterOperatorsLabel: string;
  toolbarExportPanelFilterValueLabel: string;
  toolbarExportPanelFilterOperatorLabel: string;
  toolbarExportPanelFilterApplyLabel: string;
  toolbarExportPanelFilterCancelLabel: string;
  toolbarExportPanelFilterClearLabel: string;
  toolbarExportPanelFilterApplyButtonLabel: string;
  toolbarExportPanelFilterCancelButtonLabel: string;
  toolbarExportPanelFilterClearButtonLabel: string;
  toolbarExportPanelFilterApplyAllButtonLabel: string;
  toolbarExportPanelFilterClearAllButtonLabel: string;
  toolbarExportPanelFilterApplySelectedButtonLabel: string;
  toolbarExportPanelFilterClearSelectedButtonLabel: string;
  toolbarRefreshPanelShow: string;
  toolbarRefreshPanelHide: string;
  toolbarRefreshPanelShowAll: string;
  toolbarRefreshPanelHideAll: string;
  toolbarRefreshPanelLock: string;
  toolbarRefreshPanelUnlock: string;
  toolbarRefreshPanelSortAscending: string;
  toolbarRefreshPanelSortDescending: string;
  toolbarRefreshPanelClearSort: string;
  toolbarRefreshPanelFilterValues: string;
  toolbarRefreshPanelFilterOperators: string;
  toolbarRefreshPanelFilterValue: string;
  toolbarRefreshPanelFilterOperator: string;
  toolbarRefreshPanelFilterApply: string;
  toolbarRefreshPanelFilterCancel: string;
  toolbarRefreshPanelFilterClear: string;
  toolbarRefreshPanelFilterApplyButton: string;
  toolbarRefreshPanelFilterCancelButton: string;
  toolbarRefreshPanelFilterClearButton: string;
  toolbarRefreshPanelFilterApplyButtonLabel: string;
  toolbarRefreshPanelFilterCancelButtonLabel: string;
  toolbarRefreshPanelFilterClearButtonLabel: string;
  toolbarRefreshPanelFilterApplyAllButton: string;
  toolbarRefreshPanelFilterClearAllButton: string;
  toolbarRefreshPanelFilterApplyAllButtonLabel: string;
  toolbarRefreshPanelFilterClearAllButtonLabel: string;
  toolbarRefreshPanelFilterApplySelectedButton: string;
  toolbarRefreshPanelFilterClearSelectedButton: string;
  toolbarRefreshPanelFilterApplySelectedButtonLabel: string;
  toolbarRefreshPanelFilterClearSelectedButtonLabel: string;
  toolbarRefreshPanelFilterValuesLabel: string;
  toolbarRefreshPanelFilterOperatorsLabel: string;
  toolbarRefreshPanelFilterValueLabel: string;
  toolbarRefreshPanelFilterOperatorLabel: string;
  toolbarRefreshPanelShowLabel: string;
  toolbarRefreshPanelHideLabel: string;
  toolbarRefreshPanelShowAllLabel: string;
  toolbarRefreshPanelHideAllLabel: string;
  toolbarRefreshPanelLockLabel: string;
  toolbarRefreshPanelUnlockLabel: string;
  toolbarRefreshPanelSortAscendingLabel: string;
  toolbarRefreshPanelSortDescendingLabel: string;
  toolbarRefreshPanelClearSortLabel: string;
  toolbarRefreshPanelFilterValuesLabel: string;
  toolbarRefreshPanelFilterOperatorsLabel: string;
  toolbarRefreshPanelFilterValueLabel: string;
  toolbarRefreshPanelFilterOperatorLabel: string;
  toolbarRefreshPanelFilterApplyLabel: string;
  toolbarRefreshPanelFilterCancelLabel: string;
  toolbarRefreshPanelFilterClearLabel: string;
  toolbarRefreshPanelFilterApplyButtonLabel: string;
  toolbarRefreshPanelFilterCancelButtonLabel: string;
  toolbarRefreshPanelFilterClearButtonLabel: string;
  toolbarRefreshPanelFilterApplyAllButtonLabel: string;
  toolbarRefreshPanelFilterClearAllButtonLabel: string;
  toolbarRefreshPanelFilterApplySelectedButtonLabel: string;
  toolbarRefreshPanelFilterClearSelectedButtonLabel: string;
}
```

GRAVITY_TRANSLATION_BLOCK_23_END
### Exemplos

#### Exemplo básico de `DataGrid`

```jsx
import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'firstName', headerName: 'Nome', width: 150 },
  { field: 'lastName', headerName: 'Sobrenome', width: 150 },
  { field: 'age', headerName: 'Idade', type: 'number', width: 110 },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
  { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: 28 },
];

export default function BasicDataGrid() {
  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSize={5}
        rowsPerPageOptions={[5]}
        checkboxSelection
      />
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_24_END
#### Exemplo com paginação no servidor

```jsx
import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'firstName', headerName: 'Nome', width: 150 },
  { field: 'lastName', headerName: 'Sobrenome', width: 150 },
  { field: 'age', headerName: 'Idade', type: 'number', width: 110 },
];

export default function ServerPaginationGrid() {
  const [page, setPage] = React.useState(0);
  const [rows, setRows] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [rowCount, setRowCount] = React.useState(0);

  React.useEffect(() => {
    setLoading(true);
    // Simula uma chamada de API para buscar dados
    fetch('/api/rows')
      .then((resp) => resp.json())
      .then((data) => {
        setRows(data.rows);
        setRowCount(data.totalCount);
        setLoading(false);
      });
  }, [page]); // Rebusca os dados quando a página muda

  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        paginationMode="server"
        rowCount={rowCount}
        page={page}
        onPageChange={(newPage) => setPage(newPage)}
        loading={loading}
      />
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_25_END
#### Exemplo com ordenação e filtragem no servidor

```jsx
import * as React from 'react';
import { DataGrid, GridSortModel, GridFilterModel } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'firstName', headerName: 'Nome', width: 150, sortable: true, filterable: true },
  { field: 'lastName', headerName: 'Sobrenome', width: 150, sortable: true, filterable: true },
  { field: 'age', headerName: 'Idade', type: 'number', width: 110, sortable: true, filterable: true },
];

export default function ServerSortingFilteringGrid() {
  const [rows, setRows] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [sortModel, setSortModel] = React.useState<GridSortModel>([]);
  const [filterModel, setFilterModel] = React.useState<GridFilterModel>({ items: [] });

  React.useEffect(() => {
    setLoading(true);
    // Simula uma chamada de API com parâmetros de ordenação e filtragem
    fetch('/api/rows', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sortModel, filterModel }),
    })
      .then((resp) => resp.json())
      .then((data) => {
        setRows(data.rows);
        setLoading(false);
      });
  }, [sortModel, filterModel]); // Rebusca os dados quando a ordenação ou filtragem muda

  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        sortingMode="server"
        filterMode="server"
        sortModel={sortModel}
        onSortModelChange={setSortModel}
        filterModel={filterModel}
        onFilterModelChange={setFilterModel}
        loading={loading}
      />
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_26_END
#### Exemplo com célula editável

```jsx
import * as React from 'react';
import { DataGrid, GridEditCellProps } from '@mui/x-data-grid';

const columns = [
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
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
  { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: 28 },
];

export default function EditableDataGrid() {
  const [editRowsModel, setEditRowsModel] = React.useState({});

  const handleEditRowModelChange = (params: GridEditCellProps) => {
    setEditRowsModel(params);
  };

  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        editRowsModel={editRowsModel}
        onEditRowModelChange={handleEditRowModelChange}
        experimentalFeatures={{ newEditing: true }} // Habilita o novo sistema de edição
      />
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_27_END
#### Exemplo com renderização personalizada de célula

```jsx
import * as React from 'react';
import { DataGrid, GridCellParams } from '@mui/x-data-grid';
import Chip from '@mui/material/Chip';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'firstName', headerName: 'Nome', width: 150 },
  { field: 'lastName', headerName: 'Sobrenome', width: 150 },
  {
    field: 'status',
    headerName: 'Status',
    width: 110,
    renderCell: (params: GridCellParams) => {
      const status = params.value;
      let color;
      if (status === 'Ativo') {
        color = 'success';
      } else if (status === 'Pendente') {
        color = 'warning';
      } else {
        color = 'error';
      }
      return <Chip label={status} color={color} />;
    },
  },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', status: 'Ativo' },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', status: 'Pendente' },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', status: 'Inativo' },
  { id: 4, lastName: 'Stark', firstName: 'Arya', status: 'Ativo' },
  { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', status: 'Ativo' },
];

export default function CustomCellDataGrid() {
  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid rows={rows} columns={columns} pageSize={5} rowsPerPageOptions={[5]} />
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_28_END
#### Exemplo com `getRowId` personalizado

```jsx
import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';

const columns = [
  { field: 'col1', headerName: 'Coluna 1', width: 150 },
  { field: 'col2', headerName: 'Coluna 2', width: 150 },
];

const rows = [
  { uniqueKey: 'row-1', col1: 'Valor A1', col2: 'Valor B1' },
  { uniqueKey: 'row-2', col1: 'Valor A2', col2: 'Valor B2' },
  { uniqueKey: 'row-3', col1: 'Valor A3', col2: 'Valor B3' },
];

export default function CustomGetRowIdDataGrid() {
  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        getRowId={(row) => row.uniqueKey} // Usa a propriedade 'uniqueKey' como ID
        pageSize={5}
        rowsPerPageOptions={[5]}
      />
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_29_END
#### Exemplo com `localeText` personalizado

```jsx
import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'firstName', headerName: 'Nome', width: 150 },
  { field: 'lastName', headerName: 'Sobrenome', width: 150 },
  { field: 'age', headerName: 'Idade', type: 'number', width: 110 },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
  { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: 28 },
];

export default function LocalizedDataGrid() {
  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSize={5}
        rowsPerPageOptions={[5]}
        localeText={{
          toolbarDensity: 'Densidade da Linha',
          toolbarDensityLabel: 'Densidade da Linha',
          toolbarDensityCompact: 'Compacta',
          toolbarDensityStandard: 'Padrão',
          toolbarDensityComfortable: 'Confortável',
          columns: 'Colunas',
          filters: 'Filtros',
          exportCSV: 'Exportar CSV',
          // ... outros textos podem ser traduzidos
        }}
      />
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_30_END
#### Exemplo com `sx` para estilização

```jsx
import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'firstName', headerName: 'Nome', width: 150 },
  { field: 'lastName', headerName: 'Sobrenome', width: 150 },
  { field: 'age', headerName: 'Idade', type: 'number', width: 110 },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
  { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: 28 },
];

export default function StyledDataGrid() {
  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSize={5}
        rowsPerPageOptions={[5]}
        sx={{
          boxShadow: 2,
          border: 2,
          borderColor: 'primary.light',
          '& .MuiDataGrid-cell:hover': {
            color: 'primary.main',
          },
        }}
      />
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_31_END
### Considerações de Acessibilidade

O `DataGrid` foi projetado com a acessibilidade em mente. Ele suporta navegação por teclado, leitores de tela e outras tecnologias assistivas.

*   **Navegação por Teclado:** Use as teclas de seta para navegar entre as células, `Tab` para mover entre os elementos interativos e `Enter` ou `Espaço` para ativar ações.
*   **Leitores de Tela:** Os atributos ARIA apropriados são fornecidos para que os leitores de tela possam interpretar corretamente a estrutura e o conteúdo da grade.
*   **Contraste de Cores:** Certifique-se de que o tema e as customizações de estilo atendam aos requisitos de contraste de cores para garantir a legibilidade.

GRAVITY_TRANSLATION_BLOCK_32_END
### `GridColTypeDef`

Um tipo que define os tipos de coluna disponíveis.

```typescript
type GridColTypeDef = 'string' | 'number' | 'date' | 'boolean' | 'singleSelect';
```

GRAVITY_TRANSLATION_BLOCK_33_END
### `GridRowId`

Um tipo que representa o identificador único de uma linha.

```typescript
type GridRowId = string | number;
```

GRAVITY_TRANSLATION_BLOCK_34_END
### `GridSortModel`

Um tipo que representa o modelo de ordenação aplicado à grade.

```typescript
interface GridSortModel {
  field: string;
  sort: 'asc' | 'desc';
}[]
```

GRAVITY_TRANSLATION_BLOCK_35_END
### `GridFilterModel`

Um tipo que representa o modelo de filtragem aplicado à grade.

```typescript
interface GridFilterModel {
  items: GridFilterItem[];
  connect: 'AND' | 'OR';
}

interface GridFilterItem {
  id?: number;
  field: string;
  operator: GridFilterOperator;
  value: any;
}

type GridFilterOperator =
  | 'equals'
  | 'not'
  | 'contains'
  | 'startsWith'
  | 'endsWith'
  | 'isAnyOf'
  | 'isEmpty'
  | 'isNotEmpty'
  | 'after'
  | 'onOrAfter'
  | 'before'
  | 'onOrBefore';
```

GRAVITY_TRANSLATION_BLOCK_36_END
### `GridDensity`

Um tipo que define as opções de densidade para a grade.

```typescript
type GridDensity = 'standard' | 'compact' | 'comfortable';
```

GRAVITY_TRANSLATION_BLOCK_37_END
### `SxProps` e `Theme`

O `sx` prop permite que você passe um objeto de estilo que será compilado usando o sistema de temas do Material UI. Isso permite uma personalização profunda e consistente da aparência do `DataGrid`.

Para mais informações sobre `SxProps` e `Theme`, consulte a documentação do Material UI:

*   [SxProps](https://mui.com/system/getting-started/the-sx-prop/)
*   [Theme](https://mui.com/material-ui/customization/theming/)

GRAVITY_TRANSLATION_BLOCK_38_END
O restante dos props são passados para o elemento raiz da linha: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, os manipuladores do ponteiro e do teclado.