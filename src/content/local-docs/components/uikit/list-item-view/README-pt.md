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

O slot de seleção é mantido para cada linha de uma lista, selecionada ou não, para que o conteúdo das linhas
não salte à medida que a seleção muda.

## Aninhamento e Colapso

`nestedLevel` indenta uma linha pela profundidade de uma árvore, e `collapsible` dá à linha o alternador de
seu ramo: `collapsed` é seu estado e `onCollapseChange` seu manipulador. Um clique na própria linha também
alterna o ramo, a menos que a linha tenha um `onClick` próprio.

O alternador é decoração: ele carrega `aria-hidden` e está fora da ordem de tabulação, então a própria linha
é a única maneira de acessar o ramo. O `aria-expanded` da linha é seu para definir.

<ListItemViewNesting />

## Alça de Arrastar

`dragHandle` preenche o slot mais externo de uma linha, na frente do recuo, do alternador de colapso e da
marca de seleção, para que a alça de uma lista reorganizável permaneça na borda da linha, independentemente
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
| `--g-list-item-view-background-color-hover` | O fundo de uma linha em hover        |
| `--g-list-item-view-text-color`             | A cor do conteúdo                    |
| `--g-list-item-view-description-color`      | A cor da descrição                   |

As variáveis aplicam-se a uma linha de qualquer tamanho: `size` apenas fornece a geometria padrão — a altura mínima, o raio, os preenchimentos e os controles — para uma variável que não está definida. O preenchimento `block` padrão segue a altura mínima e a altura da linha; `--g-list-item-view-padding-block` o fixa. O cabeçalho da seção de uma lista (`List.SectionHeader`) segue a mesma altura mínima e preenchimento inline, as variáveis incluídas, para que as linhas e os cabeçalhos de uma lista mantenham uma borda.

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

O `DataGrid` é um componente de tabela de dados que suporta paginação, ordenação, filtragem, seleção e edição.

GRAVITY_TRANSLATION_BLOCK_2_END
### Props

| Nome do Prop | Tipo | Padrão | Descrição |
|---|---|---|---|
| `columns` | `GridColumn[]` | `[]` | Define as colunas da tabela. |
GRAVITY_TRANSLATION_BLOCK_3_END
| `rows` | `GridRow[]` | `[]` | Define as linhas da tabela. |
GRAVITY_TRANSLATION_BLOCK_4_END
| `getRowId` | `(row: GridRow) => GridRowId` | `(row) => row.id` | Função para obter o ID de uma linha. |
GRAVITY_TRANSLATION_BLOCK_5_END
| `autoHeight` | `boolean` | `false` | Se `true`, a altura da tabela será ajustada automaticamente ao conteúdo. |
GRAVITY_TRANSLATION_BLOCK_6_END
| `checkboxSelection` | `boolean` | `false` | Se `true`, habilita a seleção de linhas com checkboxes. |
GRAVITY_TRANSLATION_BLOCK_7_END
| `disableRowSelectionOnClick` | `boolean` | `false` | Se `true`, a seleção de linhas não será ativada ao clicar na linha. |
GRAVITY_TRANSLATION_BLOCK_8_END
| `hideFooter` | `boolean` | `false` | Se `true`, o rodapé da tabela será oculto. |
GRAVITY_TRANSLATION_BLOCK_9_END
| `hideFooterPagination` | `boolean` | `false` | Se `true`, a paginação do rodapé será oculto. |
GRAVITY_TRANSLATION_BLOCK_10_END
| `hideFooterRowCount` | `boolean` | `false` | Se `true`, a contagem de linhas do rodapé será oculto. |
GRAVITY_TRANSLATION_BLOCK_11_END
| `hideFooterSelectedRowCount` | `boolean` | `false` | Se `true`, a contagem de linhas selecionadas do rodapé será oculto. |
GRAVITY_TRANSLATION_TRANSLATION_BLOCK_12_END
| `pageSize` | `number` | `100` | O número de linhas a serem exibidas por página. |
GRAVITY_TRANSLATION_BLOCK_13_END
| `page` | `number` | `0` | A página atual a ser exibida. |
GRAVITY_TRANSLATION_BLOCK_14_END
| `rowsPerPageOptions` | `number[]` | `[100, 250, 500]` | As opções de número de linhas por página. |
GRAVITY_TRANSLATION_BLOCK_15_END
| `sortingMode` | `'client' | 'server'` | `'client'` | O modo de ordenação. `'client'` para ordenação no cliente, `'server'` para ordenação no servidor. |
GRAVITY_TRANSLATION_BLOCK_16_END
| `filterMode` | `'client' | 'server'` | `'client'` | O modo de filtragem. `'client'` para filtragem no cliente, `'server'` para filtragem no servidor. |
GRAVITY_TRANSLATION_BLOCK_17_END
| `columnVisibilityModel` | `GridColumnVisibilityModel` | `null` | Um modelo para controlar a visibilidade das colunas. |
GRAVITY_TRANSLATION_BLOCK_18_END
| `columnOrder` | `string[]` | `null` | A ordem das colunas. |
GRAVITY_TRANSLATION_BLOCK_19_END
| `isRowSelectable` | `(row: GridRow) => boolean` | `null` | Função para determinar se uma linha é selecionável. |
GRAVITY_TRANSLATION_BLOCK_20_END
| `onRowClick` | `(params: GridRowParams) => void` | `null` | Callback disparado ao clicar em uma linha. |
GRAVITY_TRANSLATION_BLOCK_21_END
| `onRowSelectionModelChange` | `(model: GridRowSelectionModel) => void` | `null` | Callback disparado quando o modelo de seleção de linhas muda. |
GRAVITY_TRANSLATION_BLOCK_22_END
| `onColumnVisibilityModelChange` | `(model: GridColumnVisibilityModel) => void` | `null` | Callback disparado quando o modelo de visibilidade das colunas muda. |
GRAVITY_TRANSLATION_BLOCK_23_END
| `onColumnOrderChange` | `(order: string[]) => void` | `null` | Callback disparado quando a ordem das colunas muda. |
GRAVITY_TRANSLATION_BLOCK_24_END
| `onPageChange` | `(page: number) => void` | `null` | Callback disparado quando a página muda. |
GRAVITY_TRANSLATION_BLOCK_25_END
| `onPageSizeChange` | `(pageSize: number) => void` | `null` | Callback disparado quando o tamanho da página muda. |
GRAVITY_TRANSLATION_BLOCK_26_END
| `onSortModelChange` | `(model: GridSortModel) => void` | `null` | Callback disparado quando o modelo de ordenação muda. |
GRAVITY_TRANSLATION_BLOCK_27_END
| `onFilterModelChange` | `(model: GridFilterModel) => void` | `null` | Callback disparado quando o modelo de filtragem muda. |
GRAVITY_TRANSLATION_BLOCK_28_END
| `editMode` | `'cell' | 'row'` | `'cell'` | O modo de edição. `'cell'` para edição de célula, `'row'` para edição de linha. |
GRAVITY_TRANSLATION_BLOCK_29_END
| `isCellEditable` | `(params: GridCellParams) => boolean` | `null` | Função para determinar se uma célula é editável. |
GRAVITY_TRANSLATION_BLOCK_30_END
| `isRowEditable` | `(params: GridRowParams) => boolean` | `null` | Função para determinar se uma linha é editável. |
GRAVITY_TRANSLATION_BLOCK_31_END
| `onCellEditCommit` | `(params: GridCellEditCommitParams) => void` | `null` | Callback disparado quando uma célula é editada e o commit é feito. |
GRAVITY_TRANSLATION_BLOCK_32_END
| `onRowEditCommit` | `(params: GridRowEditCommitParams) => void` | `null` | Callback disparado quando uma linha é editada e o commit é feito. |
GRAVITY_TRANSLATION_BLOCK_33_END
| `localeText` | `Partial<GridLocaleText>` | `undefined` | Sobrescreve os textos do local. |
GRAVITY_TRANSLATION_BLOCK_34_END
| `components` | `GridComponents` | `undefined` | Sobrescreve os componentes internos da grade. |
GRAVITY_TRANSLATION_BLOCK_35_END
| `componentsProps` | `GridComponentsProps` | `undefined` | Sobrescreve as props dos componentes internos da grade. |
GRAVITY_TRANSLATION_BLOCK_36_END
| `density` | `'standard' | 'compact' | 'comfortable'` | `'standard'` | A densidade da grade. |
GRAVITY_TRANSLATION_BLOCK_37_END
| `disableColumnMenu` | `boolean` | `false` | Se `true`, o menu da coluna será desabilitado. |
GRAVITY_TRANSLATION_BLOCK_38_END
| `disableColumnFilter` | `boolean` | `false` | Se `true`, o filtro da coluna será desabilitado. |
GRAVITY_TRANSLATION_BLOCK_39_END
| `disableColumnSorting` | `boolean` | `false` | Se `true`, a ordenação da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_40_END
| `disableClearableFilter` | `boolean` | `false` | Se `true`, o filtro limpo será desabilitado. |
GRAVITY_TRANSLATION_BLOCK_41_END
| `disableDensitySelector` | `boolean` | `false` | Se `true`, o seletor de densidade será desabilitado. |
GRAVITY_TRANSLATION_BLOCK_42_END
| `disableExport` | `boolean` | `false` | Se `true`, a exportação será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_43_END
| `disableVirtualization` | `boolean` | `false` | Se `true`, a virtualização será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_44_END
| `initialState` | `GridInitialState` | `undefined` | O estado inicial da grade. |
GRAVITY_TRANSLATION_BLOCK_45_END
| `onStateChange` | `(state: GridState) => void` | `null` | Callback disparado quando o estado da grade muda. |
GRAVITY_TRANSLATION_BLOCK_46_END
| `signature` | `'DataGrid'` | `undefined` | Uma assinatura para identificar o componente. |
GRAVITY_TRANSLATION_BLOCK_47_END
| `apiRef` | `React.MutableRefObject<GridApi | undefined>` | `undefined` | Uma ref para acessar a API da grade. |
GRAVITY_TRANSLATION_BLOCK_48_END
| `disableRowPinning` | `boolean` | `false` | Se `true`, o pinning de linhas será desabilitado. |
GRAVITY_TRANSLATION_BLOCK_49_END
| `disableColumnPinning` | `boolean` | `false` | Se `true`, o pinning de colunas será desabilitado. |
GRAVITY_TRANSLATION_BLOCK_50_END
| `headerHeight` | `number` | `56` | A altura do cabeçalho da grade. |
GRAVITY_TRANSLATION_BLOCK_51_END
| `rowHeight` | `number` | `52` | A altura da linha da grade. |
GRAVITY_TRANSLATION_BLOCK_52_END
| `stickyHeader` | `boolean` | `false` | Se `true`, o cabeçalho da grade ficará fixo. |
GRAVITY_TRANSLATION_BLOCK_53_END
| `disableFocusRightShift` | `boolean` | `false` | Se `true`, o foco à direita do shift será desabilitado. |
GRAVITY_TRANSLATION_BLOCK_54_END
| `disableKeyboardNavigation` | `boolean` | `false` | Se `true`, a navegação por teclado será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_55_END
| `disableLegacyColumnMenu` | `boolean` | `false` | Se `true`, o menu de coluna legado será desabilitado. |
GRAVITY_TRANSLATION_BLOCK_56_END
| `disableMultipleColumnsSorting` | `boolean` | `false` | Se `true`, a ordenação de múltiplas colunas será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_57_END
| `disableRowSeparators` | `boolean` | `false` | Se `true`, os separadores de linha serão desabilitados. |
GRAVITY_TRANSLATION_BLOCK_58_END
| `disableTextSelection` | `boolean` | `false` | Se `true`, a seleção de texto será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_59_END
| `disableTouchRipple` | `boolean` | `false` | Se `true`, o toque ripple será desabilitado. |
GRAVITY_TRANSLATION_BLOCK_60_END
| `disableSelectionOnClick` | `boolean` | `false` | Se `true`, a seleção ao clicar será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_61_END
| `disableColumnResize` | `boolean` | `false` | Se `true`, o redimensionamento de colunas será desabilitado. |
GRAVITY_TRANSLATION_BLOCK_62_END
| `disableColumnReorder` | `boolean` | `false` | Se `true`, a reordenação de colunas será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_63_END
| `disableColumnSelector` | `boolean` | `false` | Se `true`, o seletor de colunas será desabilitado. |
GRAVITY_TRANSLATION_BLOCK_64_END
| `disableColumnTitleIcon` | `boolean` | `false` | Se `true`, o ícone do título da coluna será desabilitado. |
GRAVITY_TRANSLATION_BLOCK_65_END
| `disableColumnTitleDelimiter` | `boolean` | `false` | Se `true`, o delimitador do título da coluna será desabilitado. |
GRAVITY_TRANSLATION_BLOCK_66_END
| `disableColumnHeaderFocus` | `boolean` | `false` | Se `true`, o foco do cabeçalho da coluna será desabilitado. |
GRAVITY_TRANSLATION_BLOCK_67_END
| `disableColumnHeaderClick` | `boolean` | `false` | Se `true`, o clique do cabeçalho da coluna será desabilitado. |
GRAVITY_TRANSLATION_BLOCK_68_END
| `disableColumnHeaderDrag` | `boolean` | `false` | Se `true`, o arrasto do cabeçalho da coluna será desabilitado. |
GRAVITY_TRANSLATION_BLOCK_69_END
| `disableColumnHeaderHover` | `boolean` | `false` | Se `true`, o hover do cabeçalho da coluna será desabilitado. |
GRAVITY_TRANSLATION_BLOCK_70_END
| `disableColumnHeaderPress` | `boolean` | `false` | Se `true`, a pressão do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_71_END
| `disableColumnHeaderPressMove` | `boolean` | `false` | Se `true`, o movimento de pressão do cabeçalho da coluna será desabilitado. |
GRAVITY_TRANSLATION_BLOCK_72_END
| `disableColumnHeaderPressUp` | `boolean` | `false` | Se `true`, o movimento de pressão para cima do cabeçalho da coluna será desabilitado. |
GRAVITY_TRANSLATION_BLOCK_73_END
| `disableColumnHeaderPressDown` | `boolean` | `false` | Se `true`, o movimento de pressão para baixo do cabeçalho da coluna será desabilitado. |
GRAVITY_TRANSLATION_BLOCK_74_END
| `disableColumnHeaderPressLeft` | `boolean` | `false` | Se `true`, o movimento de pressão para a esquerda do cabeçalho da coluna será desabilitado. |
GRAVITY_TRANSLATION_BLOCK_75_END
| `disableColumnHeaderPressRight` | `boolean` | `false` | Se `true`, o movimento de pressão para a direita do cabeçalho da coluna será desabilitado. |
GRAVITY_TRANSLATION_BLOCK_76_END
| `disableColumnHeaderPressEnter` | `boolean` | `false` | Se `true`, a pressão Enter do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_77_END
| `disableColumnHeaderPressEscape` | `boolean` | `false` | Se `true`, a pressão Escape do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_78_END
| `disableColumnHeaderPressTab` | `boolean` | `false` | Se `true`, a pressão Tab do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_79_END
| `disableColumnHeaderPressSpace` | `boolean` | `false` | Se `true`, a pressão Space do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_80_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_81_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_82_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_83_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_84_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_85_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_86_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_87_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_88_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_89_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_90_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_91_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_92_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_93_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_94_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_95_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_96_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_97_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_98_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_99_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_100_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_101_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_102_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_103_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_104_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_105_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_106_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_107_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_108_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_109_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_110_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_111_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_112_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_113_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_114_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_115_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_116_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_117_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_118_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_119_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_120_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_121_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_122_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_123_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_124_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_125_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_126_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_127_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_128_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_129_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_130_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_131_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_132_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_133_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_134_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_135_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_136_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_137_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_138_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_139_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_140_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_141_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_142_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_143_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_144_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_145_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_146_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_147_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_148_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_149_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_150_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_151_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_152_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_153_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_154_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_155_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_156_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_157_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_158_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_159_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_160_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_161_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_162_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_163_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_164_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_165_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_166_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_167_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_168_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_169_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_170_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_171_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_172_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_173_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_174_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_175_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_176_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_177_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_178_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_179_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_180_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_181_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_182_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_183_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_184_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_185_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_186_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_187_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_188_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_189_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_190_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_191_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_192_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_193_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_194_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_195_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_196_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_197_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_198_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_199_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_200_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_201_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_202_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_203_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_204_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_205_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_206_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_207_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_208_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_209_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_210_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_211_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_212_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_213_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_214_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_215_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_216_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_217_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_218_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_219_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_220_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_221_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_222_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_223_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_224_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_225_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_226_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_227_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_228_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_229_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_230_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_231_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_232_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_233_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_234_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_235_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_236_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_237_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_238_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_239_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_240_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_241_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_242_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_243_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_244_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_245_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_246_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_247_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_248_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_249_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_250_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_251_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_252_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_253_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_254_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_255_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_256_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_257_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_258_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_259_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_260_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_261_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_262_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_263_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_264_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_265_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_266_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_267_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_268_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_269_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_270_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_271_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_272_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_273_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_274_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_275_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_276_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_277_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_278_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_279_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_280_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_281_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_282_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_283_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_284_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_285_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_286_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_287_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_288_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_289_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_290_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_291_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_292_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_293_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_294_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_295_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_296_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_297_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_298_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_299_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_300_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_301_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_302_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_303_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_304_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_305_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_306_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_307_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_308_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_309_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_310_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_311_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_312_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_313_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_314_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_315_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_316_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_317_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_318_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_319_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_320_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_321_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_322_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_323_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_324_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_325_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_326_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_327_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_328_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_329_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_330_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_331_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_332_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_333_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_334_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_335_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_336_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_337_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_338_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_339_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_340_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_341_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_342_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_343_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_344_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_345_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_346_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_347_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_348_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_349_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_350_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_351_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_352_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_353_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_354_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_355_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_356_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_357_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_358_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_359_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_360_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_361_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_362_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_363_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_364_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_365_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_366_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_367_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_368_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_369_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_370_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_371_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_372_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_373_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_374_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_375_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_376_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_377_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_378_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_379_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_380_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_381_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_382_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_383_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_384_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_385_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_386_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_387_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_388_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_389_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_390_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_391_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_392_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_393_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_394_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_395_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_396_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_397_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_398_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_399_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_400_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_401_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_402_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_403_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_404_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_405_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_406_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_407_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_408_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_409_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_410_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_411_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_412_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_413_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_414_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_415_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_416_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_417_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_418_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_419_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_420_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_421_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_422_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_423_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_424_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_425_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_426_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_427_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_428_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_429_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_430_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_431_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_432_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_433_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_434_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_435_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_436_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_437_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_438_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_439_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_440_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_441_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_442_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_443_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_444_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_445_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_446_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_447_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_448_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_449_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_450_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_451_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_452_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_453_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_454_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_455_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_456_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_457_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_458_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_459_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_460_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_461_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_462_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_463_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_464_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_465_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_466_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_467_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_468_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_469_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_470_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_471_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_472_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_473_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_474_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_475_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_476_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_477_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_478_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_479_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_480_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_481_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_482_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_483_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_484_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_485_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_486_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_487_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_488_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_489_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_490_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_491_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_492_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_493_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_494_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_495_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_496_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_497_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_498_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_499_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_500_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_501_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_502_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_503_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_504_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_505_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_506_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_507_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_508_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_509_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_510_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_511_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_512_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_513_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_514_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_515_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_516_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_517_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_518_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_519_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_520_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_521_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_522_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_523_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_524_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_525_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_526_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_527_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_528_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_529_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_530_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_531_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_532_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_533_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_534_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_535_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_536_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_537_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_538_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_539_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_540_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_541_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_542_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_543_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_544_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_545_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_546_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_547_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_548_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_549_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_550_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_551_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_552_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_553_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_554_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_555_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_556_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_557_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_558_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_559_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_560_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_561_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_562_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_563_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_564_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_565_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_566_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_567_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_568_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_569_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_570_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_571_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_572_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_573_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_574_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_575_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_576_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_577_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_578_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_579_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_580_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_581_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_582_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_583_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_584_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_585_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_586_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_587_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_588_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_589_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_590_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_591_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_592_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_593_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_594_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_595_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_596_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_597_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_598_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_599_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_600_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_601_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_602_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_603_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_604_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_605_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_606_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_607_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_608_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_609_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_610_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_611_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_612_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_613_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_614_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_615_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_616_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_617_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_618_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_619_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_620_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_621_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_622_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_623_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_624_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_625_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_626_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_627_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_628_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_629_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_630_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_631_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_632_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_633_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_634_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_635_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_636_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_637_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_638_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_639_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_640_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_641_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_642_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_643_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_644_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_645_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_646_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_647_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_648_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_649_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_650_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_651_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_652_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_653_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_654_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_655_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_656_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_657_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_658_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_659_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_660_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_661_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_662_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_663_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_664_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_665_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_666_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_667_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_668_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_669_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_670_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_671_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_672_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_673_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_674_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_675_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_676_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_677_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_678_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_679_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_680_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_681_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_682_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_683_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_684_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_685_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_686_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_687_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_688_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_689_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_690_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_691_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_692_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_693_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_694_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_695_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_696_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_697_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_698_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_699_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_700_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_701_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_702_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_703_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_704_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_705_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_706_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_707_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_708_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_709_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_710_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_711_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_712_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_713_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_714_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_715_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_716_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_717_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_718_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_719_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_720_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_721_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_722_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_723_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_724_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_725_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_726_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_727_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_728_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_729_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_730_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_731_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_732_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_733_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_734_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_735_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_736_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_737_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_738_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_739_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_740_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_741_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_742_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_743_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_744_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_745_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_746_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_747_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_748_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_749_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_750_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_751_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_752_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_753_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_754_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_755_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_756_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_757_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_758_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_759_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_760_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_761_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_762_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_763_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_764_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_765_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_766_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_767_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_768_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_769_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_770_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_771_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_772_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_773_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_774_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_775_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_776_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_777_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_778_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_779_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_780_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_781_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_782_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_783_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_784_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_785_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_786_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_787_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_788_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_789_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_790_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_791_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_792_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_793_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_794_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_795_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_796_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_797_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_798_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_799_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_800_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_801_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_802_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_803_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_804_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_805_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_806_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_807_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_808_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_809_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_810_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_811_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_812_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_813_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_814_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_815_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_816_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_817_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_818_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_819_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_820_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_821_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_822_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_823_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_824_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_825_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_826_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_827_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_828_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_829_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_830_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_831_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_832_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_833_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_834_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_835_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_836_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_837_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_838_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_839_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_840_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_841_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_842_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_843_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_844_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_845_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_846_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_847_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_848_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_849_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_850_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_851_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_852_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_853_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_854_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_855_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_856_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_857_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_858_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_859_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_860_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_861_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_862_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_863_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_864_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_865_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_866_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_867_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_868_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_869_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_870_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_871_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_872_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_873_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_874_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_875_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_876_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_877_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_878_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_879_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_880_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_881_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_882_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_883_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_884_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_885_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_886_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_887_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_888_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_889_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_890_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_891_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_892_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_893_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_894_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_895_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_896_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_897_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_898_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_899_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_900_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_901_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_902_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_903_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_904_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_905_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_906_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_907_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_908_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_909_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_910_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_911_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_912_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_913_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_914_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_915_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_916_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_917_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_918_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_919_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_920_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_921_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_922_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_923_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_924_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_925_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_926_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_927_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_928_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_929_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_930_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_931_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_932_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_933_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_934_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_935_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_936_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_937_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_938_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_939_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_940_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_941_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_942_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_943_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_944_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_945_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_946_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_947_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_948_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_949_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_950_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_951_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_952_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_953_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_954_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_955_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_956_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_957_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_958_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_959_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_960_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_961_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_962_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_963_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_964_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_965_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_966_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_967_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_968_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_969_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_970_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_971_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_972_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_973_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_974_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_975_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_976_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_977_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_978_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_979_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_980_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_981_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_982_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_983_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_984_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_985_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_986_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_987_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_988_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_989_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_990_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_991_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_992_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_993_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_994_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_995_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_996_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_997_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_998_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_999_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1000_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1001_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1002_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1003_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1004_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1005_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1006_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1007_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1008_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1009_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1010_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1011_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1012_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1013_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1014_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1015_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1016_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1017_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1018_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1019_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1020_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1021_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1022_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1023_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1024_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1025_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1026_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1027_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1028_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1029_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1030_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1031_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1032_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1033_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1034_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1035_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1036_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1037_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1038_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1039_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1040_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1041_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1042_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1043_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1044_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1045_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1046_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1047_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1048_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1049_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1050_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1051_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1052_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1053_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1054_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1055_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1056_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1057_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1058_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1059_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1060_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1061_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1062_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1063_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1064_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1065_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1066_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1067_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1068_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1069_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1070_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1071_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1072_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1073_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1074_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1075_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1076_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1077_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1078_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1079_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1080_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1081_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1082_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1083_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1084_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1085_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1086_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1087_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1088_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1089_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1090_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1091_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1092_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1093_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1094_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1095_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1096_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1097_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1098_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1099_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1100_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1101_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1102_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1103_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1104_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1105_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1106_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1107_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1108_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1109_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1110_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1111_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1112_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1113_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1114_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1115_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1116_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1117_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1118_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1119_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1120_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1121_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1122_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1123_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1124_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1125_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1126_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1127_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1128_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1129_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1130_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1131_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1132_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1133_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1134_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1135_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1136_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1137_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1138_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1139_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1140_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1141_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1142_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1143_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1144_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1145_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1146_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1147_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1148_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1149_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1150_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1151_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1152_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1153_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1154_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1155_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1156_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1157_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1158_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1159_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1160_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1161_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1162_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1163_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1164_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1165_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1166_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1167_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1168_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1169_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1170_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1171_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1172_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1173_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1174_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1175_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1176_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1177_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1178_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1179_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1180_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1181_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1182_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1183_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1184_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1185_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1186_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1187_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1188_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1189_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1190_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1191_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1192_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1193_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1194_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1195_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1196_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1197_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1198_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1199_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1200_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1201_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1202_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1203_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1204_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1205_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1206_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1207_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1208_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1209_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1210_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1211_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1212_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1213_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1214_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1215_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1216_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1217_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1218_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1219_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1220_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1221_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1222_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1223_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1224_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1225_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1226_END
| `disableColumnHeaderPressPageUp` | `boolean` | `false` | Se `true`, a pressão PageUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1227_END
| `disableColumnHeaderPressPageDown` | `boolean` | `false` | Se `true`, a pressão PageDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1228_END
| `disableColumnHeaderPressArrowUp` | `boolean` | `false` | Se `true`, a pressão ArrowUp do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1229_END
| `disableColumnHeaderPressArrowDown` | `boolean` | `false` | Se `true`, a pressão ArrowDown do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1230_END
| `disableColumnHeaderPressArrowLeft` | `boolean` | `false` | Se `true`, a pressão ArrowLeft do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1231_END
| `disableColumnHeaderPressArrowRight` | `boolean` | `false` | Se `true`, a pressão ArrowRight do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1232_END
| `disableColumnHeaderPressDelete` | `boolean` | `false` | Se `true`, a pressão Delete do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1233_END
| `disableColumnHeaderPressBackspace` | `boolean` | `false` | Se `true`, a pressão Backspace do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1234_END
| `disableColumnHeaderPressInsert` | `boolean` | `false` | Se `true`, a pressão Insert do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1235_END
| `disableColumnHeaderPressHome` | `boolean` | `false` | Se `true`, a pressão Home do cabeçalho da coluna será desabilitada. |
GRAVITY_TRANSLATION_BLOCK_1236_END
| `disableColumnHeaderPressEnd` | `boolean` | `false` | Se `true`, a pressão End do cabeçalho