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
um listbox, `row` em uma grade), e `role` junto com o restante das props DOM chegam ao elemento raiz conforme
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
- `hovered` — o destaque de hover, forçado pelas props. Sem a prop a linha se destaca em `:hover`;
  `hovered={false}` suprime isso, que é o que uma lista faz enquanto um arrastar está em andamento;
- `disabled` — a linha é esmaecida e para de reagir ao ponteiro, incluindo seu próprio `onClick`;
- `selected` — veja [Seleção](#seleção).

<ListItemViewStates />

## Seleção

`selectionStyle` indica como uma linha selecionada é exibida: `highlight` tinge a linha, `check` reserva um
slot para uma marca de seleção na frente do conteúdo, `none` mostra a seleção por nada — para uma linha que
a indica em seu próprio conteúdo. A prop não tem padrão: uma linha `selected` sem ela se parece com qualquer
outra. Dentro de um `<List>` a lista escolhe o estilo — `check` para uma seleção múltipla, `highlight` para
uma única.

<ListItemViewSelection />

O slot de verificação é reservado para cada linha de uma lista, selecionada ou não, para que o conteúdo das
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
desse elemento: `href`, `type`, os manipuladores. Com `isContainer` a visualização não organiza nada e deixa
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

O `DataGrid` é um componente de tabela de dados que permite exibir dados em formato de grade. Ele oferece recursos como paginação, ordenação, filtragem e seleção de linhas.

GRAVITY_TRANSLATION_BLOCK_2_END
### Props

| Nome do Prop | Tipo | Padrão | Descrição |
|---|---|---|---|
| `columns` | `GridColDef[]` | `[]` | Define as colunas da grade. Cada objeto na array representa uma coluna e pode ter as seguintes propriedades: `field` (identificador único da coluna), `headerName` (rótulo da coluna), `width` (largura da coluna), `sortable` (se a coluna pode ser ordenada), `filterable` (se a coluna pode ser filtrada), `renderCell` (função para renderizar o conteúdo da célula). |
GRAVITY_TRANSLATION_BLOCK_3_END
| `rows` | `GridRowsProp` | `[]` | Define as linhas da grade. Cada objeto na array representa uma linha e deve ter um `id` único. |
GRAVITY_TRANSLATION_BLOCK_4_END
| `pageSize` | `number` | `100` | O número de linhas a serem exibidas por página. |
GRAVITY_TRANSLATION_BLOCK_5_END
| `rowsPerPageOptions` | `number[]` | `[100, 200, 500]` | As opções disponíveis para o número de linhas por página. |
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
| `checkboxSelection` | `boolean` | `false` | Se `true`, exibe uma caixa de seleção em cada linha para permitir a seleção de múltiplas linhas. |
GRAVITY_TRANSLATION_BLOCK_12_END
| `disableSelectionOnClick` | `boolean` | `false` | Se `true`, impede a seleção de linhas ao clicar em uma célula. |
GRAVITY_TRANSLATION_BLOCK_13_END
| `getRowId` | `(row: GridRowModel) => GridRowId` | `undefined` | Uma função para obter o `id` de uma linha. Útil quando o `id` não está diretamente disponível no objeto da linha. |
GRAVITY_TRANSLATION_BLOCK_14_END
| `localeText` | `Partial<GridLocaleText>` | `undefined` | Permite personalizar os textos exibidos na grade, como rótulos de paginação e mensagens. |
GRAVITY_TRANSLATION_BLOCK_15_END
| `density` | `'standard' | 'compact' | 'comfortable'` | `'standard'` | Define a densidade das linhas da grade. `'compact'` para linhas mais próximas, `'comfortable'` para linhas mais espaçadas. |
GRAVITY_TRANSLATION_BLOCK_16_END
| `loading` | `boolean` | `false` | Se `true`, exibe um indicador de carregamento. |
GRAVITY_TRANSLATION_BLOCK_17_END
| `error` | `boolean` | `false` | Se `true`, exibe um indicador de erro. |
GRAVITY_TRANSLATION_BLOCK_18_END
| `autoHeight` | `boolean` | `false` | Se `true`, a altura da grade se ajustará ao conteúdo. |
GRAVITY_TRANSLATION_BLOCK_19_END
| `headerHeight` | `number` | `56` | A altura do cabeçalho da grade em pixels. |
GRAVITY_TRANSLATION_BLOCK_20_END
| `rowHeight` | `number` | `52` | A altura padrão de cada linha da grade em pixels. |
GRAVITY_TRANSLATION_BLOCK_21_END
| `editMode` | `'cell' | 'row'` | `'cell'` | Define o modo de edição. `'cell'` para editar células individualmente, `'row'` para editar linhas inteiras. |
GRAVITY_TRANSLATION_BLOCK_22_END
| `isRowSelectable` | `(row: GridRowModel) => boolean` | `undefined` | Uma função para determinar se uma linha específica é selecionável. |
GRAVITY_TRANSLATION_BLOCK_23_END
| `hideFooter` | `boolean` | `false` | Se `true`, oculta o rodapé da grade (incluindo paginação). |
GRAVITY_TRANSLATION_BLOCK_24_END
| `hideFooterPagination` | `boolean` | `false` | Se `true`, oculta apenas a parte de paginação do rodapé. |
GRAVITY_TRANSLATION_BLOCK_25_END
| `disableColumnMenu` | `boolean` | `false` | Se `true`, desabilita o menu de opções de coluna. |
GRAVITY_TRANSLATION_BLOCK_26_END
| `disableColumnFilter` | `boolean` | `false` | Se `true`, desabilita a funcionalidade de filtro de coluna. |
GRAVITY_TRANSLATION_BLOCK_27_END
| `disableColumnSorting` | `boolean` | `false` | Se `true`, desabilita a funcionalidade de ordenação de coluna. |
GRAVITY_TRANSLATION_BLOCK_28_END
| `disableRowPinning` | `boolean` | `false` | Se `true`, desabilita a fixação de linhas. |
GRAVITY_TRANSLATION_BLOCK_29_END
| `disableVirtualization` | `boolean` | `false` | Se `true`, desabilita a virtualização de linhas. Útil para grades com poucas linhas. |
GRAVITY_TRANSLATION_BLOCK_30_END
| `keepNonSelectableRows` | `boolean` | `false` | Se `true`, mantém as linhas não selecionáveis no estado de seleção. |
GRAVITY_TRANSLATION_BLOCK_31_END
| `signature` | `string` | `'DataGrid'` | Uma string de assinatura para identificar o componente. |
GRAVITY_TRANSLATION_BLOCK_32_END
| `apiRef` | `React.MutableRefObject<GridApiCommunity>` | `undefined` | Uma referência para acessar a API do `DataGrid`, permitindo interações programáticas. |
GRAVITY_TRANSLATION_BLOCK_33_END
| `experimentalFeatures` | `GridExperimentalFeatures` | `undefined` | Habilita recursos experimentais. |
GRAVITY_TRANSLATION_BLOCK_34_END
| `sx` | `SxProps<Theme>` | `undefined` | Permite estilizar o componente usando o sistema de estilo do Material UI. |
GRAVITY_TRANSLATION_BLOCK_35_END
| `classes` | `GridClasses` | `undefined` | Permite substituir as classes CSS padrão do `DataGrid`. |
GRAVITY_TRANSLATION_BLOCK_36_END
| `components` | `GridComponentsProps` | `undefined` | Permite substituir componentes internos do `DataGrid`. |
GRAVITY_TRANSLATION_BLOCK_37_END
| `componentsProps` | `GridComponentsProps` | `undefined` | Permite passar props para componentes internos do `DataGrid`. |
GRAVITY_TRANSLATION_BLOCK_38_END
| `slotProps` | `GridSlotProps` | `undefined` | Permite passar props para slots específicos do `DataGrid`. |
GRAVITY_TRANSLATION_BLOCK_39_END
| `slots` | `GridSlots` | `undefined` | Permite substituir slots específicos do `DataGrid`. |
GRAVITY_TRANSLATION_BLOCK_40_END
| `onStateChange` | `(state: GridState) => void` | `undefined` | Callback disparado quando o estado interno da grade muda. |
GRAVITY_TRANSLATION_BLOCK_41_END
| `initialState` | `GridState` | `undefined` | Define o estado inicial da grade. |
GRAVITY_TRANSLATION_BLOCK_42_END
| `columnVisibilityModel` | `GridColumnVisibilityModel` | `undefined` | Define o modelo de visibilidade das colunas. |
GRAVITY_TRANSLATION_BLOCK_43_END
| `onColumnVisibilityChange` | `(model: GridColumnVisibilityModel) => void` | `undefined` | Callback disparado quando a visibilidade de uma coluna muda. |
GRAVITY_TRANSLATION_BLOCK_44_END
| `filterModel` | `GridFilterModel` | `undefined` | Define o modelo de filtro da grade. |
GRAVITY_TRANSLATION_BLOCK_45_END
| `onFilterModelChange` | `(model: GridFilterModel) => void` | `undefined` | Callback disparado quando o modelo de filtro muda. |
GRAVITY_TRANSLATION_BLOCK_46_END
| `sortModel` | `GridSortModel` | `undefined` | Define o modelo de ordenação da grade. |
GRAVITY_TRANSLATION_BLOCK_47_END
| `onSortModelChange` | `(model: GridSortModel) => void` | `undefined` | Callback disparado quando o modelo de ordenação muda. |
GRAVITY_TRANSLATION_BLOCK_48_END
| `selectionModel` | `GridSelectionModel` | `undefined` | Define o modelo de seleção da grade. |
GRAVITY_TRANSLATION_BLOCK_49_END
| `onSelectionModelChange` | `(model: GridSelectionModel) => void` | `undefined` | Callback disparado quando o modelo de seleção muda. |
GRAVITY_TRANSLATION_BLOCK_50_END
| `selectedRows` | `GridSelectedRowsLookup` | `undefined` | Um lookup para linhas selecionadas. |
GRAVITY_TRANSLATION_BLOCK_51_END
| `rowCount` | `number` | `0` | O número total de linhas disponíveis (útil para paginação do lado do servidor). |
GRAVITY_TRANSLATION_BLOCK_52_END
| `pagination` | `boolean` | `true` | Se `true`, exibe os controles de paginação. |
GRAVITY_TRANSLATION_BLOCK_53_END
| `page` | `number` | `0` | A página atual. |
GRAVITY_TRANSLATION_BLOCK_54_END
| `onPageChange` | `(page: number) => void` | `undefined` | Callback disparado quando a página muda. |
GRAVITY_TRANSLATION_BLOCK_55_END
| `autoPageSize` | `boolean` | `false` | Se `true`, a grade ajustará automaticamente o `pageSize` para caber no contêiner. |
GRAVITY_TRANSLATION_BLOCK_56_END
| `isFullWidthRow` | `(row: GridRowModel) => boolean` | `undefined` | Uma função para determinar se uma linha deve ocupar a largura total da grade. |
GRAVITY_TRANSLATION_BLOCK_57_END
| `disableDensitySelector` | `boolean` | `false` | Se `true`, desabilita o seletor de densidade. |
GRAVITY_TRANSLATION_BLOCK_58_END
| `disableExport` | `boolean` | `false` | Se `true`, desabilita o botão de exportação. |
GRAVITY_TRANSLATION_BLOCK_59_END
| `disableExportPrint` | `boolean` | `false` | Se `true`, desabilita a opção de exportar para impressão. |
GRAVITY_TRANSLATION_BLOCK_60_END
| `disableExportCSV` | `boolean` | `false` | Se `true`, desabilita a opção de exportar para CSV. |
GRAVITY_TRANSLATION_BLOCK_61_END
| `disableExportPDF` | `boolean` | `false` | Se `true`, desabilita a opção de exportar para PDF. |
GRAVITY_TRANSLATION_BLOCK_62_END
| `disableExportXLSX` | `boolean` | `false` | Se `true`, desabilita a opção de exportar para XLSX. |
GRAVITY_TRANSLATION_BLOCK_63_END
| `disableExportAll` | `boolean` | `false` | Se `true`, desabilita todas as opções de exportação. |
GRAVITY_TRANSLATION_BLOCK_64_END
| `exportFileName` | `string` | `'data-grid-export'` | O nome do arquivo para exportações. |
GRAVITY_TRANSLATION_BLOCK_65_END
| `exportDelimiter` | `string` | `,` | O delimitador a ser usado para exportações CSV. |
GRAVITY_TRANSLATION_BLOCK_66_END
| `getEstimatedRowHeight` | `(params: GridRowParams) => number` | `undefined` | Uma função para estimar a altura de uma linha. Útil para otimização de desempenho com `autoHeight`. |
GRAVITY_TRANSLATION_BLOCK_67_END
| `getEstimatedColumnWidth` | `(params: GridColDef) => number` | `undefined` | Uma função para estimar a largura de uma coluna. Útil para otimização de desempenho. |
GRAVITY_TRANSLATION_BLOCK_68_END
| `disableColumnResize` | `boolean` | `false` | Se `true`, desabilita o redimensionamento de colunas. |
GRAVITY_TRANSLATION_BLOCK_69_END
| `disableColumnReorder` | `boolean` | `false` | Se `true`, desabilita a reordenação de colunas. |
GRAVITY_TRANSLATION_BLOCK_70_END
| `disableColumnSelector` | `boolean` | `false` | Se `true`, desabilita o seletor de colunas. |
GRAVITY_TRANSLATION_BLOCK_71_END
| `disableToolbar` | `boolean` | `false` | Se `true`, oculta a barra de ferramentas. |
GRAVITY_TRANSLATION_BLOCK_72_END
| `toolbar` | `React.ReactNode` | `undefined` | Um nó React para exibir na barra de ferramentas. |
GRAVITY_TRANSLATION_BLOCK_73_END
| `disableRowSeparators` | `boolean` | `false` | Se `true`, oculta os separadores de linha. |
GRAVITY_TRANSLATION_BLOCK_74_END
| `disableVirtualizationOnNonVirtualRows` | `boolean` | `false` | Se `true`, desabilita a virtualização para linhas que não são virtualizadas. |
GRAVITY_TRANSLATION_BLOCK_75_END
| `disableRowFocus` | `boolean` | `false` | Se `true`, desabilita o foco na linha. |
GRAVITY_TRANSLATION_BLOCK_76_END
| `disableColumnFocus` | `boolean` | `false` | Se `true`, desabilita o foco na coluna. |
GRAVITY_TRANSLATION_BLOCK_77_END
| `disableCellFocus` | `boolean` | `false` | Se `true`, desabilita o foco na célula. |
GRAVITY_TRANSLATION_BLOCK_78_END
| `disableKeyboardNavigation` | `boolean` | `false` | Se `true`, desabilita a navegação por teclado. |
GRAVITY_TRANSLATION_BLOCK_79_END
| `disablePointerEvents` | `boolean` | `false` | Se `true`, desabilita os eventos do ponteiro. |
GRAVITY_TRANSLATION_BLOCK_80_END
| `disableRowSelection` | `boolean` | `false` | Se `true`, desabilita a seleção de linhas. |
GRAVITY_TRANSLATION_BLOCK_81_END
| `disableColumnPinning` | `boolean` | `false` | Se `true`, desabilita a fixação de colunas. |
GRAVITY_TRANSLATION_BLOCK_82_END
| `disableColumnVirtualization` | `boolean` | `false` | Se `true`, desabilita a virtualização de colunas. |
GRAVITY_TRANSLATION_BLOCK_83_END
| `disableRowVirtualization` | `boolean` | `false` | Se `true`, desabilita a virtualização de linhas. |
GRAVITY_TRANSLATION_BLOCK_84_END
| `disableColumnResizeAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de redimensionamento de colunas. |
GRAVITY_TRANSLATION_BLOCK_85_END
| `disableColumnReorderAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de reordenação de colunas. |
GRAVITY_TRANSLATION_BLOCK_86_END
| `disableColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas. |
GRAVITY_TRANSLATION_BLOCK_87_END
| `disableColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas. |
GRAVITY_TRANSLATION_BLOCK_88_END
| `disableColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas. |
GRAVITY_TRANSLATION_BLOCK_89_END
| `disableRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas. |
GRAVITY_TRANSLATION_BLOCK_90_END
| `disableColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas. |
GRAVITY_TRANSLATION_BLOCK_91_END
| `disableExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação. |
GRAVITY_TRANSLATION_BLOCK_92_END
| `disableRowSelectionAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de seleção de linhas. |
GRAVITY_TRANSLATION_BLOCK_93_END
| `disableCellSelectionAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de seleção de células. |
GRAVITY_TRANSLATION_BLOCK_94_END
| `disableRowGrouping` | `boolean` | `false` | Se `true`, desabilita a funcionalidade de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_95_END
| `disableRowGroupingAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_96_END
| `disableRowGroupingHeader` | `boolean` | `false` | Se `true`, oculta o cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_97_END
| `disableRowGroupingFooter` | `boolean` | `false` | Se `true`, oculta o rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_98_END
| `disableRowGroupingHeaderAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_99_END
| `disableRowGroupingFooterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_100_END
| `disableRowGroupingHeaderVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade do cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_101_END
| `disableRowGroupingFooterVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade do rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_102_END
| `disableRowGroupingHeaderFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro do cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_103_END
| `disableRowGroupingFooterFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro do rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_104_END
| `disableRowGroupingHeaderSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação do cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_105_END
| `disableRowGroupingFooterSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação do rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_106_END
| `disableRowGroupingHeaderPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação do cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_107_END
| `disableRowGroupingFooterPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação do rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_108_END
| `disableRowGroupingHeaderResizeAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de redimensionamento do cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_109_END
| `disableRowGroupingFooterResizeAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de redimensionamento do rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_110_END
| `disableRowGroupingHeaderReorderAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de reordenação do cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_111_END
| `disableRowGroupingFooterReorderAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de reordenação do rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_112_END
| `disableRowGroupingHeaderSelectionAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de seleção do cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_113_END
| `disableRowGroupingFooterSelectionAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de seleção do rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_114_END
| `disableRowGroupingHeaderCellSelectionAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de seleção de célula do cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_115_END
| `disableRowGroupingFooterCellSelectionAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de seleção de célula do rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_116_END
| `disableRowGroupingHeaderPointerEvents` | `boolean` | `false` | Se `true`, desabilita os eventos do ponteiro no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_117_END
| `disableRowGroupingFooterPointerEvents` | `boolean` | `false` | Se `true`, desabilita os eventos do ponteiro no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_118_END
| `disableRowGroupingHeaderKeyboardNavigation` | `boolean` | `false` | Se `true`, desabilita a navegação por teclado no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_119_END
| `disableRowGroupingFooterKeyboardNavigation` | `boolean` | `false` | Se `true`, desabilita a navegação por teclado no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_120_END
| `disableRowGroupingHeaderSelection` | `boolean` | `false` | Se `true`, desabilita a seleção no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_121_END
| `disableRowGroupingFooterSelection` | `boolean` | `false` | Se `true`, desabilita a seleção no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_122_END
| `disableRowGroupingHeaderPinning` | `boolean` | `false` | Se `true`, desabilita a fixação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_123_END
| `disableRowGroupingFooterPinning` | `boolean` | `false` | Se `true`, desabilita a fixação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_124_END
| `disableRowGroupingHeaderColumnPinning` | `boolean` | `false` | Se `true`, desabilita a fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_125_END
| `disableRowGroupingFooterColumnPinning` | `boolean` | `false` | Se `true`, desabilita a fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_126_END
| `disableRowGroupingHeaderColumnResize` | `boolean` | `false` | Se `true`, desabilita o redimensionamento de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_127_END
| `disableRowGroupingFooterColumnResize` | `boolean` | `false` | Se `true`, desabilita o redimensionamento de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_128_END
| `disableRowGroupingHeaderColumnReorder` | `boolean` | `false` | Se `true`, desabilita a reordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_129_END
| `disableRowGroupingFooterColumnReorder` | `boolean` | `false` | Se `true`, desabilita a reordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_130_END
| `disableRowGroupingHeaderColumnVisibility` | `boolean` | `false` | Se `true`, desabilita a visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_131_END
| `disableRowGroupingFooterColumnVisibility` | `boolean` | `false` | Se `true`, desabilita a visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_132_END
| `disableRowGroupingHeaderColumnFilter` | `boolean` | `false` | Se `true`, desabilita o filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_133_END
| `disableRowGroupingFooterColumnFilter` | `boolean` | `false` | Se `true`, desabilita o filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_134_END
| `disableRowGroupingHeaderColumnSort` | `boolean` | `false` | Se `true`, desabilita a ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_135_END
| `disableRowGroupingFooterColumnSort` | `boolean` | `false` | Se `true`, desabilita a ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_136_END
| `disableRowGroupingHeaderColumnMenu` | `boolean` | `false` | Se `true`, desabilita o menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_137_END
| `disableRowGroupingFooterColumnMenu` | `boolean` | `false` | Se `true`, desabilita o menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_138_END
| `disableRowGroupingHeaderToolbar` | `boolean` | `false` | Se `true`, oculta a barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_139_END
| `disableRowGroupingFooterToolbar` | `boolean` | `false` | Se `true`, oculta a barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_140_END
| `disableRowGroupingHeaderExport` | `boolean` | `false` | Se `true`, desabilita a exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_141_END
| `disableRowGroupingFooterExport` | `boolean` | `false` | Se `true`, desabilita a exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_142_END
| `disableRowGroupingHeaderExportPrint` | `boolean` | `false` | Se `true`, desabilita a exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_143_END
| `disableRowGroupingFooterExportPrint` | `boolean` | `false` | Se `true`, desabilita a exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_144_END
| `disableRowGroupingHeaderExportCSV` | `boolean` | `false` | Se `true`, desabilita a exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_145_END
| `disableRowGroupingFooterExportCSV` | `boolean` | `false` | Se `true`, desabilita a exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_146_END
| `disableRowGroupingHeaderExportPDF` | `boolean` | `false` | Se `true`, desabilita a exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_147_END
| `disableRowGroupingFooterExportPDF` | `boolean` | `false` | Se `true`, desabilita a exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_148_END
| `disableRowGroupingHeaderExportXLSX` | `boolean` | `false` | Se `true`, desabilita a exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_149_END
| `disableRowGroupingFooterExportXLSX` | `boolean` | `false` | Se `true`, desabilita a exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_150_END
| `disableRowGroupingHeaderExportAll` | `boolean` | `false` | Se `true`, desabilita todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_151_END
| `disableRowGroupingFooterExportAll` | `boolean` | `false` | Se `true`, desabilita todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_152_END
| `disableRowGroupingHeaderDensitySelector` | `boolean` | `false` | Se `true`, desabilita o seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_153_END
| `disableRowGroupingFooterDensitySelector` | `boolean` | `false` | Se `true`, desabilita o seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_154_END
| `disableRowGroupingHeaderColumnSelector` | `boolean` | `false` | Se `true`, desabilita o seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_155_END
| `disableRowGroupingFooterColumnSelector` | `boolean` | `false` | Se `true`, desabilita o seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_156_END
| `disableRowGroupingHeaderRowPinning` | `boolean` | `false` | Se `true`, desabilita a fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_157_END
| `disableRowGroupingFooterRowPinning` | `boolean` | `false` | Se `true`, desabilita a fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_158_END
| `disableRowGroupingHeaderColumnVirtualization` | `boolean` | `false` | Se `true`, desabilita a virtualização de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_159_END
| `disableRowGroupingFooterColumnVirtualization` | `boolean` | `false` | Se `true`, desabilita a virtualização de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_160_END
| `disableRowGroupingHeaderRowVirtualization` | `boolean` | `false` | Se `true`, desabilita a virtualização de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_161_END
| `disableRowGroupingFooterRowVirtualization` | `boolean` | `false` | Se `true`, desabilita a virtualização de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_162_END
| `disableRowGroupingHeaderColumnResizeAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de redimensionamento de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_163_END
| `disableRowGroupingFooterColumnResizeAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de redimensionamento de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_164_END
| `disableRowGroupingHeaderColumnReorderAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de reordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_165_END
| `disableRowGroupingFooterColumnReorderAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de reordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_166_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_167_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_168_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_169_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_170_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_171_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_172_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_173_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_174_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_175_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_176_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_177_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_178_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_179_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_180_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_181_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_182_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_183_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_184_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_185_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_186_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_187_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_188_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_189_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_190_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_191_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_192_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_193_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_194_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_195_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_196_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_197_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_198_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_199_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_200_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_201_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_202_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_203_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_204_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_205_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_206_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_207_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_208_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_209_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_210_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_211_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_212_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_213_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_214_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_215_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_216_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_217_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_218_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_219_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_220_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_221_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_222_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_223_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_224_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_225_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_226_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_227_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_228_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_229_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_230_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_231_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_232_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_233_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_234_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_235_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_236_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_237_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_238_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_239_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_240_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_241_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_242_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_243_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_244_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_245_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_246_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_247_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_248_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_249_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_250_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_251_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_252_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_253_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_254_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_255_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_256_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_257_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_258_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_259_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_260_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_261_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_262_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_263_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_264_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_265_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_266_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_267_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_268_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_269_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_270_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_271_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_272_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_273_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_274_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_275_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_276_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_277_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_278_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_279_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_280_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_281_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_282_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_283_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_284_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_285_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_286_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_287_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_288_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_289_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_290_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_291_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_292_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_293_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_294_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_295_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_296_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_297_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_298_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_299_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_300_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_301_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_302_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_303_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_304_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_305_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_306_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_307_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_308_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_309_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_310_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_311_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_312_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_313_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_314_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_315_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_316_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_317_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_318_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_319_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_320_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_321_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_322_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_323_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_324_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_325_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_326_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_327_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_328_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_329_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_330_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_331_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_332_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_333_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_334_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_335_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_336_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_337_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_338_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_339_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_340_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_341_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_342_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_343_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_344_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_345_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_346_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_347_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_348_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_349_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_350_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_351_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_352_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_353_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_354_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_355_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_356_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_357_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_358_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_359_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_360_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_361_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_362_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_363_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_364_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_365_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_366_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_367_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_368_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_369_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_370_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_371_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_372_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_373_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_374_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_375_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_376_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_377_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_378_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_379_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_380_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_381_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_382_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_383_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_384_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_385_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_386_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_387_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_388_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_389_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_390_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_391_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_392_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_393_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_394_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_395_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_396_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_397_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_398_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_399_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_400_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_401_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_402_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_403_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_404_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_405_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_406_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_407_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_408_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_409_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_410_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_411_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_412_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_413_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_414_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_415_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_416_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_417_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_418_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_419_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_420_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_421_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_422_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_423_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_424_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_425_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_426_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_427_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_428_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_429_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_430_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_431_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_432_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_433_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_434_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_435_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_436_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_437_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_438_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_439_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_440_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_441_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_442_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_443_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_444_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_445_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_446_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_447_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_448_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_449_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_450_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_451_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_452_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_453_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_454_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_455_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_456_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_457_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_458_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_459_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_460_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_461_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_462_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_463_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_464_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_465_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_466_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_467_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_468_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_469_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_470_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_471_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_472_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_473_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_474_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_475_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_476_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_477_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_478_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_479_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_480_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_481_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_482_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_483_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_484_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_485_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_486_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_487_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_488_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_489_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_490_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_491_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_492_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_493_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_494_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_495_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_496_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_497_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_498_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_499_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_500_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_501_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_502_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_503_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_504_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_505_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_506_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_507_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_508_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_509_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_510_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_511_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_512_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_513_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_514_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_515_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_516_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_517_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_518_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_519_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_520_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_521_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_522_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_523_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_524_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_525_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_526_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_527_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_528_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_529_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_530_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_531_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_532_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_533_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_534_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_535_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_536_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_537_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_538_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_539_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_540_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_541_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_542_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_543_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_544_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_545_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_546_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_547_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_548_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_549_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_550_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_551_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_552_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_553_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_554_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_555_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_556_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_557_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_558_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_559_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_560_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_561_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_562_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_563_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_564_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_565_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_566_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_567_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_568_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_569_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_570_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_571_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_572_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_573_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_574_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_575_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_576_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_577_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_578_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_579_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_580_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_581_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_582_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_583_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_584_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_585_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_586_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_587_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_588_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_589_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_590_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_591_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_592_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_593_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_594_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_595_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_596_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_597_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_598_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_599_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_600_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_601_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_602_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_603_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_604_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_605_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_606_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_607_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_608_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_609_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_610_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_611_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_612_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_613_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_614_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_615_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_616_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_617_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_618_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_619_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_620_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_621_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_622_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_623_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_624_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_625_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_626_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_627_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_628_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_629_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_630_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_631_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_632_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_633_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_634_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_635_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_636_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_637_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_638_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_639_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_640_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_641_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_642_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_643_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_644_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_645_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_646_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_647_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_648_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_649_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_650_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_651_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_652_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_653_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_654_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_655_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_656_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_657_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_658_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_659_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_660_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_661_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_662_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_663_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_664_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_665_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_666_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_667_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_668_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_669_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_670_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_671_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_672_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_673_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_674_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_675_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_676_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_677_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_678_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_679_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_680_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_681_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_682_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_683_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_684_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_685_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_686_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_687_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_688_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_689_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_690_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_691_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_692_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_693_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_694_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_695_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_696_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_697_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_698_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_699_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_700_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_701_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_702_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_703_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_704_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_705_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_706_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_707_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_708_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_709_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_710_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_711_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_712_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_713_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_714_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_715_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_716_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_717_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_718_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_719_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_720_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_721_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_722_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_723_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_724_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_725_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_726_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_727_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_728_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_729_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_730_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_731_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_732_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_733_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_734_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_735_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_736_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_737_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_738_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_739_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_740_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_741_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_742_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_743_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_744_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_745_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_746_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_747_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_748_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_749_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_750_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_751_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_752_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_753_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_754_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_755_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_756_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_757_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_758_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_759_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_760_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_761_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_762_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_763_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_764_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_765_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_766_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_767_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_768_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_769_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_770_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_771_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_772_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_773_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_774_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_775_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_776_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_777_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_778_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_779_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_780_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_781_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_782_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_783_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_784_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_785_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_786_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_787_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_788_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_789_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_790_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_791_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_792_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_793_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_794_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_795_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_796_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_797_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_798_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_799_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_800_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_801_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_802_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_803_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_804_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_805_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_806_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_807_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_808_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_809_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_810_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_811_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_812_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_813_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_814_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_815_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_816_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_817_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_818_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_819_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_820_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_821_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_822_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_823_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_824_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_825_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_826_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_827_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_828_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_829_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_830_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_831_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_832_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_833_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_834_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_835_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_836_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_837_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_838_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_839_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_840_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_841_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_842_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_843_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_844_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_845_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_846_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_847_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_848_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_849_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_850_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_851_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_852_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_853_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_854_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_855_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_856_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_857_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_858_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_859_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_860_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_861_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_862_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_863_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_864_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_865_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_866_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_867_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_868_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_869_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_870_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_871_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_872_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_873_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_874_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_875_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_876_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_877_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_878_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_879_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_880_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_881_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_882_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_883_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_884_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_885_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_886_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_887_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_888_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_889_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_890_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_891_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_892_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_893_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_894_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_895_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_896_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_897_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_898_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_899_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_900_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_901_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_902_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_903_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_904_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_905_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_906_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_907_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_908_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_909_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_910_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_911_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_912_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_913_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_914_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_915_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_916_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_917_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_918_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_919_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_920_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_921_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_922_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_923_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_924_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_925_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_926_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_927_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_928_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_929_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_930_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_931_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_932_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_933_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_934_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_935_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_936_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_937_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_938_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_939_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_940_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_941_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_942_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_943_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_944_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_945_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_946_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_947_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_948_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_949_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_950_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_951_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_952_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_953_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_954_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_955_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_956_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_957_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_958_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_959_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_960_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_961_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_962_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_963_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_964_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_965_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_966_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_967_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_968_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_969_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_970_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_971_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_972_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_973_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_974_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_975_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_976_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_977_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_978_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_979_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_980_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_981_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_982_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_983_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_984_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_985_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_986_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_987_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_988_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_989_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_990_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_991_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_992_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_993_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_994_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_995_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_996_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_997_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_998_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_999_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1000_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1001_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1002_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1003_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1004_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1005_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1006_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1007_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1008_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1009_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1010_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1011_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1012_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1013_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1014_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1015_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1016_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1017_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1018_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1019_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1020_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1021_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1022_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1023_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1024_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1025_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1026_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1027_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1028_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1029_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1030_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1031_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1032_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1033_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1034_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1035_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1036_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1037_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1038_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1039_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1040_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1041_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1042_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1043_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1044_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1045_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1046_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1047_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1048_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1049_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1050_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1051_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1052_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1053_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1054_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1055_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1056_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1057_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1058_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1059_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1060_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1061_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1062_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1063_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1064_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1065_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1066_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1067_END
| `disableRowGroupingFooterColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1068_END
| `disableRowGroupingHeaderColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1069_END
| `disableRowGroupingFooterColumnFilterAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de filtro de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1070_END
| `disableRowGroupingHeaderColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1071_END
| `disableRowGroupingFooterColumnSortAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de ordenação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1072_END
| `disableRowGroupingHeaderColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1073_END
| `disableRowGroupingFooterColumnMenuAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do menu de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1074_END
| `disableRowGroupingHeaderToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1075_END
| `disableRowGroupingFooterToolbarAnimation` | `boolean` | `false` | Se `true`, desabilita a animação da barra de ferramentas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1076_END
| `disableRowGroupingHeaderExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1077_END
| `disableRowGroupingFooterExportAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1078_END
| `disableRowGroupingHeaderExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1079_END
| `disableRowGroupingFooterExportPrintAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para impressão no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1080_END
| `disableRowGroupingHeaderExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1081_END
| `disableRowGroupingFooterExportCSVAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para CSV no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1082_END
| `disableRowGroupingHeaderExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1083_END
| `disableRowGroupingFooterExportPDFAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para PDF no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1084_END
| `disableRowGroupingHeaderExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1085_END
| `disableRowGroupingFooterExportXLSXAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de exportação para XLSX no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1086_END
| `disableRowGroupingHeaderExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1087_END
| `disableRowGroupingFooterExportAllAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de todas as opções de exportação no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1088_END
| `disableRowGroupingHeaderDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1089_END
| `disableRowGroupingFooterDensitySelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de densidade no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1090_END
| `disableRowGroupingHeaderColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1091_END
| `disableRowGroupingFooterColumnSelectorAnimation` | `boolean` | `false` | Se `true`, desabilita a animação do seletor de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1092_END
| `disableRowGroupingHeaderRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1093_END
| `disableRowGroupingFooterRowPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de linhas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1094_END
| `disableRowGroupingHeaderColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1095_END
| `disableRowGroupingFooterColumnPinningAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de fixação de colunas no rodapé de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1096_END
| `disableRowGroupingHeaderColumnVisibilityAnimation` | `boolean` | `false` | Se `true`, desabilita a animação de visibilidade de colunas no cabeçalho de agrupamento de linhas. |
GRAVITY_TRANSLATION_BLOCK_1097_END
| `disableRowGroupingFooterColumnVisibilityAnimation