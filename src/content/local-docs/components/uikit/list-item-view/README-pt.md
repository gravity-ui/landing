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

O `DataGrid` é um componente de tabela de dados que permite exibir dados em formato de grade. Ele oferece recursos como paginação, ordenação, filtragem e seleção de linhas.

GRAVITY_TRANSLATION_BLOCK_2_END
### Props

| Nome do Prop | Tipo | Descrição | Padrão |
|---|---|---|---|
| `columns` | `GridColDef[]` | Um array de objetos que definem as colunas da grade. Cada objeto de coluna deve ter pelo menos um `field` e um `headerName`. | `[]` |
GRAVITY_TRANSLATION_BLOCK_3_END
| `rows` | `GridRowsProp` | Um array de objetos que representam as linhas da grade. Cada objeto de linha deve ter um `id` único. | `[]` |
GRAVITY_TRANSLATION_BLOCK_4_END
| `apiRef` | `React.MutableRefObject<GridApiCommunity>` | Uma referência para a API da grade, que permite interagir com a grade programaticamente. | `null` |
GRAVITY_TRANSLATION_BLOCK_5_END
| `pageSize` | `number` | O número de linhas a serem exibidas em cada página. | `100` |
GRAVITY_TRANSLATION_BLOCK_6_END
| `rowsPerPageOptions` | `number[]` | Um array de números que definem as opções de número de linhas por página. | `[100, 200, 500]` |
GRAVITY_TRANSLATION_BLOCK_7_END
| `checkboxSelection` | `boolean` | Se `true`, exibe caixas de seleção para cada linha, permitindo a seleção de várias linhas. | `false` |
GRAVITY_TRANSLATION_BLOCK_8_END
| `disableSelectionOnClick` | `boolean` | Se `true`, impede a seleção de linhas ao clicar nelas. | `false` |
GRAVITY_TRANSLATION_BLOCK_9_END
| `onRowSelectionModelChange` | `(newSelectionModel: GridSelectionModel) => void` | Callback disparado quando o modelo de seleção de linhas é alterado. | `() => {}` |
GRAVITY_TRANSLATION_BLOCK_10_END
| `onRowClick` | `(params: GridRowParams) => void` | Callback disparado quando uma linha é clicada. | `() => {}` |
GRAVITY_TRANSLATION_BLOCK_11_END
| `onCellClick` | `(params: GridCellParams) => void` | Callback disparado quando uma célula é clicada. | `() => {}` |
GRAVITY_TRANSLATION_BLOCK_12_END
| `onColumnHeaderClick` | `(params: GridColumnHeaderParams) => void` | Callback disparado quando um cabeçalho de coluna é clicado. | `() => {}` |
GRAVITY_TRANSLATION_BLOCK_13_END
| `sortingMode` | `'client' | 'server'` | Define o modo de ordenação. `'client'` para ordenação no lado do cliente, `'server'` para ordenação no lado do servidor. | `'client'` |
GRAVITY_TRANSLATION_BLOCK_14_END
| `filterMode` | `'client' | 'server'` | Define o modo de filtragem. `'client'` para filtragem no lado do cliente, `'server'` para filtragem no lado do servidor. | `'client'` |
GRAVITY_TRANSLATION_BLOCK_15_END
| `paginationMode` | `'client' | 'server'` | Define o modo de paginação. `'client'` para paginação no lado do cliente, `'server'` para paginação no lado do servidor. | `'client'` |
GRAVITY_TRANSLATION_BLOCK_16_END
| `autoPageSize` | `boolean` | Se `true`, a grade ajustará automaticamente o `pageSize` para caber na altura disponível. | `false` |
GRAVITY_TRANSLATION_BLOCK_17_END
| `density` | `'standard' | 'compact' | 'comfortable'` | Define a densidade da grade (espaçamento entre as linhas). | `'standard'` |
GRAVITY_TRANSLATION_BLOCK_18_END
| `getRowClassName` | `(params: GridRowParams) => string` | Uma função que retorna o nome da classe CSS para uma linha específica. | `() => ''` |
GRAVITY_TRANSLATION_BLOCK_19_END
| `getRowHeight` | `() => number | 'auto'` | Uma função que retorna a altura de uma linha específica. Pode retornar um número ou `'auto'`. | `() => 52` |
GRAVITY_TRANSLATION_BLOCK_20_END
| `headerHeight` | `number` | A altura do cabeçalho da grade em pixels. | `56` |
GRAVITY_TRANSLATION_BLOCK_21_END
| `rowHeight` | `number` | A altura padrão de uma linha em pixels. | `52` |
GRAVITY_TRANSLATION_BLOCK_22_END
| `editMode` | `'cell' | 'row'` | Define o modo de edição. `'cell'` para edição célula por célula, `'row'` para edição linha por linha. | `'cell'` |
GRAVITY_TRANSLATION_BLOCK_23_END
| `isRowSelectable` | `(params: GridRowParams) => boolean` | Uma função que determina se uma linha é selecionável. | `() => true` |
GRAVITY_TRANSLATION_BLOCK_24_END
| `hideFooter` | `boolean` | Se `true`, oculta o rodapé da grade (incluindo paginação e informações de contagem). | `false` |
GRAVITY_TRANSLATION_BLOCK_25_END
| `hideFooterPagination` | `boolean` | Se `true`, oculta apenas a paginação do rodapé. | `false` |
GRAVITY_TRANSLATION_BLOCK_26_END
| `hideFooterRowCount` | `boolean` | Se `true`, oculta apenas a contagem de linhas do rodapé. | `false` |
GRAVITY_TRANSLATION_BLOCK_27_END
| `localeText` | `GridLocaleText` | Um objeto para personalizar os textos exibidos na grade (por exemplo, textos de paginação, ordenação, etc.). | `ptBR` (ou o locale padrão do seu projeto) |
GRAVITY_TRANSLATION_BLOCK_28_END
| `sx` | `SxProps<Theme>` | Permite estilizar o componente `DataGrid` usando o sistema de temas do Material UI. | `undefined` |
GRAVITY_TRANSLATION_BLOCK_29_END
| `components` | `GridComponentsProps` | Permite substituir componentes internos da grade por componentes personalizados. | `undefined` |
GRAVITY_TRANSLATION_BLOCK_30_END
| `componentsProps` | `GridComponentsProps` | Permite passar props adicionais para os componentes internos da grade. | `undefined` |
GRAVITY_TRANSLATION_BLOCK_31_END
| `disableColumnFilter` | `boolean` | Se `true`, desabilita a funcionalidade de filtro de colunas. | `false` |
GRAVITY_TRANSLATION_BLOCK_32_END
| `disableColumnSorting` | `boolean` | Se `true`, desabilita a funcionalidade de ordenação de colunas. | `false` |
GRAVITY_TRANSLATION_BLOCK_33_END
| `disableColumnMenu` | `boolean` | Se `true`, desabilita o menu de colunas (que aparece ao clicar no cabeçalho da coluna). | `false` |
GRAVITY_TRANSLATION_BLOCK_34_END
| `disableDensitySelector` | `boolean` | Se `true`, desabilita o seletor de densidade no cabeçalho da grade. | `false` |
GRAVITY_TRANSLATION_BLOCK_35_END
| `disableExport` | `boolean` | Se `true`, desabilita a funcionalidade de exportação de dados. | `false` |
GRAVITY_TRANSLATION_BLOCK_36_END
| `disableExportPrint` | `boolean` | Se `true`, desabilita a funcionalidade de impressão de dados. | `false` |
GRAVITY_TRANSLATION_BLOCK_37_END
| `disableVirtualization` | `boolean` | Se `true`, desabilita a virtualização da grade. Isso pode ser útil para grades com poucas linhas, mas pode afetar o desempenho em grades grandes. | `false` |
GRAVITY_TRANSLATION_BLOCK_38_END
| `keepNonExistentColumnsAmount` | `number` | O número de colunas que devem ser mantidas mesmo que não existam nos dados. | `1` |
GRAVITY_TRANSLATION_BLOCK_39_END
| `initialState` | `GridInitialState` | Define o estado inicial da grade, como a seleção de linhas, a ordenação e a filtragem. | `undefined` |
GRAVITY_TRANSLATION_BLOCK_40_END
| `onStateChange` | `(newState: GridState) => void` | Callback disparado quando o estado da grade é alterado. | `() => {}` |
GRAVITY_TRANSLATION_BLOCK_41_END
| `signature` | `string` | Uma string de assinatura para identificar o componente. Geralmente não é necessário definir manualmente. | `'DataGrid'` |
GRAVITY_TRANSLATION_BLOCK_42_END
| `experimentalFeatures` | `GridExperimentalFeatures` | Permite habilitar recursos experimentais. | `undefined` |
GRAVITY_TRANSLATION_BLOCK_43_END
| `getDetailPanelContent` | `(params: GridRowParams) => React.ReactNode` | Uma função que retorna o conteúdo do painel de detalhes para uma linha específica. | `undefined` |
GRAVITY_TRANSLATION_BLOCK_44_END
| `getDetailPanelHeight` | `(params: GridRowParams) => number` | Uma função que retorna a altura do painel de detalhes para uma linha específica. | `() => 200` |
GRAVITY_TRANSLATION_BLOCK_45_END
| `disableRowPinning` | `boolean` | Se `true`, desabilita a funcionalidade de fixar linhas. | `false` |
GRAVITY_TRANSLATION_BLOCK_46_END
| `disableColumnPinning` | `boolean` | Se `true`, desabilita a funcionalidade de fixar colunas. | `false` |
GRAVITY_TRANSLATION_BLOCK_47_END
| `columnHeaderFocus` | `boolean` | Se `true`, habilita o foco no cabeçalho da coluna ao navegar com o teclado. | `true` |
GRAVITY_TRANSLATION_BLOCK_48_END
| `rowFocus` | `boolean` | Se `true`, habilita o foco na linha ao navegar com o teclado. | `true` |
GRAVITY_TRANSLATION_BLOCK_49_END
| `cellFocus` | `boolean` | Se `true`, habilita o foco na célula ao navegar com o teclado. | `true` |
GRAVITY_TRANSLATION_BLOCK_50_END
| `disablePersistentFilter` | `boolean` | Se `true`, desabilita a persistência dos filtros entre as renderizações. | `false` |
GRAVITY_TRANSLATION_BLOCK_51_END
| `disablePersistentSorting` | `boolean` | Se `true`, desabilita a persistência da ordenação entre as renderizações. | `false` |
GRAVITY_TRANSLATION_BLOCK_52_END
| `disablePersistentSelection` | `boolean` | Se `true`, desabilita a persistência da seleção de linhas entre as renderizações. | `false` |
GRAVITY_TRANSLATION_BLOCK_53_END
| `disableColumnResize` | `boolean` | Se `true`, desabilita a redimensionamento de colunas. | `false` |
GRAVITY_TRANSLATION_BLOCK_54_END
| `disableColumnReorder` | `boolean` | Se `true`, desabilita a reordenação de colunas. | `false` |
GRAVITY_TRANSLATION_BLOCK_55_END
| `disableRowGrouping` | `boolean` | Se `true`, desabilita a funcionalidade de agrupamento de linhas. | `false` |
GRAVITY_TRANSLATION_BLOCK_56_END
| `disableRowList` | `boolean` | Se `true`, desabilita a lista de linhas no rodapé. | `false` |
GRAVITY_TRANSLATION_BLOCK_57_END
| `disableToolbar` | `boolean` | Se `true`, desabilita a barra de ferramentas da grade. | `false` |
GRAVITY_TRANSLATION_BLOCK_58_END
| `disableFooter` | `boolean` | Se `true`, desabilita o rodapé da grade. | `false` |
GRAVITY_TRANSLATION_BLOCK_59_END
| `disableColumnSelector` | `boolean` | Se `true`, desabilita o seletor de colunas na barra de ferramentas. | `false` |
GRAVITY_TRANSLATION_BLOCK_60_END
| `disableQuickFilter` | `boolean` | Se `true`, desabilita o filtro rápido na barra de ferramentas. | `false` |
GRAVITY_TRANSLATION_BLOCK_61_END
| `disableExportCSV` | `boolean` | Se `true`, desabilita a exportação para CSV. | `false` |
GRAVITY_TRANSLATION_BLOCK_62_END
| `disableExportPDF` | `boolean` | Se `true`, desabilita a exportação para PDF. | `false` |
GRAVITY_TRANSLATION_BLOCK_63_END
| `disableExportExcel` | `boolean` | Se `true`, desabilita a exportação para Excel. | `false` |
GRAVITY_TRANSLATION_BLOCK_64_END
| `disableExportPrint` | `boolean` | Se `true`, desabilita a impressão. | `false` |
GRAVITY_TRANSLATION_BLOCK_65_END
| `disableExportAll` | `boolean` | Se `true`, desabilita todas as opções de exportação. | `false` |
GRAVITY_TRANSLATION_BLOCK_66_END
| `disableExportSelected` | `boolean` | Se `true`, desabilita a exportação de linhas selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_67_END
| `disableExportUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas (não filtradas). | `false` |
GRAVITY_TRANSLATION_BLOCK_68_END
| `disableExportFiltered` | `boolean` | Se `true`, desabilita a exportação de linhas filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_69_END
| `disableExportGrouped` | `boolean` | Se `true`, desabilita a exportação de linhas agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_70_END
| `disableExportGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de linhas agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_71_END
| `disableExportGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de linhas agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_72_END
| `disableExportSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de linhas selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_73_END
| `disableExportSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de linhas selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_74_END
| `disableExportSelectedAndGrouped` | `boolean` | Se `true`, desabilita a exportação de linhas selecionadas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_75_END
| `disableExportSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de linhas selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_76_END
| `disableExportSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de linhas selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_77_END
| `disableExportUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de linhas não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_78_END
| `disableExportUnfilteredAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de linhas não filtradas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_79_END
| `disableExportUnfilteredAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de linhas não filtradas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_80_END
| `disableExportFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de linhas filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_81_END
| `disableExportFilteredAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de linhas filtradas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_82_END
| `disableExportFilteredAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de linhas filtradas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_83_END
| `disableExportFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de linhas filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_84_END
| `disableExportFilteredAndSelectedAndGrouped` | `boolean` | Se `true`, desabilita a exportação de linhas filtradas, selecionadas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_85_END
| `disableExportFilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de linhas filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_86_END
| `disableExportFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_87_END
| `disableExportFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de linhas filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_88_END
| `disableExportFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_89_END
| `disableExportUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de linhas não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_90_END
| `disableExportUnfilteredAndSelectedAndGrouped` | `boolean` | Se `true`, desabilita a exportação de linhas não filtradas, selecionadas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_91_END
| `disableExportUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_92_END
| `disableExportUnfilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de linhas não filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_93_END
| `disableExportUnfilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de linhas não filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_94_END
| `disableExportUnfilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de linhas não filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_95_END
| `disableExportGroupedAndSelected` | `boolean` | Se `true`, desabilita a exportação de linhas agrupadas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_96_END
| `disableExportGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de linhas agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_97_END
| `disableExportGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de linhas agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_98_END
| `disableExportGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_99_END
| `disableExportGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_100_END
| `disableExportGroupedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de linhas agrupadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_101_END
| `disableExportGroupedAndUnfilteredAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de linhas agrupadas, não filtradas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_102_END
| `disableExportGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de linhas agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_103_END
| `disableExportGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_104_END
| `disableExportGroupedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de linhas agrupadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_105_END
| `disableExportGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_106_END
| `disableExportFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_107_END
| `disableExportFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_108_END
| `disableExportUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_109_END
| `disableExportUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_110_END
| `disableExportUnfilteredAndFilteredAndGroupedAndSelected` | `boolean` | Se `true`, desabilita a exportação de linhas não filtradas, filtradas, agrupadas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_111_END
| `disableExportUnfilteredAndFilteredAndSelectedAndGrouped` | `boolean` | Se `true`, desabilita a exportação de linhas não filtradas, filtradas, selecionadas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_112_END
| `disableExportSelectedAndGroupedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de linhas selecionadas, agrupadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_113_END
| `disableExportSelectedAndGroupedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de linhas selecionadas, agrupadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_114_END
| `disableExportSelectedAndFilteredAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de linhas selecionadas, filtradas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_115_END
| `disableExportSelectedAndFilteredAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de linhas selecionadas, filtradas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_116_END
| `disableExportSelectedAndUnfilteredAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de linhas selecionadas, não filtradas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_117_END
| `disableExportSelectedAndUnfilteredAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de linhas selecionadas, não filtradas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_118_END
| `disableExportAllSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_119_END
| `disableExportAllUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_120_END
| `disableExportAllFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_121_END
| `disableExportAllGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_122_END
| `disableExportAllGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_123_END
| `disableExportAllGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_124_END
| `disableExportAllSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_125_END
| `disableExportAllSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_126_END
| `disableExportAllSelectedAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas selecionadas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_127_END
| `disableExportAllSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_128_END
| `disableExportAllSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_129_END
| `disableExportAllFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_130_END
| `disableExportAllFilteredAndGroupedAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_131_END
| `disableExportAllFilteredAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_132_END
| `disableExportAllFilteredAndSelectedAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_133_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_134_END
| `disableExportAllFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_135_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_136_END
| `disableExportAllUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_137_END
| `disableExportAllUnfilteredAndGroupedAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_138_END
| `disableExportAllUnfilteredAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_139_END
| `disableExportAllUnfilteredAndSelectedAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_140_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_141_END
| `disableExportAllUnfilteredAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_142_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_143_END
| `disableExportAllGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_144_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_145_END
| `disableExportAllGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_146_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_147_END
| `disableExportAllGroupedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_148_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_149_END
| `disableExportAllSelectedAndGroupedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas selecionadas, agrupadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_150_END
| `disableExportAllSelectedAndGroupedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas selecionadas, agrupadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_151_END
| `disableExportAllSelectedAndFilteredAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas selecionadas, filtradas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_152_END
| `disableExportAllSelectedAndFilteredAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas selecionadas, filtradas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_153_END
| `disableExportAllSelectedAndUnfilteredAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas selecionadas, não filtradas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_154_END
| `disableExportAllSelectedAndUnfilteredAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas selecionadas, não filtradas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_155_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_156_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_157_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_158_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_159_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_160_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_161_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_162_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_163_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_164_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_165_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_166_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_167_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_168_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_169_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_170_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_171_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_172_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_173_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_174_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_175_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_176_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_177_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_178_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_179_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_180_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_181_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_182_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_183_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_184_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_185_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_186_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_187_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_188_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_189_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_190_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_191_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_192_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_193_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_194_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_195_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_196_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_197_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_198_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_199_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_200_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_201_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_202_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_203_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_204_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_205_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_206_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_207_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_208_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_209_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_210_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_211_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_212_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_213_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_214_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_215_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_216_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_217_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_218_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_219_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_220_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_221_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_222_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_223_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_224_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_225_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_226_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_227_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_228_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_229_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_230_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_231_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_232_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_233_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_234_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_235_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_236_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_237_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_238_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_239_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_240_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_241_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_242_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_243_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_244_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_245_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_246_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_247_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_248_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_249_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_250_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_251_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_252_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_253_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_254_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_255_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_256_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_257_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_258_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_259_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_260_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_261_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_262_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_263_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_264_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_265_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_266_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_267_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_268_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_269_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_270_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_271_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_272_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_273_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_274_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_275_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_276_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_277_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_278_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_279_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_280_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_281_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_282_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_283_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_284_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_285_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_286_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_287_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_288_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_289_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_290_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_291_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_292_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_293_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_294_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_295_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_296_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_297_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_298_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_299_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_300_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_301_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_302_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_303_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_304_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_305_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_306_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_307_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_308_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_309_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_310_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_311_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_312_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_313_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_314_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_315_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_316_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_317_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_318_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_319_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_320_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_321_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_322_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_323_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_324_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_325_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_326_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_327_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_328_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_329_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_330_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_331_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_332_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_333_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_334_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_335_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_336_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_337_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_338_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_339_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_340_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_341_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_342_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_343_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_344_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_345_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_346_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_347_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_348_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_349_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_350_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_351_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_352_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_353_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_354_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_355_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_356_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_357_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_358_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_359_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_360_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_361_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_362_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_363_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_364_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_365_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_366_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_367_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_368_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_369_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_370_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_371_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_372_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_373_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_374_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_375_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_376_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_377_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_378_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_379_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_380_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_381_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_382_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_383_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_384_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_385_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_386_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_387_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_388_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_389_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_390_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_391_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_392_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_393_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_394_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_395_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_396_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_397_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_398_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_399_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_400_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_401_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_402_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_403_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_404_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_405_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_406_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_407_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_408_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_409_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_410_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_411_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_412_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_413_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_414_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_415_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_416_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_417_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_418_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_419_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_420_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_421_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_422_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_423_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_424_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_425_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_426_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_427_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_428_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_429_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_430_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_431_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_432_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_433_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_434_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_435_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_436_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_437_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_438_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_439_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_440_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_441_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_442_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_443_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_444_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_445_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_446_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_447_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_448_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_449_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_450_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_451_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_452_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_453_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_454_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_455_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_456_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_457_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_458_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_459_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_460_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_461_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_462_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_463_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_464_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_465_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_466_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_467_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_468_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_469_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_470_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_471_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_472_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_473_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_474_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_475_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_476_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_477_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_478_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_479_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_480_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_481_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_482_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_483_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_484_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_485_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_486_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_487_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_488_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_489_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_490_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_491_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_492_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_493_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_494_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_495_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_496_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_497_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_498_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_499_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_500_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_501_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_502_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_503_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_504_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_505_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_506_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_507_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_508_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_509_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_510_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_511_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_512_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_513_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_514_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_515_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_516_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_517_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_518_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_519_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_520_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_521_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_522_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_523_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_524_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_525_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_526_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_527_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_528_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_529_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_530_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_531_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_532_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_533_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_534_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_535_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_536_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_537_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_538_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_539_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_540_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_541_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_542_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_543_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_544_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_545_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_546_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_547_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_548_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_549_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_550_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_551_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_552_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_553_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_554_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_555_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_556_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_557_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_558_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_559_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_560_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_561_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_562_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_563_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_564_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_565_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_566_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_567_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_568_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_569_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_570_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_571_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_572_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_573_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_574_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_575_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_576_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_577_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_578_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_579_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_580_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_581_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_582_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_583_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_584_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_585_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_586_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_587_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_588_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_589_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_590_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_591_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_592_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_593_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_594_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_595_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_596_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_597_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_598_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_599_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_600_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_601_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_602_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_603_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_604_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_605_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_606_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_607_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_608_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_609_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_610_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_611_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_612_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_613_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_614_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_615_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_616_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_617_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_618_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_619_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_620_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_621_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_622_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_623_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_624_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_625_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_626_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_627_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_628_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_629_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_630_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_631_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_632_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_633_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_634_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_635_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_636_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_637_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_638_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_639_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_640_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_641_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_642_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_643_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_644_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_645_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_646_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_647_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_648_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_649_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_650_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_651_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_652_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_653_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_654_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_655_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_656_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_657_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_658_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_659_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_660_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_661_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_662_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_663_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_664_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_665_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_666_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_667_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_668_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_669_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_670_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_671_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_672_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_673_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_674_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_675_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_676_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_677_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_678_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_679_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_680_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_681_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_682_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_683_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_684_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_685_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_686_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_687_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_688_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_689_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_690_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_691_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_692_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_693_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_694_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_695_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_696_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_697_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_698_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_699_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_700_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_701_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_702_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_703_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_704_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_705_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_706_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_707_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_708_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_709_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_710_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_711_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_712_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_713_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_714_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_715_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_716_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_717_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_718_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_719_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_720_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_721_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_722_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_723_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_724_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_725_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_726_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_727_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_728_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_729_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_730_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_731_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_732_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_733_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_734_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_735_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_736_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_737_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_738_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_739_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_740_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_741_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_742_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_743_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_744_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_745_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_746_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_747_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_748_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_749_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_750_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_751_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_752_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_753_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_754_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_755_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_756_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_757_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_758_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_759_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_760_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_761_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_762_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_763_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_764_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_765_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_766_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_767_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_768_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_769_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_770_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_771_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_772_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_773_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_774_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_775_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_776_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_777_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_778_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_779_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_780_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_781_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_782_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_783_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_784_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_785_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_786_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_787_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_788_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_789_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_790_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_791_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_792_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_793_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_794_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_795_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_796_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_797_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_798_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_799_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_800_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_801_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_802_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_803_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_804_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_805_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_806_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_807_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_808_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_809_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_810_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_811_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_812_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_813_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_814_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_815_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_816_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_817_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_818_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_819_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_820_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_821_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_822_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_823_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_824_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_825_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_826_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_827_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_828_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_829_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_830_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_831_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_832_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_833_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_834_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_835_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_836_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_837_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_838_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_839_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_840_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_841_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_842_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_843_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_844_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_845_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_846_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_847_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_848_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_849_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_850_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_851_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_852_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_853_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_854_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_855_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_856_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_857_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_858_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_859_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_860_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_861_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_862_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_863_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_864_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_865_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_866_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_867_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_868_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_869_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_870_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_871_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_872_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_873_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_874_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_875_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_876_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_877_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_878_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_879_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_880_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_881_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_882_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_883_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_884_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_885_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_886_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_887_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_888_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_889_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_890_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_891_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_892_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_893_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_894_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_895_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_896_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_897_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_898_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_899_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_900_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_901_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_902_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_903_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_904_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_905_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_906_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_907_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_908_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_909_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_910_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_911_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_912_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_913_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_914_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_915_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_916_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_917_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_918_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_919_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_920_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_921_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_922_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_923_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_924_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_925_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_926_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_927_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_928_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_929_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_930_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_931_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_932_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_933_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_934_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_935_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_936_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_937_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_938_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_939_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_940_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_941_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_942_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_943_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_944_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_945_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_946_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_947_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_948_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_949_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_950_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_951_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_952_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_953_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_954_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_955_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_956_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_957_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_958_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_959_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_960_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_961_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_962_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_963_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_964_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_965_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_966_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_967_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_968_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_969_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_970_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_971_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_972_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_973_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_974_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_975_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_976_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_977_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_978_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, não filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_979_END
| `disableExportAllUnfilteredAndGroupedAndSelectedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, selecionadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_980_END
| `disableExportAllUnfilteredAndGroupedAndFilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, agrupadas, filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_981_END
| `disableExportAllUnfilteredAndSelectedAndGroupedAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, agrupadas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_982_END
| `disableExportAllUnfilteredAndSelectedAndFilteredAndGrouped` | `boolean` | Se `true`, desabilita a exportação de todas as linhas não filtradas, selecionadas, filtradas e agrupadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_983_END
| `disableExportAllGroupedAndFilteredAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_984_END
| `disableExportAllGroupedAndFilteredAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, filtradas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_985_END
| `disableExportAllGroupedAndSelectedAndFilteredAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, filtradas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_986_END
| `disableExportAllGroupedAndSelectedAndUnfilteredAndFiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas agrupadas, selecionadas, não filtradas e filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_987_END
| `disableExportAllFilteredAndGroupedAndSelectedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, selecionadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_988_END
| `disableExportAllFilteredAndGroupedAndUnfilteredAndSelected` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, agrupadas, não filtradas e selecionadas. | `false` |
GRAVITY_TRANSLATION_BLOCK_989_END
| `disableExportAllFilteredAndSelectedAndGroupedAndUnfiltered` | `boolean` | Se `true`, desabilita a exportação de todas as linhas filtradas, selecionadas, agrupadas e não filtradas. | `false` |
GRAVITY_TRANSLATION_BLOCK_990_END
| `disableExportAllFilteredAndSelectedAndUnfilteredAndGrouped` | `boolean